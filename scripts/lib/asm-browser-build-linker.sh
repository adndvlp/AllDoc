#!/usr/bin/env bash
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$repo"
test "$(uname -s)-$(uname -m)" = Linux-x86_64
command -v musl-gcc >/dev/null

destination="$repo/tmp/asm-browser-probe/assets"
build_work="$(mktemp -d)"
trap 'rm -rf -- "$build_work"' EXIT
const_lock="$(node --input-type=module -e 'import {pinnedLinker} from "./scripts/lib/asm-browser-assets.mjs"; for (const field of ["version", "source", "sourceSha512"]) console.log(pinnedLinker[field]);')"
mapfile -t source_lock <<< "$const_lock"
version="${source_lock[0]}"
archive="$build_work/binutils.tar.xz"
curl --fail --silent --show-error --location --retry 3 --max-time 90 "${source_lock[1]}" --output "$archive"
printf '%s  %s\n' "${source_lock[2]}" "$archive" | sha512sum --check
tar -xJf "$archive" -C "$build_work"
mkdir "$build_work/build"
cd "$build_work/build"

CC=musl-gcc CFLAGS='-Os -ffunction-sections -fdata-sections' LDFLAGS='-static -Wl,--gc-sections' \
  "$build_work/binutils-$version/configure" \
  --target=x86_64-linux-musl --enable-static --disable-shared --disable-plugins \
  --disable-nls --disable-werror --disable-gdb --disable-gdbserver --disable-gas \
  --disable-gold --disable-sim --disable-gprof --disable-gprofng --disable-binutils \
  --disable-libctf --without-zstd
make -j "$(nproc)" MAKEINFO=true all-ld

# Libtool requiere -all-static para enlazar también la libc estática.
rm -f -- ld/ld-new
make -C ld MAKEINFO=true V=1 ld-new LDFLAGS='-all-static -Wl,--gc-sections'
strip --strip-unneeded -o "$build_work/ld.elf" ld/ld-new
LC_ALL=C readelf -hW "$build_work/ld.elf" | grep -F 'Advanced Micro Devices X86-64'
program_headers="$(LC_ALL=C readelf -lW "$build_work/ld.elf")"
dynamic_section="$(LC_ALL=C readelf -dW "$build_work/ld.elf")"
if [[ "$program_headers" == *INTERP* || "$dynamic_section" == *'(NEEDED)'* ]]; then
  echo 'GNU ld debe quedar enlazado estáticamente' >&2
  printf '%s\n%s\n' "$program_headers" "$dynamic_section" >&2
  exit 1
fi
"$build_work/ld.elf" --version

cd "$repo"
mkdir -p "$destination"
install -m 0644 "$build_work/ld.elf" "$destination/ld.elf.pending"
node --input-type=module - "$destination" <<'ALLDOC_BINUTILS_MANIFEST'
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pinnedLinker, verifyBuiltLinker} from './scripts/lib/asm-browser-assets.mjs';
const root = process.argv[2];
const binary = readFileSync(join(root, 'ld.elf.pending'));
const metadata = {...pinnedLinker, binarySha256: createHash('sha256').update(binary).digest('hex'),
  compiler: execFileSync('musl-gcc', ['--version'], {encoding: 'utf8'}).split('\n')[0],
  musl: execFileSync('dpkg-query', ['-W', '-f=${Version}', 'musl-dev'], {encoding: 'utf8'}).trim()};
verifyBuiltLinker(metadata, binary);
writeFileSync(join(root, 'ld-build.json.pending'), JSON.stringify(metadata, null, 2) + '\n');
ALLDOC_BINUTILS_MANIFEST
mv "$destination/ld.elf.pending" "$destination/ld.elf"
mv "$destination/ld-build.json.pending" "$destination/ld-build.json"
