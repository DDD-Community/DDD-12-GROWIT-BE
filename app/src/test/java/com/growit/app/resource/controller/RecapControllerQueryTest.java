package com.growit.app.resource.controller;

import static org.assertj.core.api.Assertions.assertThat;

import com.sun.net.httpserver.HttpServer;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpServletRequest;

class RecapControllerQueryTest {

  private static final String DEVICE = "device=7d9f4c1e-3a52-4b86-9c07-1e5d2f8a6b43";

  @ParameterizedTest
  @CsvSource({"POST, ''", "POST, snow=1&", "GET, quota=1&"})
  void forwardKeepsDeviceQuery(String method, String prefix) throws Exception {
    assertThat(forwardedUri(method, prefix + DEVICE)).isEqualTo("/api/video?" + prefix + DEVICE);
  }

  @Test
  void forwardWorksWithoutQuery() throws Exception {
    assertThat(forwardedUri("POST", null)).isEqualTo("/api/video");
  }

  private static String forwardedUri(String method, String query) throws Exception {
    AtomicReference<String> received = new AtomicReference<>();
    HttpServer recap =
        HttpServer.create(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), 0), 0);
    recap.createContext(
        "/api/video",
        exchange -> {
          received.set(exchange.getRequestURI().toString());
          exchange.sendResponseHeaders(200, -1);
          exchange.close();
        });
    recap.start();
    try {
      MockHttpServletRequest request = new MockHttpServletRequest(method, "/externals/recap/video");
      request.setQueryString(query);
      var response =
          new RecapController(recap.getAddress().getPort(), false, "").forward("video", request);
      assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
      return received.get();
    } finally {
      recap.stop(0);
    }
  }
}
