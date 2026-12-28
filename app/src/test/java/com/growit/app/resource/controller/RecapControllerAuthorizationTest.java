package com.growit.app.resource.controller;

import static org.assertj.core.api.Assertions.assertThat;

import com.sun.net.httpserver.HttpServer;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.http.HttpStatus;
import org.springframework.mock.web.MockHttpServletRequest;

class RecapControllerAuthorizationTest {

  @ParameterizedTest
  @CsvSource({"stats, GET, true", "push, GET, true", "push, POST, false", "room, GET, false"})
  void forwardsAuthorizationOnlyWhereNeeded(String endpoint, String method, boolean forwarded)
      throws Exception {
    AtomicReference<String> received = new AtomicReference<>();
    HttpServer recap =
        HttpServer.create(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), 0), 0);
    recap.createContext(
        "/api/" + endpoint,
        exchange -> {
          received.set(exchange.getRequestHeaders().getFirst("Authorization"));
          exchange.sendResponseHeaders(200, -1);
          exchange.close();
        });
    recap.start();
    try {
      var request = new MockHttpServletRequest(method, "/externals/recap/" + endpoint);
      request.addHeader("Authorization", "Bearer test");
      var response =
          new RecapController(recap.getAddress().getPort(), false, "").forward(endpoint, request);
      assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
      assertThat(received.get()).isEqualTo(forwarded ? "Bearer test" : null);
    } finally {
      recap.stop(0);
    }
  }
}
