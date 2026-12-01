import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:http';
import {resolve} from 'node:path';
import {serveBuild} from './lib/baseline.ts';
import {createRuntimeHandler} from './lib/runtime-http.mjs';
import {buildRuntime} from './build-practice-runtime.mjs';

const appDir = 'tmp/asm-arm-preview/site';
const runtimeDir = 'tmp/asm-arm-preview/runtime';
const args = process.argv.slice(2);
const armPreviewA64 = args.includes('--a64');
const app = await serveBuild(appDir, {port: 4183});
let handle = (_request, response) => response.writeHead(503).end();
const runtime = createServer((request, response) => handle(request, response));

async function command(args, env) {
  const processResult = spawn(process.execPath, args, {env, stdio: 'inherit'});
  const [status] = await once(processResult, 'exit');
  if (status !== 0) throw new Error(`Terminó con código ${status}: ${args.join(' ')}`);
}

try {
  runtime.listen(4184, 'localhost');
  await once(runtime, 'listening');
  const runtimeOrigin = 'http://localhost:4184';
  const env = {...process.env, PRACTICE_ASM_ARM_PREVIEW: '1', PRACTICE_ASM_ARM_A64_PREVIEW: armPreviewA64 ? '1' : '0',
    SITE_URL: app.url, PRACTICE_APP_ORIGIN: app.url,
    PRACTICE_ORIGIN: runtimeOrigin, PLAYWRIGHT_BASE_URL: app.url, DOCUSAURUS_NO_PERSISTENT_CACHE: '1',
    DOCUSAURUS_GENERATED_FILES_DIR_NAME: '.docusaurus-arm-preview',
    NODE_OPTIONS: process.env.NODE_OPTIONS ?? '--max-old-space-size=4096'};
  if (process.env.PLAYWRIGHT_SKIP_BUILD !== '1') {
    await command(['node_modules/@docusaurus/core/bin/docusaurus.mjs', 'build', '--out-dir', appDir], env);
  }
  const manifest = await buildRuntime({appOrigin: app.url, runtimeOrigin, outDir: runtimeDir, armPreview: true, armPreviewA64});
  handle = createRuntimeHandler({directory: resolve(runtimeDir), manifest});
  await command(['node_modules/playwright/cli.js', 'test', '-c', 'playwright.asm-arm-preview.config.ts', ...args.filter(arg => arg !== '--a64')], env);
} finally {
  runtime.close();
  runtime.closeAllConnections();
  await app.close();
}
