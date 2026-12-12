import type {CompletionAdapter, RuntimeAdapter} from '../../contracts.ts';
import {createIsolatedRuntime, type IsolatedRuntime} from '../../isolation/browser.ts';

export const createGoRuntime = () => createIsolatedRuntime({label: 'Go', framePath: '/go/frame.html',
  startupTimeoutMs: 40_000, runTimeoutMs: 15_000, retainFrameOnCancel: true});

export function createGoCompletion(runtime: RuntimeAdapter): CompletionAdapter {
  return {complete: (runtime as IsolatedRuntime).complete, async dispose() {}};
}
