import assert from 'node:assert/strict';
import {test} from 'node:test';
import BrowserProgress from '../scripts/lib/browser-progress.mjs';

test('el diagnóstico compacto conserva el selector y la línea de una aserción de Playwright', t => {
  const log = t.mock.method(console, 'log', () => {});
  const reporter = new BrowserProgress({compact: true});
  reporter.onTestEnd({id: 'asm', title: 'ASM-01', expectedStatus: 'passed'}, {
    status: 'failed', duration: 7013,
    error: {
      message: 'Error: expect(locator).toBeVisible() failed\n\nLocator: getByRole(\'option\', { name: \'mov\' })\n'
        + 'Expected: visible\nReceived: hidden\n\nCall log:\n  - espera omitida del resumen',
      location: {file: '/repo/tests/cross-browser/practice-smoke.spec.ts', line: 117, column: 3},
    },
  });
  const messages = log.mock.calls.map(call => call.arguments[0]).join('\n');
  assert.match(messages, /Locator: getByRole\('option'/);
  assert.match(messages, /Received: hidden/);
  assert.match(messages, /practice-smoke\.spec\.ts:117:3/);
  assert.doesNotMatch(messages, /Call log|espera omitida/);
});
