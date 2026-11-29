import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {parseRustSource} from '../scripts/lib/rust-notes.mjs';

function run(command, args, cwd, env = {}) {
  const run = spawnSync(command, args, {cwd, encoding: 'utf8', timeout: 30_000,
    env: {...process.env, ...env}});
  if (run.error) throw run.error;
  assert.equal(run.signal, null, command);
  return {...run, stdout: run.stdout.replaceAll('\r\n', '\n'), stderr: run.stderr.replaceAll('\r\n', '\n')};
}

const source = await readFile(new URL('../specs/rust.md', import.meta.url), 'utf8');
const {groups, edition} = parseRustSource(source);
const examples = groups.flatMap(group => group.children.flatMap(note => note.body.examples));

test('los ejemplos publicados son reproducibles con Rust y Cargo nativos', async t => {
  for (const command of ['rustc', 'cargo']) {
    const version = run(command, ['--version']);
    assert.equal(version.status, 0, version.stderr);
    t.diagnostic(version.stdout.trim());
  }
  const root = await mkdtemp(join(tmpdir(), 'alldoc-rust-'));
  t.after(() => rm(root, {recursive: true, force: true}));

  for (const [index, example] of examples.entries()) {
    await t.test(example.id + ' ' + example.title, async () => {
      if (example.resultKind === 'procedimiento') {
        assert.ok(example.commands);
        assert.equal(example.files.length, 0);
        // Los pasos de instalación son instrucciones, se comprueba la toolchain arriba.
        return;
      }
      const cwd = join(root, String(index));
      for (const file of example.files) {
        const path = join(cwd, file.path);
        await mkdir(dirname(path), {recursive: true});
        await writeFile(path, file.code + '\n');
      }

      let result;
      if (example.files.some(file => file.path === 'Cargo.toml')) {
        assert.equal(example.resultKind, 'salida');
        assert.equal(example.commands, 'cargo run --quiet --offline');
        result = run('cargo', ['run', '--quiet', '--offline'], cwd, {CARGO_TARGET_DIR: join(cwd, 'target')});
      } else {
        assert.deepEqual(example.files.map(file => file.path), ['main.rs']);
        const binary = process.platform === 'win32' ? 'ejemplo.exe' : 'ejemplo';
        const compile = run('rustc', ['--edition=' + edition, '-C', 'overflow-checks=yes',
          '--error-format=json', 'main.rs', '-o', binary], cwd);
        if (example.resultKind === 'error-compilacion') {
          assert.ok(example.diagnosticCode);
          assert.ok(compile.status > 0, 'Se esperaba un fallo de compilación');
          const messages = compile.stderr.trim().split('\n').map(line => JSON.parse(line));
          assert.ok(messages.some(message => message.level === 'error' && message.code?.code === example.diagnosticCode
            && message.spans.some(span => span.is_primary && span.file_name === 'main.rs' && span.line_start > 0)), compile.stderr);
          return;
        }
        assert.equal(compile.status, 0, compile.stderr);
        result = run(join(cwd, binary), [], cwd, {RUST_BACKTRACE: '0'});
      }

      assert.equal(typeof example.expected, 'string', 'El resultado se declara como una cadena JSON');
      if (example.resultKind === 'error-ejecucion') {
        assert.ok(result.status > 0, 'Se esperaba un fallo de ejecución');
        assert.ok(result.stderr.includes(example.expected), result.stderr);
      } else {
        assert.equal(example.resultKind, 'salida');
        assert.equal(result.status, 0, result.stderr);
        assert.equal(result[example.channel], example.expected);
        assert.equal(result[example.channel === 'stdout' ? 'stderr' : 'stdout'], '');
      }
    });
  }
});
