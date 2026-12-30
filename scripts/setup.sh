#!/usr/bin/env bash
# Shared environment setup for the dev container, Cursor/Grok cloud agents, and CI.
# Any failed command exits immediately so install problems are visible.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

NODE_VERSION="$(tr -d '[:space:]' < .nvmrc)"
NODE_PREFIX="${HOME}/.local/node-v${NODE_VERSION}"

need_cmd() {
  command -v "$1" >/dev/null 2>&1
}

as_root() {
  if [ "$(id -u)" -eq 0 ]; then
    "$@"
  elif need_cmd sudo; then
    sudo "$@"
  else
    echo "Need root privileges to run: $*" >&2
    exit 1
  fi
}

install_apt_packages() {
  local missing=()
  local pkg
  for pkg in "$@"; do
    if ! dpkg -s "$pkg" >/dev/null 2>&1; then
      missing+=("$pkg")
    fi
  done

  if [ "${#missing[@]}" -eq 0 ]; then
    return 0
  fi

  if ! need_cmd apt-get; then
    echo "Missing packages (${missing[*]}) and apt-get is not available." >&2
    exit 1
  fi

  as_root apt-get update
  as_root apt-get install -y --no-install-recommends "${missing[@]}"
}

persist_path() {
  local dir="$1"
  export PATH="${dir}:${PATH}"
  if [ -n "${GITHUB_PATH:-}" ]; then
    echo "${dir}" >> "${GITHUB_PATH}"
  fi
}

install_node_shims() {
  local prefix="$1"
  mkdir -p "${HOME}/.local/bin"
  ln -sfn "${prefix}/bin/node" "${HOME}/.local/bin/node"
  ln -sfn "${prefix}/bin/npm" "${HOME}/.local/bin/npm"
  ln -sfn "${prefix}/bin/npx" "${HOME}/.local/bin/npx"
  persist_path "${HOME}/.local/bin"
  persist_path "${prefix}/bin"
}

node_arch() {
  case "$(uname -m)" in
    x86_64|amd64) echo "x64" ;;
    aarch64|arm64) echo "arm64" ;;
    *)
      echo "Unsupported architecture: $(uname -m)" >&2
      exit 1
      ;;
  esac
}

install_node() {
  if need_cmd node && [ "$(node -v)" = "v${NODE_VERSION}" ] && need_cmd npm; then
    return 0
  fi

  if [ -x "${NODE_PREFIX}/bin/node" ] && [ "$("${NODE_PREFIX}/bin/node" -v)" = "v${NODE_VERSION}" ]; then
    install_node_shims "${NODE_PREFIX}"
    return 0
  fi

  if ! need_cmd curl; then
    install_apt_packages curl ca-certificates
  fi
  if ! need_cmd tar; then
    install_apt_packages tar
  fi
  if ! need_cmd xz && ! need_cmd xzcat; then
    install_apt_packages xz-utils
  fi

  local arch tarball url tmp
  arch="$(node_arch)"
  tarball="node-v${NODE_VERSION}-linux-${arch}.tar.xz"
  url="https://nodejs.org/dist/v${NODE_VERSION}/${tarball}"
  tmp="$(mktemp -d)"

  echo "Installing Node.js v${NODE_VERSION} from ${url}"
  curl -fsSL "${url}" -o "${tmp}/${tarball}"
  mkdir -p "${NODE_PREFIX}"
  tar -xJf "${tmp}/${tarball}" -C "${NODE_PREFIX}" --strip-components=1
  rm -rf "${tmp}"

  install_node_shims "${NODE_PREFIX}"

  if ! need_cmd node || [ "$(node -v)" != "v${NODE_VERSION}" ]; then
    echo "Node.js installation failed: expected v${NODE_VERSION}, got $(command -v node >/dev/null && node -v || echo missing)." >&2
    exit 1
  fi
  if ! need_cmd npm; then
    echo "Node.js installation failed: npm is not on PATH." >&2
    exit 1
  fi
}

install_node

if [ ! -f package-lock.json ]; then
  echo "package-lock.json is missing; npm ci cannot run." >&2
  exit 1
fi

npm ci

echo "Setup complete: Node $(node -v), npm $(npm -v)"
