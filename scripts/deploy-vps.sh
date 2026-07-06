#!/usr/bin/env bash
set -euo pipefail

: "${VPS_HOST:?Set VPS_HOST, for example user@server.example.com}"
APP_DIR="${APP_DIR:-/opt/cv-ma}"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.yml}"

ssh "$VPS_HOST" "mkdir -p '$APP_DIR'"
rsync -az --delete \
  --exclude .git \
  --exclude node_modules \
  --exclude dist \
  ./ "$VPS_HOST:$APP_DIR/"
ssh "$VPS_HOST" "cd '$APP_DIR' && docker compose -f '$COMPOSE_FILE' up -d --build"
