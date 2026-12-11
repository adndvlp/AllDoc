import {createIsolatedRuntime} from '../../isolation/browser.ts';

export const createCsharpRuntime = () => createIsolatedRuntime({label: 'C#', framePath: '/csharp/frame.html',
  startupTimeoutMs: 95_000, runTimeoutMs: 15_000, hardReset: true});

