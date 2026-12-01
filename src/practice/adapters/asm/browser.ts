import type {CompletionAdapter} from '../../contracts.ts';
import {createIsolatedRuntime} from '../../isolation/browser.ts';

export const createAsmRuntime = () => createIsolatedRuntime({
  label: 'ASM', startupTimeoutMs: 15_000, framePath: '/asm/frame.html', retainFrameOnCancel: true,
});

export function createAsmCompletion(): CompletionAdapter {
  return {async complete({requestId, workspaceId, file, generation, revision, position}) {
    return {requestId, workspaceId, file, generation, revision, from: position, to: position, items: []};
  }, async dispose() {}};
}
