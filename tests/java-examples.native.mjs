import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {parseJavaSource} from '../scripts/lib/java-notes.mjs';

test('las recetas de Java compilan para su versión de referencia y su versión mínima', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-java-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const env = {...process.env};
  for (const key of ['JAVA_TOOL_OPTIONS', '_JAVA_OPTIONS', 'JDK_JAVA_OPTIONS', 'JDK_JAVAC_OPTIONS', 'CLASSPATH']) delete env[key];
  const run = (program, args, cwd = directory, input) => {
    const executable = process.env.ALLDOC_JDK_HOME
      ? join(process.env.ALLDOC_JDK_HOME, 'bin', program + (process.platform === 'win32' ? '.exe' : '')) : program;
    const result = spawnSync(executable, args, {cwd, env, input, encoding: 'utf8', timeout: 15_000});
    assert.ifError(result.error);
    return {stdout: result.stdout, stderr: result.stderr, status: result.status};
  };
  const compiler = run('javac', ['-version']);
  assert.equal(compiler.status, 0, compiler.stderr);
  assert.match(compiler.stdout, /^javac \d+/);
  const vm = run('java', ['--version']);
  assert.equal(vm.status, 0, vm.stderr);
  t.diagnostic(compiler.stdout.trim() + ' · ' + vm.stdout.split('\n')[0]);

  const source = await readFile(new URL('../specs/java.md', import.meta.url), 'utf8');
  const {groups} = parseJavaSource(source);
  const examples = groups.flatMap(({children}) => children.flatMap(({body}) => body.examples));
  for (const example of examples) {
    for (const release of new Set([example.referenceJava, example.minJava])) {
      const work = await mkdtemp(join(directory, 'release-'));
      await writeFile(join(work, example.filename), example.code + '\n');
      const flags = ['--release', String(release), '-encoding', 'UTF-8'];
      if (example.resultKind === 'diagnostico') {
        const compiled = run('javac', [...flags, '-XDrawDiagnostics', example.filename], work);
        assert.equal(compiled.status, 1, example.id + '\n' + compiled.stderr);
        assert.equal(compiled.stdout, '', example.id);
        const location = example.filename + ':' + example.expected.line + ':';
        assert.ok(compiled.stderr.split(/\r?\n/).some(line => line.startsWith(location)
          && /^\d+: /.test(line.slice(location.length)) && line.endsWith(example.expected.fragment)),
        example.id + '\n' + compiled.stderr);
        t.diagnostic(example.id + ' · --release ' + release + ' · stderr ' + JSON.stringify(compiled.stderr));
        continue;
      }
      const compiled = run('javac', [...flags, example.filename], work);
      assert.equal(compiled.status, 0, example.id + '\n' + compiled.stderr);
      const bytecode = await readFile(join(work, example.mainClass + '.class'));
      assert.equal(bytecode.readUInt32BE(0), 0xcafebabe, example.id);
      assert.equal(bytecode.readUInt16BE(6), release + 44, example.id);
      const observed = run('java', [example.mainClass, ...(example.args ?? [])], work, example.stdin ?? '');
      assert.deepEqual(observed, example.expected, example.id);
      t.diagnostic(example.id + ' · --release ' + release + ' · ' + JSON.stringify(observed));
    }
  }
});
