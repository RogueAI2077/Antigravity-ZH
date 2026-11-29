#!/usr/bin/env bash
# install.sh — macOS & Linux installer for Antigravity-ZH
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LANG_CHOICE="${1:-zh-CN}"

find_node_bin() {
  for candidate in \
    "$(command -v node 2>/dev/null || true)" \
    "/opt/homebrew/bin/node" \
    "/usr/local/bin/node" \
    "$SCRIPT_DIR/.runtime/node/bin/node"
  do
    if [ -n "$candidate" ] && [ -x "$candidate" ]; then
      local major
      major="$("$candidate" -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)"
      if [ "$major" -ge 22 ] 2>/dev/null; then
        echo "$candidate"
        return 0
      fi
    fi
  done
  return 1
}

provision_portable_node() {
  local os_name arch_name node_ver="v22.14.0"
  os_name="$(uname -s | tr '[:upper:]' '[:lower:]')"
  arch_name="$(uname -m)"
  case "$arch_name" in
    arm64|aarch64) arch_name="arm64" ;;
    x86_64|amd64)  arch_name="x64" ;;
    *) echo "Unsupported CPU architecture: $arch_name" >&2; exit 1 ;;
  esac

  local dist_name="node-${node_ver}-${os_name}-${arch_name}"
  local target_dir="$SCRIPT_DIR/.runtime"
  mkdir -p "$target_dir"
  echo "→ 未检测到 Node.js >= 22，正在拉取官方便携运行时 (${dist_name})..."
  curl -fsSL "https://nodejs.org/dist/${node_ver}/${dist_name}.tar.gz" -o "$target_dir/node.tar.gz"
  tar -xzf "$target_dir/node.tar.gz" -C "$target_dir"
  rm -f "$target_dir/node.tar.gz"
  rm -rf "$target_dir/node"
  mv "$target_dir/$dist_name" "$target_dir/node"
  echo "$target_dir/node/bin/node"
}

NODE_BIN="$(find_node_bin || provision_portable_node)"
chmod +x "$SCRIPT_DIR/bin/agzh.mjs" "$SCRIPT_DIR/uninstall.sh" 2>/dev/null || true

"$NODE_BIN" --disable-warning=ExperimentalWarning "$SCRIPT_DIR/bin/agzh.mjs" install --lang "$LANG_CHOICE" "${@:2}"
