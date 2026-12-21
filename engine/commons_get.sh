#!/usr/bin/env bash
# Polite, globally serialized fetch for Wikimedia (and other image hosts).
# Usage: engine/commons_get.sh <url> [output-file]   (no output file -> stdout)
# All forks share one lock, so requests are >=5 s apart across the whole machine.
# 429 -> waits Retry-After (60..180 s) and retries, at most 3 times. Never use a browser UA.
set -u
URL="$1"; OUT="${2:-}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
UA='MongolMaagBot/1.0 (https://www.youtube.com/@mongolmag)'
mkdir -p "$ROOT/usage"
exec 9>"$ROOT/usage/.commons.lock"
flock 9
TMP="$(mktemp)"; HDR="$(mktemp)"
for try in 1 2 3; do
  sleep 5
  code=$(curl -sS -L -m 120 -A "$UA" -D "$HDR" -o "$TMP" -w '%{http_code}' "$URL" || echo 000)
  if [ "$code" = "200" ]; then
    if [ -n "$OUT" ]; then mv "$TMP" "$OUT"; else cat "$TMP"; rm -f "$TMP"; fi
    rm -f "$HDR"; exit 0
  fi
  if [ "$code" = "429" ]; then
    ra=$(grep -i '^retry-after:' "$HDR" | tail -1 | tr -dc '0-9'); ra=${ra:-90}
    [ "$ra" -lt 60 ] && ra=60; [ "$ra" -gt 180 ] && ra=180
    echo "commons_get: 429, waiting ${ra}s (try $try)" >&2; sleep "$ra"; continue
  fi
  echo "commons_get: HTTP $code for $URL" >&2; break
done
rm -f "$TMP" "$HDR"; exit 1
