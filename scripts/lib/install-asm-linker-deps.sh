#!/usr/bin/env bash
set -euo pipefail

apt_options=(-q -o Acquire::Retries=1 -o Acquire::http::Timeout=20 -o Acquire::https::Timeout=20)
packages=(musl-tools bison flex)

if ! sudo apt-get "${apt_options[@]}" install -y --no-install-recommends "${packages[@]}"; then
  sudo apt-get "${apt_options[@]}" update
  sudo apt-get "${apt_options[@]}" install -y --no-install-recommends "${packages[@]}"
fi
