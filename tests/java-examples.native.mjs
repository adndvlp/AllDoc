import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename, dirname, join} from 'node:path';
import {test} from 'node:test';
import {javaCommandPlan, parseJavaSource} from '../scripts/lib/java-notes.mjs';

test('las recetas de Java compilan para su versión de referencia y su versión mínima', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-java-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const env = {...process.env};
  for (const key of ['JAVA_TOOL_OPTIONS', '_JAVA_OPTIONS', 'JDK_JAVA_OPTIONS', 'JDK_JAVAC_OPTIONS', 'CLASSPATH']) delete env[key];
  if (env.ALLDOC_JDK_HOME) env.JAVA_HOME = env.ALLDOC_JDK_HOME;
  const run = (program, args, cwd = directory, input) => {
    const maven = program === 'mvn';
    const executable = !maven && env.ALLDOC_JDK_HOME
      ? join(env.ALLDOC_JDK_HOME, 'bin', program + (process.platform === 'win32' ? '.exe' : '')) : program;
    const options = maven && env.ALLDOC_MAVEN_OFFLINE === '1' ? ['-o', ...args] : args;
    const result = spawnSync(executable, options, {cwd, env, input, encoding: 'utf8', timeout: maven ? 150_000 : 15_000});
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
  const {groups, downloads} = parseJavaSource(source);
  const examples = groups.flatMap(({children}) => children.flatMap(({body}) => body.examples));
  for (const example of examples) {
    for (const release of new Set([example.referenceJava, example.minJava])) {
      const work = await mkdtemp(join(directory, 'release-'));
      const files = [[example.filename, example.code + '\n'],
        ...(example.sourceFiles ?? []).map(file => [file.path, file.code + '\n']),
        ...(example.inputFiles ?? []).map(path => [path, downloads[path]])];
      for (const [path, content] of files) {
        const destination = join(work, path);
        await mkdir(dirname(destination), {recursive: true});
        await writeFile(destination, content);
      }
      const plan = javaCommandPlan(example, release);
      const [firstProgram, ...firstArgs] = plan[0];
      const compiled = run(firstProgram, firstArgs, work);
      if (example.resultKind === 'diagnostico') {
        assert.equal(compiled.status, 1, example.id + '\n' + compiled.stderr);
        assert.equal(compiled.stdout, '', example.id);
        const location = basename(example.filename) + ':' + example.expected.line + ':';
        assert.ok(compiled.stderr.split(/\r?\n/).some(line => line.startsWith(location)
          && /^\d+: /.test(line.slice(location.length)) && line.endsWith(example.expected.fragment)),
        example.id + '\n' + compiled.stderr);
        t.diagnostic(example.id + ' · --release ' + release + ' · stderr ' + JSON.stringify(compiled.stderr));
        continue;
      }
      assert.equal(compiled.status, 0, example.id + '\n' + compiled.stdout + compiled.stderr);
      const outputs = {classpath: 'out', jar: 'out', module: join('out', example.moduleName ?? ''), maven: 'target/classes'};
      const bytecode = await readFile(join(work, outputs[example.mode] ?? '', example.mainClass.replaceAll('.', '/') + '.class'));
      assert.equal(bytecode.readUInt32BE(0), 0xcafebabe, example.id);
      assert.equal(bytecode.readUInt16BE(6), release + 44, example.id);
      if (example.mode === 'maven') {
        const reportsDir = join(work, 'target/surefire-reports');
        let count = 0;
        for (const path of (await readdir(reportsDir)).filter(path => /^TEST-.+\.xml$/.test(path))) {
          const report = await readFile(join(reportsDir, path), 'utf8');
          const suite = /<testsuite\b[^>]*>/.exec(report)?.[0] ?? '';
          assert.match(suite, /\bfailures="0"/, example.id);
          assert.match(suite, /\berrors="0"/, example.id);
          assert.match(suite, /\bskipped="0"/, example.id);
          count += Number(/\btests="(\d+)"/.exec(suite)?.[1]);
        }
        assert.equal(count, example.testCount, example.id);
        t.diagnostic(example.id + ' · JUnit ' + count + ' pruebas');
      }
      for (const [program, ...args] of plan.slice(1, -1)) {
        const result = run(program, args, work);
        assert.equal(result.status, 0, example.id + '\n' + result.stderr);
      }
      const [program, ...args] = plan.at(-1);
      const observed = run(program, args, work, example.stdin ?? '');
      assert.deepEqual(observed, example.expected, example.id);
      const outputFiles = Object.fromEntries((example.inputFiles ?? []).map(path => [path, downloads[path]]));
      Object.assign(outputFiles, example.expectedFiles);
      for (const [path, expected] of Object.entries(outputFiles)) {
        if (expected === null) {
          await assert.rejects(readFile(join(work, path)), {code: 'ENOENT'}, example.id + ' · ' + path);
        } else {
          assert.deepEqual(await readFile(join(work, path)), Buffer.from(expected), example.id + ' · ' + path);
        }
      }
      t.diagnostic(example.id + ' · --release ' + release + ' · ' + JSON.stringify(observed));
    }
  }
});
