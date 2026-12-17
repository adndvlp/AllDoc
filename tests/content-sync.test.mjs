import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,cp,rm,readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';

test('las salidas versionadas corresponden al árbol editorial', () => {
  const run = spawnSync(process.execPath,['--experimental-strip-types','scripts/content/cli.mjs','check'],{encoding:'utf8'});
  assert.equal(run.status,0,run.stderr);
});

test('la vista de lectura genera primero y prescinde del servidor de práctica', async t => {
  const root=await mkdtemp(join(tmpdir(),'alldoc-lectura-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const source=join(root,'content');
  await cp('tests/fixtures/content/v1',source,{recursive:true});
  // Simula la entrada de Docusaurus sin abrir puertos ni iniciar el editor.
  const directory=join(root,'node_modules/@docusaurus/core/bin');
  await mkdir(directory,{recursive:true});
  await writeFile(join(directory,'docusaurus.mjs'),`
    import {existsSync} from 'node:fs';
    if (process.env.ALLDOC_READ_ONLY!=='1') process.exit(3);
    if (!existsSync('docs/matematicas/aritmetica/dobles/definicion.mdx')) process.exit(2);
    console.log('Entrada de prueba',process.argv.slice(2).join(' '));
  `);
  const run=command=>spawnSync(process.execPath,['--experimental-strip-types','scripts/content/cli.mjs',
    command,'--root',root,'--solo-lectura'],{encoding:'utf8',timeout:20_000});
  const result=run('preview');
  assert.equal(result.status,0,result.stderr);
  assert.match(result.stdout,/Entrada de prueba start --host 127\.0\.0\.1 --port 3000 --no-open/);
  assert.equal(run('generate').status,1);
  await writeFile(join(source,'matematicas/aritmetica/dobles/definicion.md'),'Sin cabecera');
  const failed=run('preview');
  assert.equal(failed.status,1);
  assert.doesNotMatch(failed.stdout,/Entrada de prueba/);
});

test('check detecta cambios en fuentes y salidas sin modificar los documentos', async t => {
  const root=await mkdtemp(join(tmpdir(),'alldoc-check-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const source=join(root,'content');
  await cp('tests/fixtures/content/v1',source,{recursive:true});
  const run = command => spawnSync(process.execPath,['--experimental-strip-types','scripts/content/cli.mjs',
    command,'--root',root],{encoding:'utf8'});
  assert.equal(run('generate').status,0);
  assert.equal(run('check').status,0);
  const file=join(source,'matematicas/aritmetica/dobles/definicion.md');
  const target=join(root,'src/content/notes/v1/matematicas/aritmetica/dobles.ts');
  const previous=await readFile(target,'utf8');
  await writeFile(file,(await readFile(file,'utf8')).replace('dos cajas','tres cajas'));
  const changed = run('check');
  assert.equal(changed.status,1);
  assert.match(changed.stderr,/dobles\.ts/);
  assert.equal(await readFile(target,'utf8'),previous);
  assert.equal(run('generate').status,0);
  assert.equal(run('check').status,0);
  await writeFile(file,'Cabecera incompleta');
  assert.equal(run('validate').status,1);
  assert.equal(run('generate').status,1);
  assert.match(await readFile(target,'utf8'), /tres cajas/);
});
