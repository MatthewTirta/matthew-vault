#!/bin/sh
# Render 5 slide PNG + slide-5-promo.png 1080x1440 pakai Edge. Jalanin dari folder ini.
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; W=$(pwd -W); T=$(mktemp -d); TW=$(cd "$T" && pwd -W)
for i in 1 2 3 4 5 6; do
 o=slide-$i; [ $i = 6 ] && o=slide-5-promo
 "$E" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --user-data-dir="$TW/$i" --window-size=1080,1440 --screenshot="$W/$o.png" "file:///$W/carousel.html?s=$i" >/dev/null 2>&1 &
done; wait
