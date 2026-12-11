import {createIsolatedRuntime} from '../../isolation/browser.ts';

export const createCppRuntime = () => createIsolatedRuntime({
  label: 'C++', framePath: '/cpp/frame.html', startupTimeoutMs: 65_000, runTimeoutMs: 22_000, retainFrameOnCancel: true,
});
