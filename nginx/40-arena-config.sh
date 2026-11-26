#!/bin/sh
# Generuje /usr/share/nginx/html/config.js ze zmiennych środowiskowych kontenera
# (docker-compose.yml -> environment). Uruchamiany przez entrypoint obrazu
# nginx (/docker-entrypoint.d/*.sh) przed startem serwera.
# Zmienna nieustawiona -> klucz pominięty -> aplikacja użyje wartości z builda.
# Zmienna ustawiona na pusty ciąg -> pusta wartość (np. API_URL="" = względne /v1/wf).
set -eu

OUT=/usr/share/nginx/html/config.js

json_escape() {
  printf '%s' "$1" | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g'
}

emit() { # emit <klucz w config.js> <nazwa zmiennej>
  eval "isset=\${$2+x}"
  [ -n "$isset" ] || return 0
  eval "val=\${$2}"
  printf '  "%s": "%s",\n' "$1" "$(json_escape "$val")"
}

{
  echo "// wygenerowane przy starcie kontenera przez 40-arena-config.sh"
  echo "window.__GALWORK_CONFIG__ = {"
  emit keycloak ARENA_KEYCLOAK_URL
  emit keycloak_client ARENA_KEYCLOAK_CLIENT
  emit api_url ARENA_API_URL
  echo "};"
} > "$OUT"

echo "40-arena-config.sh: zapisano $OUT"
