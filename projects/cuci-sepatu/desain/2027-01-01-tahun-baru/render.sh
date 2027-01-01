#!/bin/sh
# Render post 1080x1440 dan story 1080x1920 pakai Edge.
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; W=$(pwd -W); T=$(mktemp -d); TW=$(cd "$T" && pwd -W)
for p in post:1440 story:1920; do n=${p%:*}
 "$E" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --user-data-dir="$TW/$n" --window-size=1080,${p#*:} --screenshot="$W/$n.png" "file:///$W/$n.html" >/dev/null 2>&1 &
done; wait
