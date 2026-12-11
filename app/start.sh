#!/bin/sh
set -eu

node /opt/recap/server.js &
exec java -jar /app.jar
