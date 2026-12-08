#!/usr/bin/env bash
# Render writeup/index.html to the Milestone 4 summary PDF and page previews. Run from anywhere.
set -e
cd "$(dirname "$0")"
CH="/c/Program Files/Google/Chrome/Application/chrome.exe"
P=$(cygpath -w "$PWD")
URL="file:///${P//\//}/index.html"
"$CH" --headless=new --disable-gpu --allow-file-access-from-files --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$P\Team8_Gacha_Milestone4_Summary.pdf" "$URL" 2>/dev/null
python -c "from pypdf import PdfReader; print('pages:', len(PdfReader('Team8_Gacha_Milestone4_Summary.pdf').pages))"
