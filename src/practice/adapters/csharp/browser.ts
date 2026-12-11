import type {CompletionAdapter, RuntimeAdapter} from '../../contracts.ts';
import {createIsolatedRuntime, type IsolatedRuntime} from '../../isolation/browser.ts';

export const createCsharpRuntime = () => createIsolatedRuntime({label: 'C#', framePath: '/csharp/frame.html',
  startupTimeoutMs: 95_000, runTimeoutMs: 15_000, hardReset: true});

export function createCsharpCompletion(runtime: RuntimeAdapter): CompletionAdapter {
  return {complete: (runtime as IsolatedRuntime).complete, async dispose() {}};
}

