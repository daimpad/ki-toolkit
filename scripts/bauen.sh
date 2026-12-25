#!/usr/bin/env bash
# Stellt die auslieferbare Website zusammen.
#
#     bash scripts/bauen.sh <ziel>
#
# Beide Wege benutzen dieses Skript: die Vorschau auf GitHub Pages und der
# Zweig `live` für den eigenen Server. Stünde der Aufbau zweimal da, liefen
# Vorschau und Website auseinander, sobald jemand nur eine Stelle ändert.
set -euo pipefail

ziel=${1:?Aufruf: bash scripts/bauen.sh <ziel>}
cd "$(dirname "$0")/.."

rm -rf "$ziel"
mkdir -p "$ziel/wp-content/uploads"
cp -r site/. "$ziel/"
cp -r pics svg kartengenerator pdf "$ziel/"

# Die Downloads lagen in WordPress unter dieser Adresse. Verweise von anderen
# Websites sollen weiter funktionieren.
cp pdf/KI-Toolkit.de_*.pdf KI-Toolkit.de_.zip "$ziel/wp-content/uploads/"

# Die englische Fassung unter en/. Bricht ab, wenn ein Text nicht übersetzt ist.
python3 scripts/uebersetzen.py "$ziel"
