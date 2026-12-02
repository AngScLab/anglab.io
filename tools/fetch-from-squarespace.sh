#!/usr/bin/env bash
# Copies the photos and download files from the old Squarespace site
# (anglab.io) into this repository, using tools/squarespace-manifest.tsv.
#
# Run it once, BEFORE the Squarespace subscription ends:
#   - on GitHub: Actions tab > "Fetch images from Squarespace" > Run workflow
#   - or on a Mac/Linux terminal from the repository folder:
#       bash tools/fetch-from-squarespace.sh
#
# Files that already exist are skipped, so it is safe to run again.

set -u
cd "$(dirname "$0")/.."

manifest="tools/squarespace-manifest.tsv"
ok=0; skipped=0; failed=0

while IFS=$'\t' read -r path url; do
  case "$path" in ""|\#*) continue ;; esac
  if [ -s "$path" ]; then
    skipped=$((skipped + 1))
    continue
  fi
  mkdir -p "$(dirname "$path")"
  if curl -fsSL --retry 3 --retry-delay 2 -A "Mozilla/5.0 (site migration)" -o "$path" "$url"; then
    ok=$((ok + 1))
  else
    rm -f "$path"
    failed=$((failed + 1))
    echo "Could not download: $path"
  fi
done < "$manifest"

echo "Downloaded: $ok   Already present: $skipped   Failed: $failed"
[ "$failed" -eq 0 ]
