import {createIsolatedRuntime} from '../../isolation/browser.ts';

export const createRustRuntime = () => createIsolatedRuntime({label: 'Rust', startupTimeoutMs: 180_000});
export function createRustCompletion() {
  return {async complete({requestId, workspaceId, file, generation, revision, position}: import('../../contracts.ts').CompletionRequest) {
    return {requestId, workspaceId, file, generation, revision, from: position, to: position, items: []};
  }, async dispose() {}};
}
