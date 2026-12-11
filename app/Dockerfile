FROM public.ecr.aws/awsguru/aws-lambda-adapter:0.9.1 AS lambda-adapter

FROM node:22-bookworm-slim AS node-runtime

FROM --platform=$BUILDPLATFORM node:22-bookworm-slim AS recap
WORKDIR /opt/recap
COPY recap/package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY recap/api ./api
COPY recap/lib ./lib
COPY recap/oauth ./oauth
COPY recap/public ./public
COPY recap/server.js recap/schema.sql ./

FROM eclipse-temurin:17-jre

COPY --from=lambda-adapter /lambda-adapter /opt/extensions/lambda-adapter

COPY --from=node-runtime /usr/local/bin/node /usr/local/bin/node
COPY --from=recap /opt/recap /opt/recap
ADD --chmod=0444 https://truststore.pki.rds.amazonaws.com/ap-northeast-2/ap-northeast-2-bundle.pem /opt/recap/rds-ca.pem

ARG JAR_FILE=build/libs/*.jar
COPY ${JAR_FILE} app.jar

ENV SERVER_PORT=8081
ENV RECAP_REQUIRE_DATABASE=1
ENV RECAP_MANAGE_PROCESS=true
ENV RECAP_RDS_CA=/opt/recap/rds-ca.pem
ENV AWS_LWA_PORT=8081
ENV AWS_LWA_READINESS_CHECK_PATH=/actuator/health/liveness
ENV AWS_LWA_ASYNC_INIT=true
ENV SPRING_MAIN_LAZY_INITIALIZATION=true
ENV JAVA_TOOL_OPTIONS="-XX:+TieredCompilation -XX:TieredStopAtLevel=1"
EXPOSE ${SERVER_PORT}
ENTRYPOINT ["java", "-jar", "/app.jar"]
