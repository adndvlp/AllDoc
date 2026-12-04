#!/usr/bin/env bash
set -euo pipefail

if ! command -v clang-19 >/dev/null || ! command -v clang++-19 >/dev/null; then
  sudo apt-get update -qq
  sudo apt-get install -y --no-install-recommends clang-19
fi
clang-19 --version
