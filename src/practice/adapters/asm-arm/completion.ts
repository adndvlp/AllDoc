import type {Completion, CompletionSource} from '@codemirror/autocomplete';

// Subconjunto de GNU as 2.43.1, UAL ARM1176 y Cortex-M0. El ensamblador
// comprueba la codificación concreta y los operandos después de completar.
const common = 'add adr adds ands asrs b beq bne bhs blo bl bx cmp eors ldr ldrb ldrh ldrsb ldrsh lsls lsrs mov movs mvns nop orrs pop push rsbs str strb strh sub subs tst';
const a32Only = 'and asr bic blx clz eor ldmia ldrd lsl lsr mvn orr ror sbc smlabb stmdb';
const lowRegisters = Array.from({length: 8}, (_, index) => 'r' + index);
const registers = [...lowRegisters, 'r8', 'r9', 'r10', 'r11', 'r12', 'sp', 'lr', 'pc'];
const directives = '.syntax .text .word .byte .hword .balign .equ .set .global .ascii .asciz';
const branch = /^(?:b|beq|bne|bhs|blo|bl|blx)$/;
const tokenEnd = /[a-z_.$][\w.$]*$/i;
const ignored = /\/\*[\s\S]*?(?:\*\/|(?![\s\S]))|(?:@|\/\/)[^\n]*|^[ \t]*#[^\n]*|"(?:\\[^\n]|[^"\\\n])*"?/gm;
const words = (names: readonly string[], type: string, detail?: string): Completion[] =>
  names.map(label => ({label, type, detail}));

function visibleCode(doc: string, pos: number) {
  let hidden = false;
  const code = doc.replace(ignored, (match, offset: number) => {
    const end = offset + match.length;
    const closed = match.endsWith('*/') || (match.length > 1 && match.startsWith('"') && match.endsWith('"'));
    if (pos > offset && (pos < end || (pos === end && !closed))) hidden = true;
    return match.replace(/[^\n]/g, ' ');
  });
  return hidden ? null : code;
}

function declareSymbols(code: string) {
  const labels = new Set<string>(), constants = new Set<string>();
  for (const line of code.split('\n')) {
    const label = /^\s*([a-z_.$][\w.$]*):/i.exec(line);
    if (label) labels.add(label[1]);
    const constant = /^\s*\.(?:equ|set)\s+([a-z_.$][\w.$]*)\s*,/i.exec(line);
    if (constant) constants.add(constant[1]);
  }
  return {labels: [...labels], constants: [...constants]};
}

function armRegisters(thumb: boolean, opcode: string, memory: boolean) {
  if (!thumb) return registers;
  if (opcode === 'push') return [...lowRegisters, 'lr'];
  if (opcode === 'pop') return [...lowRegisters, 'pc'];
  if (memory) return opcode === 'ldr' ? [...lowRegisters, 'sp', 'pc'] : [...lowRegisters, 'sp'];
  if (['mov', 'add', 'cmp', 'bx'].includes(opcode)) return registers;
  return lowRegisters;
}

export function armSuggestions(thumb: boolean): CompletionSource {
  const instructions = words((thumb ? common : common + ' ' + a32Only).split(' '), 'keyword');
  const assembler = words((directives + (thumb ? ' .thumb .thumb_func' : ' .arm')).split(' '), 'keyword', 'GNU as');
  return ({state, pos, explicit}) => {
    const code = visibleCode(state.doc.toString(), pos);
    if (code === null) return null;
    const line = state.doc.lineAt(pos);
    const before = code.slice(line.from, pos);
    const prefix = tokenEnd.exec(before)?.[0] ?? '';
    if ((!prefix && (!explicit || /\d$/.test(before))) || (prefix && /[\w.$]/.test(before.at(-prefix.length - 1) ?? ''))) return null;
    const from = pos - prefix.length;
    const suffix = /^[\w.$]*/.exec(code.slice(pos, line.to))![0];
    const lead = code.slice(line.from, from).replace(/^\s*(?:(?:[a-z_.$][\w.$]*|\d+):\s*)*/i, '');
    const opcode = /^([.a-z][\w.]*)\s+/i.exec(lead)?.[1].toLowerCase();

    let options: Completion[];
    if (!opcode) {
      if (lead.trim()) return null;
      options = prefix.startsWith('.') ? assembler : [...instructions, ...assembler];
    } else {
      const {labels, constants} = declareSymbols(code);
      const names = words(labels, 'variable', 'etiqueta');
      const values = words(constants, 'constant', 'constante');
      if (/#\s*$/.test(lead)) options = values;
      else if (branch.test(opcode)) options = opcode === 'blx' ? [...names, ...words(registers, 'variable', 'registro')] : names;
      else if (opcode.startsWith('.')) options = [...names, ...values];
      else {
        const memory = /\[[^\]]*$/.test(lead);
        const available = words(armRegisters(thumb, opcode, memory), 'variable', 'registro');
        options = [...available, ...names, ...values];
      }
    }
    if (!options.length || (!explicit && options.some(option => option.label === prefix))) return null;
    return {from, to: pos + suffix.length, options};
  };
}
