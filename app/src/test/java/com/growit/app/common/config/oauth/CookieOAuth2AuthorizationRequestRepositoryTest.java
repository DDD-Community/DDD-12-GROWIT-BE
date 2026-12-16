package com.growit.app.common.config.oauth;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.servlet.http.Cookie;
import java.util.Base64;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.oauth2.core.endpoint.OAuth2AuthorizationRequest;

class CookieOAuth2AuthorizationRequestRepositoryTest {

  private final CookieOAuth2AuthorizationRequestRepository repository =
      new CookieOAuth2AuthorizationRequestRepository("test-signing-secret");

  @Test
  void loadsOnlyAnUntamperedCookieSignedWithTheSameKey() {
    var authorizationRequest =
        OAuth2AuthorizationRequest.authorizationCode()
            .authorizationUri("https://example.com/authorize")
            .clientId("client")
            .redirectUri("https://example.com/callback")
            .scopes(java.util.Set.of("profile"))
            .state("state")
            .attributes(attributes -> attributes.put("registration_id", "kakao"))
            .additionalParameters(parameters -> parameters.put("prompt", "consent"))
            .build();
    var response = new MockHttpServletResponse();
    repository.saveAuthorizationRequest(
        authorizationRequest, new MockHttpServletRequest(), response);
    String value = response.getHeader("Set-Cookie").split(";", 2)[0].split("=", 2)[1];

    assertThat(load(value)).isNotNull();
    assertThat(load(value).getState()).isEqualTo("state");
    assertThat(load(value).getAttributes()).containsEntry("registration_id", "kakao");
    assertThat(load(value).getAdditionalParameters()).containsEntry("prompt", "consent");

    byte[] changed = Base64.getUrlDecoder().decode(value);
    changed[changed.length - 1] ^= 1;
    assertThat(load(Base64.getUrlEncoder().withoutPadding().encodeToString(changed))).isNull();
    assertThat(load("not-a-cookie!")).isNull();
    assertThat(
            new CookieOAuth2AuthorizationRequestRepository("different-secret")
                .loadAuthorizationRequest(request(value)))
        .isNull();
  }

  private OAuth2AuthorizationRequest load(String value) {
    return repository.loadAuthorizationRequest(request(value));
  }

  private MockHttpServletRequest request(String value) {
    var request = new MockHttpServletRequest();
    request.setCookies(new Cookie("GROWIT_OAUTH2_REQUEST", value));
    return request;
  }
}
