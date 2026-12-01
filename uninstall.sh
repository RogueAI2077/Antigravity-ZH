#!/usr/bin/env bash
# uninstall.sh — Cleanly removes Antigravity-ZH autostart and restores original English UI
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

for candidate in \
  "$(command -v node 2>/dev/null || true)" \
  "/opt/homebrew/bin/node" \
  "/usr/local/bin/node" \
  "$SCRIPT_DIR/.runtime/node/bin/node"
do
  if [ -n "$candidate" ] && [ -x "$candidate" ]; then
    exec "$candidate" --disable-warning=ExperimentalWarning "$SCRIPT_DIR/bin/agzh.mjs" uninstall
  fi
done

echo "-> Node runtime not found, removing macOS LaunchAgent manually..."
launchctl bootout "gui/$(id -u)/io.github.rogueai2077.agzh" 2>/dev/null || true
rm -f "$HOME/Library/LaunchAgents/io.github.rogueai2077.agzh.plist"
rm -rf "$HOME/Applications/Antigravity (Localized).app" "$HOME/Applications/Antigravity 中文版.app"
echo "✔ Service configuration removed."
