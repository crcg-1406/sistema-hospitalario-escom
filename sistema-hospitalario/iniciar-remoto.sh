#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

# Si quedó una instancia previa ocupando el puerto 3000, cerrarla limpiamente
OLD_PIDS=$(lsof -ti :3000 2>/dev/null || true)
if [[ -n "$OLD_PIDS" ]]; then
  echo "Cerrando instancia previa en puerto 3000 ($OLD_PIDS)..."
  kill $OLD_PIDS 2>/dev/null || true
  sleep 0.5
fi

exec node server.js "$@"
