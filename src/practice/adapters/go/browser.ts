import {createIsolatedRuntime} from '../../isolation/browser.ts';

export const createGoRuntime = () => createIsolatedRuntime({label: 'Go', framePath: '/go/frame.html',
  startupTimeoutMs: 40_000, runTimeoutMs: 15_000, retainFrameOnCancel: true});
