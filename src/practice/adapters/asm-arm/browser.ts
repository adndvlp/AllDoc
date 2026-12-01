import {createIsolatedRuntime} from '../../isolation/browser.ts';

export const createAsmArmRuntime = () => createIsolatedRuntime({
  label: 'ASM ARM', startupTimeoutMs: 15_000, framePath: '/asm-arm/frame.html', retainFrameOnCancel: true,
});
