export function supportsRustPractice({userAgent, engineAvailable}: {userAgent: string; engineAvailable: boolean}): boolean {
  return engineAvailable && /(?:Chrome|Chromium|Firefox|AppleWebKit)\/\d/.test(userAgent);
}

export function canUseRustPractice(): boolean {
  return typeof navigator !== 'undefined' && supportsRustPractice({
    userAgent: navigator.userAgent,
    engineAvailable: typeof globalThis.WebAssembly?.compile === 'function'
      && typeof Worker === 'function'
      && typeof MessageChannel === 'function'
      && typeof globalThis.crypto?.subtle?.digest === 'function',
  });
}
