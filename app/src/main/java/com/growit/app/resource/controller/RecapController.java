package com.growit.app.resource.controller;

import jakarta.servlet.http.HttpServletRequest;
import java.io.IOException;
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

  public RecapController(@Value("${RECAP_PORT:8176}") int recapPort) {
    this.recapPort = recapPort;
  }

  @RequestMapping("/{endpoint:room|video|push|track|link|health}")
  public ResponseEntity<byte[]> forward(
      @PathVariable String endpoint, HttpServletRequest request) {
    try {
      byte[] body = request.getInputStream().readNBytes(MAX_REQUEST_BYTES + 1);
      if (body.length > MAX_REQUEST_BYTES) {
        return failure(HttpStatus.PAYLOAD_TOO_LARGE, "보낸 내용이 너무 커요.");
      }

      String query = request.getQueryString();
      String path = "/api/" + endpoint + (query == null ? "" : "?" + query);
      HttpRequest.Builder upstream =
          HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + recapPort + path))
              .timeout(Duration.ofSeconds(27))
              .header("X-Forwarded-For", request.getRemoteAddr())
              .method(request.getMethod(), HttpRequest.BodyPublishers.ofByteArray(body));
      for (String name : FORWARDED_HEADERS) {
        String value = request.getHeader(name);
        if (value != null) upstream.header(name, value);
      }
      if ("push".equals(endpoint) && "GET".equals(request.getMethod())) {
        String authorization = request.getHeader("Authorization");
        if (authorization != null) upstream.header("Authorization", authorization);
      }

      HttpResponse<byte[]> result =
          client.send(upstream.build(), HttpResponse.BodyHandlers.ofByteArray());
      ResponseEntity.BodyBuilder response =
          ResponseEntity.status(result.statusCode())
              .header("Cache-Control", "no-store")
              .header("Access-Control-Expose-Headers", "X-Total, Content-Range");
      for (String name : List.of("Content-Type", "Content-Range", "X-Total", "Allow")) {
        result.headers().firstValue(name).ifPresent(value -> response.header(name, value));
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
}
