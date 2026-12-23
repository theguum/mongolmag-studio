#!/usr/bin/env bash
# Polite, globally serialized fetch for Wikimedia (and other image hosts).
# Usage: engine/commons_get.sh <url> [output-file]   (no output file -> stdout)
# All forks share one lock, so requests are >=5 s apart across the whole machine.
# 429 -> the host+kind (api/search vs pages vs files) gets a cool-down of Retry-After (20..180 s; never less than the server asks); the lock is
# released while waiting, so other hosts/kinds keep moving. api.php / search: ONE try only (they are "too busy"
# from here — use /wiki/ pages or index.php?action=raw instead). Never use a browser UA.
# Pictures (since 12/2026): https://thumb.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<File>/<width>px-<File>, standard widths only
# (250/330/500/960/1280/1920); upload.wikimedia.org/…/thumb/ answers 429 now. Rules: https://wikitech.wikimedia.org/wiki/Robot_policy
set -u
URL="$1"; OUT="${2:-}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
UA='MongolMaagBot/1.0 (https://www.youtube.com/@mongolmag)'
mkdir -p "$ROOT/usage"
HOST="$(printf '%s' "$URL" | sed -E 's#^[a-z]+://([^/]+).*#\1#')"
KIND=page; MAXTRY=3
case "$URL" in *api.php*|*search=*|*Special:Search*) KIND=api; MAXTRY=1;; esac
COOL="$ROOT/usage/.commons.cool.$HOST.$KIND"
TMP="$(mktemp)"; HDR="$(mktemp)"
for try in $(seq 1 $MAXTRY); do
  # wait out a cool-down for this host+kind (outside the lock)
  if [ -f "$COOL" ]; then now=$(date +%s); until=$(cat "$COOL" 2>/dev/null || echo 0); [ "$until" -gt "$now" ] && sleep $((until-now))
  fi
  exec 9>"$ROOT/usage/.commons.lock"; flock 9
  sleep 5
  code=$(curl -sS -L -m 120 -A "$UA" -D "$HDR" -o "$TMP" -w '%{http_code}' "$URL" || echo 000)
  if [ "$code" = "429" ]; then
    ra=$(grep -i '^retry-after:' "$HDR" | tail -1 | tr -dc '0-9'); ra=${ra:-90}
    [ "$ra" -lt 20 ] && ra=20; [ "$ra" -gt 180 ] && ra=180
    echo $(( $(date +%s) + ra )) > "$COOL"
  fi
  exec 9>&-    # release the lock
  if [ "$code" = "200" ]; then
    if [ -n "$OUT" ]; then mv "$TMP" "$OUT"; else cat "$TMP"; rm -f "$TMP"; fi
    rm -f "$HDR"; exit 0
  fi
  if [ "$code" = "429" ]; then echo "commons_get: 429 from $HOST ($KIND), cool-down ${ra}s (try $try/$MAXTRY): $(sed 's/<[^>]*>//g' "$TMP" | tr -s ' \n\t' ' ' | tail -c 260)" >&2; continue; fi
  echo "commons_get: HTTP $code for $URL" >&2; break
done
rm -f "$TMP" "$HDR"; exit 1
