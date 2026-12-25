package com.growit.app.resource.controller;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import java.io.IOException;
import java.net.ServerSocket;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.mock.web.MockHttpServletRequest;

class RecapControllerStartTest {

  @TempDir Path dir;

  @Test
  void firstRequestWaitsForSlowRecapStart() throws Exception {
    assumeTrue(nodeInstalled());
    int port = freePort();
    Path entry = dir.resolve("server.js");
    Files.writeString(
        entry,
        "setTimeout(() => require('http').createServer((q, r) => r.end('ok'))"
            + (".listen(" + port + ", '127.0.0.1'), 4000);"));
    RecapController controller = new RecapController(port, true, entry.toString());
    try {
      controller.warmUp();
      assertThat(status(controller)).isEqualTo(HttpStatus.OK);
      assertThat(status(controller)).isEqualTo(HttpStatus.OK);
    } finally {
      controller.stopRecap();
    }
  }

  @Test
  void requestFailsQuicklyWhenRecapExits() throws Exception {
    assumeTrue(nodeInstalled());
    Path entry = dir.resolve("broken.js");
    Files.writeString(entry, "process.exit(1);");
    RecapController controller = new RecapController(freePort(), true, entry.toString());
    long started = System.nanoTime();
    assertThat(status(controller)).isEqualTo(HttpStatus.SERVICE_UNAVAILABLE);
    assertThat(System.nanoTime() - started).isLessThan(5_000_000_000L);
  }

  private static HttpStatusCode status(RecapController controller) {
    return controller
        .forward("video", new MockHttpServletRequest("GET", "/externals/recap/video"))
        .getStatusCode();
  }

  private static int freePort() throws IOException {
    try (ServerSocket socket = new ServerSocket(0)) {
      return socket.getLocalPort();
    }
  }

  private static boolean nodeInstalled() throws InterruptedException {
    try {
      return new ProcessBuilder("node", "--version").start().waitFor() == 0;
    } catch (IOException error) {
      return false;
    }
  }
}
