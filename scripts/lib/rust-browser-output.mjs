export const outputLimit = 1024 ** 2;

export function captureRustOutput(limit = outputLimit) {
  const channels = new Map();
  let remaining = limit;
  let truncated = false;
  const decodePrefix = bytes => new TextDecoder('utf-8', {ignoreBOM: true}).decode(bytes, {stream: true});
  return {
    append(channel, bytes) {
      const size = Math.min(remaining, bytes.byteLength);
      if (size < bytes.byteLength) truncated = true;
      if (size === 0) return;
      if (!channels.has(channel)) channels.set(channel, {bytes: new Uint8Array(limit), length: 0});
      const target = channels.get(channel);
      target.bytes.set(bytes.subarray(0, size), target.length);
      target.length += size;
      remaining -= size;
    },
    text(channel) {
      const target = channels.get(channel);
      if (!target) return '';
      const decoded = decodePrefix(target.bytes.subarray(0, target.length));
      const encoded = new TextEncoder().encode(decoded);
      if (encoded.length !== target.length) truncated = true;
      return encoded.length > target.length ? decodePrefix(encoded.subarray(0, target.length)) : decoded;
    },
    get truncated() { return truncated; },
  };
}

// Solo se modifica la ruta run del Worker upstream fijado. Los anclajes
// exactos hacen fallar la prueba si cambia la versión o su forma de captura.
export function boundWeblingsWorker(source) {
  const changes = [
    ['import { Fd, File', 'import { captureRustOutput } from "../output.mjs";\nimport { Fd, File'],
    ['  let log = "";\n  const dec0 = new TextDecoder();', '  const output = captureRustOutput();'],
    ['log += dec0.decode(data, { stream: true });', 'output.append("compiler", data);'],
    ['if (!log.trim()) log += m;', 'if (!output.text("compiler").trim()) output.append("compiler", new TextEncoder().encode(m));'],
    ['  const totalMs = performance.now() - t0;', '  let log = output.text("compiler");\n  const totalMs = performance.now() - t0;'],
    ['compileFailed: true, diagnostics, stdout:', 'compileFailed: true, diagnostics, truncated: output.truncated, stdout:'],
    ['  let progOut = "";\n  let progErr = "";\n  const dec1 = new TextDecoder();\n  const dec2 = new TextDecoder();\n', ''],
    ['progOut += dec1.decode(data, { stream: true });', 'output.append("stdout", data);'],
    ['progErr += dec2.decode(data, { stream: true });', 'output.append("stderr", data);'],
    ['stdout: progOut.trimEnd(),', 'stdout: output.text("stdout"),'],
    ['stderr: progErr.replaceAll("/work/prog.rs", "program").trim(),', 'stderr: output.text("stderr").replaceAll("/work/prog.rs", "program"),\n      truncated: output.truncated,'],
  ];
  for (const [before, after] of changes) {
    const at = source.indexOf(before);
    if (at < 0 || source.indexOf(before, at + before.length) >= 0) {
      throw new Error('Cambió el Worker de Weblings: ' + before.split('\n')[0]);
    }
    source = source.replace(before, after);
  }
  return source;
}

export function webLingsEngine(source) {
  const bounded = boundWeblingsWorker(source);
  const end = bounded.indexOf('// ---- check:');
  const from = bounded.indexOf('const ANSI_RE');
  const to = bounded.indexOf('async function checkJob');
  if (end < 0 || from < end || to < from) throw new Error('Cambió la estructura del Worker de Weblings');
  return bounded.slice(0, end) + bounded.slice(from, to) + '\nexport {initEngine, runJob};\n';
}
