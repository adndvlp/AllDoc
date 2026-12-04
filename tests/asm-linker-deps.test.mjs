import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';

const script = fileURLToPath(new URL('../scripts/lib/install-asm-linker-deps.sh', import.meta.url));

test('la preparación de GNU ld solo actualiza los índices de APT si la instalación lo necesita', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-linker-apt-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const calls = join(directory, 'calls');
  const firstInstall = join(directory, 'installed-once');
  await writeFile(join(directory, 'sudo'), [
    '#!/bin/bash',
    'printf "%s\\n" "$*" >> "$APT_TEST_CALLS"',
    'if [[ " $* " == *" update "* && "$APT_TEST_UPDATE_FAILS" == 1 ]]; then exit 100; fi',
    'if [[ " $* " == *" install "* && ! -e "$APT_TEST_FIRST_INSTALL" ]]; then',
    '  : > "$APT_TEST_FIRST_INSTALL"',
    '  exit "$APT_TEST_FIRST_STATUS"',
    'fi',
    'exit 0',
    '',
  ].join('\n'), {mode: 0o700});

  for (const [firstStatus, updateFails, expected, exit] of [
    [0, 0, ['install'], 0],
    [100, 0, ['install', 'update', 'install'], 0],
    [100, 1, ['install', 'update'], 100],
  ]) {
    await writeFile(calls, '');
    await rm(firstInstall, {force: true});
    const result = spawnSync('bash', [script], {
      encoding: 'utf8',
      timeout: 5000,
      env: {...process.env, PATH: directory + ':' + process.env.PATH, APT_TEST_CALLS: calls,
        APT_TEST_FIRST_INSTALL: firstInstall, APT_TEST_FIRST_STATUS: String(firstStatus), APT_TEST_UPDATE_FAILS: String(updateFails)},
    });
    assert.equal(result.status, exit, result.stderr);
    const commands = (await readFile(calls, 'utf8')).trim().split('\n');
    assert.deepEqual(commands.map(line => line.match(/\b(install|update)\b/)?.[1]), expected);
    for (const command of commands) {
      assert.match(command, /Acquire::Retries=[0-2]/);
      assert.match(command, /Acquire::http::Timeout=20/);
      assert.match(command, /Acquire::https::Timeout=20/);
    }
  }
});
