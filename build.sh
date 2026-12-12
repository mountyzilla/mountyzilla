#!/bin/sh
# Concatenate src/*.js in name order into mz.user.js.
# Usage: ./build.sh [--watch]
cd "$(dirname "$0")" || exit 1

build() {
  for f in src/*.js; do
    cat "$f" || return 1
  done > mz.user.js.tmp && mv mz.user.js.tmp mz.user.js
}

# 24-hour time, e.g. 23:59
stamp() {
  date '+%H:%M'
}

# name, size and checksum of each source, one per line
snapshot() {
  for f in src/*.js; do
    printf '%s %s\n' "$(cksum < "$f" | cut -d' ' -f1-2)" "$f"
  done
}

build || { echo "build failed" >&2; exit 1; }
echo "mz.user.js generated ($(ls src/*.js | wc -l) files)"

if [ "${1:-}" = "--watch" ]; then
  echo "Watching src/ for changes..."
  old=$(snapshot)
  # shortcut: 1s polling, swap for inotifywait/fswatch if latency matters
  while :; do
    sleep 1
    new=$(snapshot)
    if [ "$new" != "$old" ]; then
      if build; then
        printf '%s\n' "$new" | while IFS= read -r line; do
          case "$old" in
            *"$line"*) ;;
            *) echo "$(stamp) ${line##* } updated, mz.user.js regenerated" ;;
          esac
        done
      else
        echo "build failed" >&2
      fi
      old=$new
    fi
  done
fi
