package com.growit.app.common.config.oauth;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.ByteArrayInputStream;
import java.io.ObjectInputFilter;
import java.io.ObjectInputStream;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.client.web.AuthorizationRequestRepository;
import org.springframework.security.oauth2.core.endpoint.OAuth2AuthorizationRequest;
import org.springframework.stereotype.Component;
import org.springframework.util.SerializationUtils;

/** Stores OAuth state in short-lived cookies so callbacks work across Lambda instances. */
@Component
public class CookieOAuth2AuthorizationRequestRepository
    implements AuthorizationRequestRepository<OAuth2AuthorizationRequest> {

  private static final String AUTHORIZATION_REQUEST_COOKIE = "GROWIT_OAUTH2_REQUEST";
  private static final String REDIRECT_URI_COOKIE = "GROWIT_OAUTH2_REDIRECT";
  private static final int COOKIE_MAX_AGE_SECONDS = 180;
  private static final int SIGNATURE_BYTES = 32;
  // 쿠키 값은 브라우저가 마음대로 바꿀 수 있어서, 서명을 확인하기 전에는 절대 역직렬화하지 않아요.
  // 서명이 맞더라도 OAuth2AuthorizationRequest를 이루는 클래스만 읽도록 한 번 더 막아요.
  private static final ObjectInputFilter DESERIALIZATION_FILTER =
      ObjectInputFilter.Config.createFilter(
          "maxdepth=20;maxrefs=1000;maxbytes=16384;"
              + "org.springframework.security.oauth2.core.endpoint.*;"
              + "org.springframework.security.oauth2.core.AuthorizationGrantType;"
              + "java.lang.*;java.util.*;!*");

  private final SecretKeySpec signingKey;

  public CookieOAuth2AuthorizationRequestRepository(
      @Value("${OAUTH_COOKIE_SECRET:${jwt.secret-key}}") String secret) {
    try {
      byte[] key =
          MessageDigest.getInstance("SHA-256")
              .digest(("growit-oauth2-request:" + secret).getBytes(StandardCharsets.UTF_8));
      this.signingKey = new SecretKeySpec(key, "HmacSHA256");
    } catch (GeneralSecurityException e) {
      throw new IllegalStateException("OAuth 쿠키 서명 키를 만들 수 없어요.", e);
    }
  }

  @Override
  public OAuth2AuthorizationRequest loadAuthorizationRequest(HttpServletRequest request) {
    String value = getCookie(request, AUTHORIZATION_REQUEST_COOKIE);
    if (value == null) {
      return null;
    }
    byte[] signed;
    try {
      signed = Base64.getUrlDecoder().decode(value);
    } catch (IllegalArgumentException e) {
      return null;
    }
    if (signed.length <= SIGNATURE_BYTES) {
      return null;
    }
    byte[] serialized = Arrays.copyOfRange(signed, SIGNATURE_BYTES, signed.length);
    byte[] signature = Arrays.copyOf(signed, SIGNATURE_BYTES);
    if (!MessageDigest.isEqual(signature, sign(serialized))) {
      return null;
    }
    try (var in = new ObjectInputStream(new ByteArrayInputStream(serialized))) {
      in.setObjectInputFilter(DESERIALIZATION_FILTER);
      Object read = in.readObject();
      return read instanceof OAuth2AuthorizationRequest req ? req : null;
    } catch (Exception e) {
      return null;
    }
  }

  private byte[] sign(byte[] data) {
    try {
      Mac mac = Mac.getInstance("HmacSHA256");
      mac.init(signingKey);
      return mac.doFinal(data);
    } catch (GeneralSecurityException e) {
      throw new IllegalStateException("OAuth 쿠키에 서명할 수 없어요.", e);
    }
  }

  @Override
  public void saveAuthorizationRequest(
      OAuth2AuthorizationRequest authorizationRequest,
      HttpServletRequest request,
      HttpServletResponse response) {
    if (authorizationRequest == null) {
      deleteCookie(response, AUTHORIZATION_REQUEST_COOKIE);
      return;
    }

    byte[] serialized = SerializationUtils.serialize(authorizationRequest);
    byte[] signature = sign(serialized);
    byte[] signed = new byte[signature.length + serialized.length];
    System.arraycopy(signature, 0, signed, 0, signature.length);
    System.arraycopy(serialized, 0, signed, signature.length, serialized.length);
    addCookie(
        response,
        AUTHORIZATION_REQUEST_COOKIE,
        Base64.getUrlEncoder().withoutPadding().encodeToString(signed));

    String redirectUri = request.getParameter("redirect-uri");
    if (redirectUri != null && !redirectUri.isBlank()) {
      String encoded =
          Base64.getUrlEncoder()
              .withoutPadding()
              .encodeToString(redirectUri.getBytes(StandardCharsets.UTF_8));
      addCookie(response, REDIRECT_URI_COOKIE, encoded);
    }
  }

  @Override
  public OAuth2AuthorizationRequest removeAuthorizationRequest(
      HttpServletRequest request, HttpServletResponse response) {
    OAuth2AuthorizationRequest authorizationRequest = loadAuthorizationRequest(request);
    deleteCookie(response, AUTHORIZATION_REQUEST_COOKIE);
    return authorizationRequest;
  }

  public String getRedirectUri(HttpServletRequest request) {
    String value = getCookie(request, REDIRECT_URI_COOKIE);
    if (value == null) {
      return null;
    }
    return new String(Base64.getUrlDecoder().decode(value), StandardCharsets.UTF_8);
  }

  public void clearRedirectUri(HttpServletResponse response) {
    deleteCookie(response, REDIRECT_URI_COOKIE);
  }

  private String getCookie(HttpServletRequest request, String name) {
    if (request.getCookies() == null) {
      return null;
    }
    for (var cookie : request.getCookies()) {
      if (name.equals(cookie.getName())) {
        return cookie.getValue();
      }
    }
    return null;
  }

  private void addCookie(HttpServletResponse response, String name, String value) {
    response.addHeader(
        "Set-Cookie",
        name
            + "="
            + value
            + "; Path=/; Max-Age="
            + COOKIE_MAX_AGE_SECONDS
            + "; HttpOnly; Secure; SameSite=Lax");
  }

  private void deleteCookie(HttpServletResponse response, String name) {
    response.addHeader(
        "Set-Cookie", name + "=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax");
  }
}
