import {createIsolatedRuntime} from '../../isolation/browser.ts';

export const createCRuntime = () => createIsolatedRuntime({
  label: 'C', framePath: '/c/frame.html', startupTimeoutMs: 65_000, runTimeoutMs: 22_000, retainFrameOnCancel: true,
});

export function createCCompletion(): import('../../contracts.ts').CompletionAdapter {
  return {async complete({requestId, workspaceId, file, generation, revision, position}, signal) {
    signal.throwIfAborted();
    return {requestId, workspaceId, file, generation, revision, from: position, to: position, items: []};
  }, async dispose() {}};
}
