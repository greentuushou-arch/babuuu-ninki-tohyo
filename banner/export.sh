#!/bin/sh
# 使い方: sh banner/export.sh → banner/out/ に 1600x900 / 1600x311 / 1200x1200 の PNG と JPG
C="/c/Program Files/Google/Chrome/Application/chrome.exe"
D=$(cd "$(dirname "$0")" && pwd -W)
mkdir -p "$(dirname "$0")/out"
for spec in 900:1600:900 311:1600:311 1200:1200:1200; do
  s=${spec%%:*}; rest=${spec#*:}; w=${rest%%:*}; h=${rest#*:}
  name="babuuu-oshi-banner-${w}x$h"
  "$C" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=5000 \
    --window-size=$w,$h --screenshot="$D/out/$name.png" "file:///$D/banner.html?s=$s" 2>/dev/null
  python -c "from PIL import Image;Image.open(r'$D/out/$name.png').convert('RGB').save(r'$D/out/$name.jpg',quality=92)"
done
