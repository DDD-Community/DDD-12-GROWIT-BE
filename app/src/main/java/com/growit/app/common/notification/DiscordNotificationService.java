package com.growit.app.common.notification;

import java.util.HashMap;
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
@Slf4j
public class DiscordNotificationService implements NotificationService {

  private final RestTemplate restTemplate = new RestTemplate();

  private final String webhookUrl;

  public DiscordNotificationService(@Value("${DISCORD_WEBHOOK_URL:}") String webhookUrl) {
    this.webhookUrl = webhookUrl == null ? "" : webhookUrl.trim();
  }

  @Override
  public void sendErrorNotification(String uri, String method, String errorType, String message) {
    if (webhookUrl.isEmpty()) {
      return; // 웹훅 주소가 설정되지 않은 환경(로컬·테스트)에서는 알림을 보내지 않아요.
    }
    try {
      Map<String, Object> discordMessage = new HashMap<>();
      discordMessage.put(
          "content",
          String.format(
              """
              🚨 **500 Internal Server Error** 🚨
              **URI:** %s
              **Method:** %s
              **Error:** %s
              **Message:** %s
              """,
              uri, method, errorType, message));

      restTemplate.postForEntity(webhookUrl, discordMessage, String.class);
    } catch (Exception e) {
      log.error("Failed to send Discord notification", e);
    }
  }
}
