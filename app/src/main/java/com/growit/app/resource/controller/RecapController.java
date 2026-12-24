package com.growit.app.resource.controller;

import jakarta.annotation.PreDestroy;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletRequestWrapper;
import jakarta.servlet.http.HttpServletRequest;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/externals/recap")
public class RecapController {
  private static final int MAX_REQUEST_BYTES = 4_400_000;
  private static final List<String> FORWARDED_HEADERS =
      List.of("Content-Type", "X-Member", "X-Key", "X-Team-Code");
  private final HttpClient client =
      HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();
  private final int recapPort;
  private final boolean manageProcess;
  private final String serviceEntry;
  private Process recapProcess;

  public RecapController(
      @Value("${RECAP_PORT:8176}") int recapPort,
      @Value("${RECAP_MANAGE_PROCESS:false}") boolean manageProcess,
      @Value("${RECAP_SERVICE_ENTRY:/opt/recap/server.js}") String serviceEntry) {
    this.recapPort = recapPort;
    this.manageProcess = manageProcess;
    this.serviceEntry = serviceEntry;
  }

  private synchronized void startRecapIfNecessary() throws IOException, InterruptedException {
    if (!manageProcess || (recapProcess != null && recapProcess.isAlive())) {
      return;
    }

    recapProcess =
        new ProcessBuilder("node", "--max-old-space-size=128", serviceEntry).inheritIO().start();
    for (int attempt = 0; attempt < 30 && recapProcess.isAlive(); attempt++) {
      try (var socket = new Socket()) {
        socket.connect(new InetSocketAddress("127.0.0.1", recapPort), 100);
        return;
      } catch (IOException error) {
        Thread.sleep(100);
      }
    }
    recapProcess.destroy();
    throw new IOException("Recap process did not start.");
  }

  @PreDestroy
  synchronized void stopRecap() {
    if (recapProcess != null) recapProcess.destroy();
  }

  @RequestMapping("/{endpoint:room|video|push|track|link|shot|health}")
  public ResponseEntity<byte[]> forward(@PathVariable String endpoint, HttpServletRequest request) {
    return forwardPath("/api/" + endpoint, request, false);
  }

  @RequestMapping("/integrations/{provider:youtube|calendar}/{action:[a-z]+}")
  public ResponseEntity<byte[]> integration(
      @PathVariable String provider, @PathVariable String action, HttpServletRequest request) {
    return forwardPath("/externals/recap/integrations/" + provider + "/" + action, request, true);
  }

  private ResponseEntity<byte[]> forwardPath(
      String upstreamPath, HttpServletRequest request, boolean integration) {
    try {
      byte[] body = request.getInputStream().readNBytes(MAX_REQUEST_BYTES + 1);
      if (body.length > MAX_REQUEST_BYTES) {
        return failure(HttpStatus.PAYLOAD_TOO_LARGE, "보낸 내용이 너무 커요.");
      }

      startRecapIfNecessary();
      String query = request.getQueryString();
      String path = upstreamPath + (query == null ? "" : "?" + query);
      HttpRequest.Builder upstream =
          HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + recapPort + path))
              .timeout(Duration.ofSeconds(27))
              .header("X-Forwarded-For", clientIp(request))
              .method(request.getMethod(), HttpRequest.BodyPublishers.ofByteArray(body));
      for (String name : FORWARDED_HEADERS) {
        String value = request.getHeader(name);
        if (value != null) upstream.header(name, value);
      }
      if (integration) {
        for (String name : List.of("Origin", "Cookie")) {
          String value = request.getHeader(name);
          if (value != null) upstream.header(name, value);
        }
      }
      if ("/api/push".equals(upstreamPath) && "GET".equals(request.getMethod())) {
        String authorization = request.getHeader("Authorization");
        if (authorization != null) upstream.header("Authorization", authorization);
      }

      HttpResponse<byte[]> result =
          client.send(upstream.build(), HttpResponse.BodyHandlers.ofByteArray());
      ResponseEntity.BodyBuilder response =
          ResponseEntity.status(result.statusCode())
              .header("Cache-Control", "no-store")
              .header("Access-Control-Expose-Headers", "X-Total, Content-Range");
      for (String name :
          List.of(
              "Content-Type", "Content-Range", "X-Total", "Allow", "Location", "Referrer-Policy")) {
        result.headers().firstValue(name).ifPresent(value -> response.header(name, value));
      }
      if (integration) {
        for (String value : result.headers().allValues("Set-Cookie")) {
          response.header("Set-Cookie", value);
        }
      }
      return response.body(result.body());
    } catch (IllegalArgumentException error) {
      return failure(HttpStatus.BAD_REQUEST, "요청 형식이 올바르지 않아요.");
    } catch (IOException error) {
      return failure(HttpStatus.SERVICE_UNAVAILABLE, "리캡 서버에 잠시 연결할 수 없어요.");
    } catch (InterruptedException error) {
      Thread.currentThread().interrupt();
      return failure(HttpStatus.SERVICE_UNAVAILABLE, "리캡 서버에 잠시 연결할 수 없어요.");
    }
  }

  private ResponseEntity<byte[]> failure(HttpStatus status, String message) {
    return ResponseEntity.status(status)
        .contentType(MediaType.APPLICATION_JSON)
        .header("Cache-Control", "no-store")
        .body(("{\"error\":\"" + message + "\"}").getBytes(StandardCharsets.UTF_8));
  }

  /**
   * 리캡의 요청 횟수 제한(링크·캡처 읽기, 영상 지우기 등)은 이 IP로 세요. 영상 만들기 횟수는 IP가 아니라 device 쿼리로 세요.
   * server.forward-headers-strategy=framework 때문에 getRemoteAddr()는 X-Forwarded-For의 맨 왼쪽 값, 즉 사용자가
   * 아무렇게나 적어 보낼 수 있는 값이 돼요. 맨 앞단 프록시(API Gateway/ALB)가 맨 오른쪽에 덧붙이는 실제 접속 IP를 써요.
   */
  static String clientIp(HttpServletRequest request) {
    ServletRequest original = request;
    while (original instanceof ServletRequestWrapper wrapper) {
      original = wrapper.getRequest();
    }
    if (original instanceof HttpServletRequest http) {
      String forwarded = http.getHeader("X-Forwarded-For");
      if (forwarded != null) {
        String[] hops = forwarded.split(",");
        for (int i = hops.length - 1; i >= 0; i--) {
          String hop = hops[i].trim();
          if (!hop.isEmpty()) return hop;
        }
      }
      return http.getRemoteAddr();
    }
    return request.getRemoteAddr();
  }
}
