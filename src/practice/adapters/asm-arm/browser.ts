import {createIsolatedRuntime} from '../../isolation/browser.ts';
import {asmArmTargets, type AsmArmTarget} from './environment.ts';

export const createAsmArmRuntime = (target: AsmArmTarget) => createIsolatedRuntime({
  label: 'ASM ARM', startupTimeoutMs: 15_000, framePath: asmArmTargets[target].frame, retainFrameOnCancel: true,
});
