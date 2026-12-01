#!/usr/bin/env bash
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cd "$repo"
test "$(uname -s)-$(uname -m)" = Linux-x86_64
destination="$repo/tmp/asm-arm-browser-probe/assets"
mkdir -p "$destination"
work="$(mktemp -d)"
trap 'rm -rf -- "$work"' EXIT

lock="$(node --input-type=module -e 'import {pinnedLinker} from "./scripts/lib/asm-browser-assets.mjs"; for (const key of ["version", "source", "sourceSha512"]) console.log(pinnedLinker[key]);')"
mapfile -t binutils <<< "$lock"
curl -fLSs --retry 3 --max-time 120 "${binutils[1]}" -o "$work/binutils.tar.xz"
printf '%s  %s\n' "${binutils[2]}" "$work/binutils.tar.xz" | sha512sum --check
tar -xJf "$work/binutils.tar.xz" -C "$work"
mkdir "$work/gas"
cd "$work/gas"
CC=musl-gcc CFLAGS='-Os -ffunction-sections -fdata-sections' LDFLAGS='-static -Wl,--gc-sections' \
  "$work/binutils-${binutils[0]}/configure" --target=arm-none-eabi \
  --enable-static --disable-shared --disable-plugins --disable-nls --disable-werror \
  --disable-ld --disable-gold --disable-gdb --disable-gdbserver --disable-sim \
  --disable-gprof --disable-gprofng --disable-binutils --disable-libctf --without-zstd
make -j "$(nproc)" MAKEINFO=true all-gas
header="$(LC_ALL=C readelf -lWd gas/as-new)"
if [[ "$header" == *INTERP* || "$header" == *'(NEEDED)'* ]]; then
  rm -f gas/as-new
  make -C gas MAKEINFO=true as-new LDFLAGS='-all-static -Wl,--gc-sections'
fi
strip --strip-unneeded -o "$destination/as.elf" gas/as-new
header="$(LC_ALL=C readelf -lWd "$destination/as.elf")"
if [[ "$header" == *INTERP* || "$header" == *'(NEEDED)'* ]]; then
  echo 'GNU as requiere enlace estático para Blink' >&2
  exit 1
fi
"$destination/as.elf" --version

git clone --quiet --depth 1 --branch v2.1.4 --recurse-submodules https://github.com/AlexAltea/unicorn.js.git "$work/unicorn-js"
cd "$work/unicorn-js"
test "$(git rev-parse HEAD)" = fdfcc4fd5e7d4ceeebe6b4d65b19eea4aa655e5d
core="$(git -C unicorn rev-parse HEAD)"
# Reutilizar los parches de TCI del port y enlazar el puente C contra la
# biblioteca estática, con los controles de CPU de la API original.
python3 build.py arm
emcc -Os "$repo/scripts/lib/asm-arm-probe/cpu.c" unicorn/build/libunicorn.a -Iunicorn/include \
  -sMODULARIZE=1 -sEXPORT_ES6=1 -sENVIRONMENT=web,worker,node \
  -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=16777216 -sMAXIMUM_MEMORY=50331648 \
  -sEXPORTED_FUNCTIONS=_malloc,_free,_arm_run -sEXPORTED_RUNTIME_METHODS=HEAPU8 \
  -o "$destination/unicorn.mjs"
cd "$repo"
node --input-type=module - "$destination" "$core" <<'MANIFEST'
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pinnedLinker} from './scripts/lib/asm-browser-assets.mjs';
const [, , directory, core] = process.argv;
const files = Object.fromEntries(['as.elf', 'unicorn.mjs', 'unicorn.wasm'].map(name => {
  const bytes = readFileSync(join(directory, name));
  return [name, createHash('sha256').update(bytes).digest('hex')];
}));
const manifest = {binutils: pinnedLinker, gasTarget: 'arm-none-eabi',
  unicornPort: 'fdfcc4fd5e7d4ceeebe6b4d65b19eea4aa655e5d', unicornCore: core,
  bridgeSha256: createHash('sha256').update(readFileSync('scripts/lib/asm-arm-probe/cpu.c')).digest('hex'),
  gasCompiler: execFileSync('musl-gcc', ['--version'], {encoding: 'utf8'}).split('\n')[0],
  emscripten: execFileSync('emcc', ['--version'], {encoding: 'utf8'}).split('\n')[0],
  musl: execFileSync('dpkg-query', ['-W', '-f=${Version}', 'musl-dev'], {encoding: 'utf8'}).trim(), files};
writeFileSync(join(directory, 'toolchain.json'), JSON.stringify(manifest, null, 2) + '\n');
MANIFEST
