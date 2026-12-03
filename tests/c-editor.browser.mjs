import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import webpack from 'webpack';

const root = fileURLToPath(new URL('../', import.meta.url));

function bundleEditor(directory) {
  const compiler = webpack({
    mode: 'development',
    context: root,
    entry: './src/practice/editor-driver.ts',
    target: 'web',
    devtool: false,
    output: {
      path: directory,
      filename: 'editor.js',
      library: {name: 'AllDocEditor', type: 'window'},
    },
    module: {rules: [{
      test: /\.ts$/,
      exclude: /node_modules/,
      use: join(root, 'scripts/lib/runtime-typescript-loader.cjs'),
    }]},
    plugins: [new webpack.optimize.LimitChunkCountPlugin({maxChunks: 1})],
  });
  return new Promise((resolve, reject) => {
    compiler.run((error, stats) => compiler.close(closeError => {
      if (error || closeError) reject(error || closeError);
      else if (stats.hasErrors()) reject(new Error(stats.toString({all: false, errors: true})));
      else resolve(join(directory, 'editor.js'));
    }));
  });
}

test('CodeMirror C17 completa el token y conserva un historial por archivo del proyecto', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-editor-'));
  let browser;
  try {
    const script = await bundleEditor(directory);
    browser = await chromium.launch();
    const page = await browser.newPage();
    await page.setContent('<main><div id="editor"></div><button>Siguiente control</button></main>');
    await page.addScriptTag({path: script});
    await page.evaluate(async () => {
      window.cEditor = await window.AllDocEditor.mountPracticeEditor(document.querySelector('#editor'), {
        workspace: {
          id: 'c-editor',
          toolKey: 'lenguajes/c',
          profileId: 'c-browsercc',
          dataset: {id: 'c-main', version: 1},
          files: [{path: 'main.c', languageId: 'c', content: ''}],
          activeFile: 'main.c',
          revision: 0,
          environmentVersion: 'test',
        },
        schema: {version: 0, entities: []},
        helpId: '',
        onChange() {},
        onExecute() {},
      });
    });

    const editor = page.getByRole('textbox', {name: 'Código C'});
    for (const {prefix, suffix, label, expected} of [
      {prefix: 'strl', suffix: '_borrador(texto)', label: 'strlen', expected: 'strlen(texto)'},
      {prefix: '#include <stri', suffix: '_borrador.h>', label: '<string.h>', expected: '#include <string.h>'},
      {prefix: 'real', suffix: '_borrador(datos, bytes)', label: 'realloc', expected: 'realloc(datos, bytes)'},
      {prefix: '#include <mat', suffix: '_borrador.h>', label: '<math.h>', expected: '#include <math.h>'},
    ]) {
      await editor.fill(prefix + suffix);
      await editor.press('Home');
      for (const _ of prefix) await editor.press('ArrowRight');
      await editor.press('Control+Space');
      await expect(page.getByRole('option').filter({hasText: label})).toBeVisible();
      // CodeMirror descarta las pulsaciones al abrir la lista durante 75 ms.
      await page.waitForTimeout(100);
      await editor.press('Enter');
      await expect(editor).toHaveText(expected);
      await expect(page.getByRole('listbox')).toHaveCount(0);
    }

    await editor.press('Tab');
    await expect(page.getByRole('button', {name: 'Siguiente control'})).toBeFocused();

    await page.evaluate(async () => {
      window.cEditor.destroy();
      const schema = {version: 0, entities: []};
      let workspace = {
        id: 'c-project', toolKey: 'lenguajes/c', profileId: 'c-browsercc', dataset: {id: 'c-main', version: 1},
        files: [{path: 'main.c', languageId: 'c', content: 'int main(void) { return 0; }'},
          {path: 'aux.c', languageId: 'c', content: 'int aux(void) { return 0; }'}],
        activeFile: 'main.c', revision: 0, environmentVersion: 'test',
      };
      window.cEditor = await window.AllDocEditor.mountPracticeEditor(document.querySelector('#editor'), {
        workspace, schema, helpId: '', onExecute() {},
        onChange(_id, path, content) {
          workspace = {...workspace, files: workspace.files.map(file => file.path === path ? {...file, content} : file),
            revision: workspace.revision + 1};
        },
      });
      window.selectCFile = async path => {
        workspace = {...workspace, activeFile: path};
        await window.cEditor.update(workspace, schema);
      };
      window.revealCError = () => window.cEditor.reveal({workspaceId: workspace.id, file: 'aux.c',
        revision: workspace.revision, line: 1, column: 5, endColumn: 8});
    });
    const select = path => page.evaluate(path => window.selectCFile(path), path);
    await editor.fill('int main(void) { return 7; }');
    await select('aux.c');
    await editor.fill('int aux(void) { return 8; }');
    await select('main.c');
    await expect(editor).toHaveText('int main(void) { return 7; }');
    await editor.press('ControlOrMeta+z');
    await expect(editor).toHaveText('int main(void) { return 0; }');
    await select('aux.c');
    await expect(editor).toHaveText('int aux(void) { return 8; }');
    await editor.press('ControlOrMeta+z');
    await expect(editor).toHaveText('int aux(void) { return 0; }');
    await select('aux.c');
    await expect.poll(() => page.evaluate(() => window.revealCError())).toBe(true);
    await expect.poll(() => page.evaluate(() => window.getSelection()?.toString())).toBe('aux');
  } finally {
    await browser?.close();
    await rm(directory, {recursive: true, force: true});
  }
});
