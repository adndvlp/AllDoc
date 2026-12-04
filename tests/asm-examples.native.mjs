import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {setTimeout as delay} from 'node:timers/promises';
import {parseAsmSource} from '../scripts/lib/asm-notes.mjs';

const source = await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8');
const examples = new Map(parseAsmSource(source).groups
  .flatMap(group => group.children.flatMap(note => note.body.examples))
  .map(example => [example.id, example]));
const supportedHost = process.platform === 'linux' && process.arch === 'x64';
const windowsHost = process.platform === 'win32' && process.arch === 'x64';

function run(command, args, cwd, input, timeout = 10_000) {
  const result = spawnSync(command, args, {cwd, input, encoding: 'utf8', timeout,
    env: {...process.env, LC_ALL: 'C'}});
  if (result.error) throw result.error;
  assert.equal(result.signal, null, command);
  return result;
}

function checked(command, args, cwd, timeout) {
  const result = run(command, args, cwd, undefined, timeout);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout;
}

function debug(cwd, commands) {
  return checked('gdb', ['-q', '-nx', '-batch', '-ex', 'set disable-randomization off',
    ...commands.flatMap(command => ['-ex', command]), './main'], cwd);
}

function inspect(cwd, expressions) {
  return debug(cwd, ['break observar', 'run', ...expressions]);
}

function printedRegisters(output) {
  return [...output.matchAll(/^\$\d+ = (0x[0-9a-f]+)[ \t]*\r?$/gim)].map(([, value]) => BigInt(value));
}

function assertElf32Execution(t, cwd, expectedStdout) {
  const header = checked('readelf', ['-h', './main'], cwd);
  assert.match(header, /^\s*Class:\s*ELF32$/m);
  assert.match(header, /^\s*Machine:\s*Intel 80386$/m);
  const result = spawnSync('./main', [], {cwd, encoding: 'utf8', timeout: 10_000,
    env: {...process.env, LC_ALL: 'C'}});
  const formatError = result.error?.code === 'ENOEXEC' || result.error?.errno === -8
    || (result.status === 126 && /exec format error/i.test(result.stderr));
  if (formatError) {
    t.skip('El kernel rechazó el ELF32 válido al iniciar. Se requiere Linux con soporte IA-32.');
    return;
  }
  if (result.error) throw result.error;
  const {stdout, stderr, status, signal} = result;
  assert.deepEqual({stdout, stderr, status, signal}, {stdout: expectedStdout, stderr: '', status: 0, signal: null});
}

test('NASM, GNU ld, GCC y GDB verifican los ejemplos de ASM en Linux x86-64',
  {skip: supportedHost ? false : 'Requiere Linux x86-64 con NASM, GNU Binutils, GDB y GCC con multilib'}, async t => {
    t.diagnostic(checked('nasm', ['-v']).trim());
    t.diagnostic(checked('ld', ['--version']).split('\n')[0]);
    t.diagnostic(checked('gdb', ['--version']).split('\n')[0]);
    t.diagnostic(checked('gcc', ['--version']).split('\n')[0]);
    t.diagnostic(checked('uname', ['-srm']).trim());
    const root = await mkdtemp(join(tmpdir(), 'alldoc-asm-'));
    t.after(() => rm(root, {recursive: true, force: true}));

    async function prepare(exampleId, variant) {
      const example = examples.get('asm/' + exampleId);
      assert.ok(example, exampleId);
      const cwd = join(root, variant?.key ?? example.id.split('/').at(-1));
      const code = variant ? example.code.replace('dd -7, 0, 12, -3, 12, 5', 'dd ' + variant.values) : example.code;
      await mkdir(cwd);
      await writeFile(join(cwd, example.filename), code + '\n');
      if (example.cSource) await writeFile(join(cwd, example.cSource.filename), example.cSource.code + '\n');
      return {cwd, filename: example.filename, profile: example.profile, cFilename: example.cSource?.filename};
    }

    async function assemble(exampleId, variant) {
      const {cwd, filename, profile, cFilename} = await prepare(exampleId, variant);
      const elf32 = profile === 'nasm-linux-i386';
      const object = filename.replace(/\.asm$/, '.o');
      checked('nasm', ['-f', elf32 ? 'elf32' : 'elf64', '-g', '-F', 'dwarf', filename, '-o', object], cwd);
      return {cwd, elf32, object, cFilename};
    }

    async function linkExample(exampleId, variant) {
      const {cwd, elf32, object} = await assemble(exampleId, variant);
      checked('ld', ['-m', elf32 ? 'elf_i386' : 'elf_x86_64', '-o', 'main', object], cwd);
      return cwd;
    }

    async function linkWithGcc(exampleId) {
      const {cwd, elf32, object, cFilename} = await assemble(exampleId);
      checked('gcc', [...(elf32 ? ['-m32'] : []), '-Wall', '-Wextra', '-Werror', '-O2',
        ...(cFilename ? [cFilename] : []), object, '-o', 'main'], cwd);
      return cwd;
    }

    await t.test('el primer programa imprime Hola, ASM y termina con estado 0', async () => {
      const {cwd, filename} = await prepare('herramientas/primer-programa/hola-asm-elf64');
      checked('nasm', ['-f', 'elf64', filename, '-o', 'main.o'], cwd);
      checked('ld', ['-m', 'elf_x86_64', '-o', 'main', 'main.o'], cwd);
      const {stdout, stderr, status} = run('./main', [], cwd);
      assert.deepEqual({stdout, stderr, status}, {stdout: 'Hola, ASM\n', stderr: '', status: 0});
    });

    const ioCases = [
      {id: 'definicion/escribir-en-stderr', title: 'stderr recibe el aviso sin escribir en stdout', stderr: 'Aviso\n'},
      {id: 'syscall/hola-elf64', title: 'ELF64 imprime con la ABI x86-64', stdout: 'Hola, ASM\n'},
      {id: 'write/limitar-longitud', title: 'write transfiere exactamente cuatro bytes', stdout: 'ABCD'},
      {id: 'exit/estado-de-42', title: 'exit comunica el estado 42', status: 42},
      {id: 'errores/escribir-todo', title: 'el bucle de escritura transmite el bloque completo', stdout: 'AllDoc\n'},
      {id: 'entero-texto/formatear-entero-con-signo', title: 'formato decimal para el mínimo de 64 bits, cero y 42',
        stdout: '-9223372036854775808\n0\n42\n'},
      {id: 'consola/mostrar-color-y-restaurar', title: 'la consola emite los bytes ESC, los atributos SGR y el salto',
        stdout: '\x1b[32mOK\x1b[0m\n'},
    ];
    for (const {id, title, stdout = '', stderr = '', status = 0} of ioCases) {
      await t.test(title, async () => {
        const cwd = await linkExample('entrada-salida/' + id);
        const result = run('./main', [], cwd);
        assert.deepEqual({stdout: result.stdout, stderr: result.stderr, status: result.status}, {stdout, stderr, status});
      });
    }

    await t.test('read distingue lectura corta, bytes cero y EOF', async () => {
      const cwd = await linkExample('entrada-salida/read/leer-datos-y-eof');
      for (const [input, expected] of [['ABC', 'ABC'], ['A\0Z', 'A\0Z'], ['', 'EOF\n']]) {
        const {stdout, stderr, status} = run('./main', [], cwd, input);
        assert.deepEqual({stdout, stderr, status}, {stdout: expected, stderr: '', status: 0});
      }
    });

    await t.test('write crudo devuelve -EBADF y el proceso termina con estado 1', async () => {
      const cwd = await linkExample('entrada-salida/errores/descriptor-invalido');
      const output = inspect(cwd, ['p/x $rax']);
      assert.deepEqual(printedRegisters(output), [0xfffffffffffffff7n], output);
      const {stdout, stderr, status} = run('./main', [], cwd);
      assert.deepEqual({stdout, stderr, status}, {stdout: '', stderr: '', status: 1});
    });

    await t.test('openat y read distinguen un archivo ausente, uno vacío y uno con datos', async () => {
      const cwd = await linkExample('entrada-salida/archivos/abrir-leer-cerrar');
      assert.equal(run('./main', [], cwd).status, 1);
      for (const content of ['', 'archivo\n']) {
        await writeFile(join(cwd, 'entrada.txt'), content);
        const {stdout, stderr, status} = run('./main', [], cwd);
        assert.deepEqual({stdout, stderr, status}, {stdout: content, stderr: '', status: 0});
      }
    });

    await t.test('el saludo ELF32 usa IA-32 y devuelve los mismos bytes', async tai32 => {
      const cwd = await linkExample('entrada-salida/int-80/hola-elf32');
      assertElf32Execution(tai32, cwd, 'Hola, ASM\n');
    });

    await t.test('la función devuelve su resultado al llamante por EAX', async () => {
      const cwd = await linkExample('abi/definicion/pasar-y-devolver-entero');
      assert.equal(run('./main', [], cwd).status, 42);
    });

    for (const [id, stdout] of [
      ['sysv-amd64/sumar-dos-desde-c', '19\n'],
      ['registros-abi/preservar-callee-saved', 'registros=0\n'],
      ['c-desde-asm/llamar-funcion-c', ''],
    ]) {
      await t.test('interoperabilidad C y NASM: ' + id, async () => {
        const cwd = await linkWithGcc('abi/' + id);
        assert.equal(checked('./main', [], cwd), stdout);
      });
    }

    await t.test('sum_i32 admite vacío y extremos y conserva la ABI al volver a C', async () => {
      const cwd = await linkWithGcc('abi/asm-desde-c/sumar-vector-desde-c');
      assert.equal(checked('./main', [], cwd), 'base=19 vacio=0 extremos=2147483646 ancho=2147483648\n');
      const preserved = ['rbx', 'rbp', 'r12', 'r13', 'r14', 'r15'];
      const output = debug(cwd, [
        'break *sum_i32', 'run', 'p/x ((unsigned long long)$rsp & 15)',
        'set $entrada_rsp = (unsigned long long)$rsp',
        ...preserved.map(name => `set $entrada_${name} = $${name}`),
        'set $retorno_suma = *(void **)$rsp', 'tbreak *$retorno_suma',
        'continue', 'p/x ((unsigned long long)$rsp - $entrada_rsp)',
        ...preserved.map(name => `p/x (int)($${name} == $entrada_${name})`),
      ]);
      assert.deepEqual(printedRegisters(output), [8n, 8n, 1n, 1n, 1n, 1n, 1n, 1n], output);
    });

    await t.test('printf recibe AL y RSP correctos con y sin un double', async () => {
      const cwd = await linkWithGcc('abi/variadicas/printf-entero-y-double');
      assert.equal(checked('./main', [], cwd), 'solo=7\nmixto=7 1.25\n');
      const output = debug(cwd, [
        'break *llamada_entera', 'break *llamada_mixta', 'run',
        'p/x $al', 'p/x ((unsigned long long)$rsp & 15)', 'continue',
        'p/x $al', 'p/x ((unsigned long long)$rsp & 15)',
      ]);
      assert.deepEqual(printedRegisters(output), [0n, 0n, 1n, 0n], output);
    });

    await t.test('GCC emite la llamada Intel y enlaza el objeto NASM', async () => {
      const cwd = await linkWithGcc('abi/gcc-s/inspeccionar-llamada');
      checked('gcc', ['-S', '-O0', '-masm=intel', 'main.c', '-o', 'main.s'], cwd);
      const assembly = await readFile(join(cwd, 'main.s'), 'utf8');
      assert.match(assembly, /^\s*\.intel_syntax\s+noprefix/m);
      assert.match(assembly, /^\s+call\s+resta_asm(?:@PLT)?\s*$/m);
      assert.equal(checked('./main', [], cwd), '');
    });

    await t.test('cdecl recibe dos argumentos de pila y devuelve resultados con signo en ELF32', async tcdecl => {
      const cwd = await linkWithGcc('abi/sysv-i386/restar-cdecl');
      assertElf32Execution(tcdecl, cwd, '7 -7\n');
    });

    await t.test('el dword del apunte se emite en orden little-endian', async () => {
      const {cwd, filename} = await prepare('fundamentos/little-endian/orden-dword');
      checked('nasm', ['-f', 'bin', filename, '-o', 'main.bin'], cwd);
      assert.deepEqual(await readFile(join(cwd, 'main.bin')), Buffer.from('78563412', 'hex'));
    });

    await t.test('el diagnóstico real identifica el símbolo y la línea', async () => {
      const {cwd, filename} = await prepare('herramientas/diagnosticos/simbolo-no-definido');
      const result = run('nasm', ['-f', 'elf64', filename, '-o', 'main.o'], cwd);
      assert.ok(result.status > 0);
      assert.match(result.stderr, /main\.asm:3:.*symbol .*dato.*not defined/i);
    });

    const registerCases = [
      {id: 'registros/subregistros/escribir-subregistros', title: 'AX, AH y AL conservan los bits ajenos y EAX limpia la mitad alta',
        expressions: ['p/x $rbx', 'p/x $rcx', 'p/x $rax'],
        expected: [0x112233445566bbccn, 0x11223344556699aan, 0x2an]},
      {id: 'transferencia/movzx/byte-sin-signo', title: 'MOVZX amplía el byte 0x80 con ceros',
        expressions: ['p/x $rax'], expected: [0x80n]},
      {id: 'transferencia/movsx-movsxd/byte-y-dword-con-signo', title: 'MOVSX y MOVSXD extienden hasta el ancho del destino',
        expressions: ['p/x $rax', 'p/x $rbx', 'p/x $rcx'],
        expected: [0xffffffffffffff80n, 0xffffffff80000000n, 0x00000000ffffff80n]},
      {id: 'transferencia/lea/direccion-y-lectura', title: 'LEA calcula la dirección y MOV carga el segundo dword little-endian',
        expressions: ['p/x ($rax - $rbx)', 'p/x $ecx', 'x/8bx $rbx'], expected: [0x4n, 0x2an],
        bytes: /0x07\s+0x00\s+0x00\s+0x00\s+0x2a\s+0x00\s+0x00\s+0x00/i},
      {id: 'transferencia/mov/copia-con-registro', title: 'la copia mediante ECX conserva el valor y los cuatro bytes',
        expressions: ['p/x $ecx', 'x/4bx $rax'], expected: [0x12345678n],
        bytes: /0x78\s+0x56\s+0x34\s+0x12/i},
      {id: 'aritmetica/add/sumar-en-ocho-bits', title: 'ADD distingue CF y OF en ambos extremos de un byte',
        expressions: ['p/x $rbx', 'p/x ($r8 & 0x801)', 'p/x $rcx', 'p/x ($r9 & 0x801)'],
        expected: [0x80n, 0x800n, 0n, 1n]},
      {id: 'aritmetica/adc/sumar-acarreo-anterior', title: 'ADC suma el acarreo anterior y calcula uno nuevo',
        expressions: ['p/x $rax', 'p/x $rbx', 'p/x ($eflags & 1)'], expected: [0n, 11n, 0n]},
      {id: 'aritmetica/sbb/resta-de-dos-dwords', title: 'SBB propaga el préstamo a la parte alta',
        expressions: ['p/x $rdx', 'p/x $rax', 'p/x ($eflags & 1)'], expected: [1n, 0xffffffffn, 0n]},
      {id: 'aritmetica/inc-dec/cruzar-limite-del-byte', title: 'INC y DEC conservan CF y señalan desbordamiento con OF',
        expressions: ['p/x $rbx', 'p/x ($r8 & 0x801)', 'p/x $rax', 'p/x ($r9 & 0x801)'],
        expected: [0x80n, 0x801n, 0x7fn, 0x801n]},
      {id: 'aritmetica/neg/negar-minimo-y-cero', title: 'NEG distingue el mínimo con signo del cero',
        expressions: ['p/x $rbx', 'p/x ($r8 & 0x801)', 'p/x $rax', 'p/x ($eflags & 0x801)'],
        expected: [0x80n, 0x801n, 0n, 0n]},
      {id: 'aritmetica/mul/producto-sin-signo-en-dos-partes', title: 'MUL devuelve las dos mitades del producto sin signo',
        expressions: ['p/x $rdx', 'p/x $rax', 'p/x ($eflags & 0x801)'], expected: [1n, 0xfffffffen, 0x801n]},
      {id: 'aritmetica/imul/producto-truncado-a-dword', title: 'IMUL marca el producto con signo truncado',
        expressions: ['p/x $rax', 'p/x ($eflags & 0x801)'], expected: [0x80000000n, 0x801n]},
      {id: 'aritmetica/div/dividir-diecisiete', title: 'DIV devuelve cociente y resto sin signo',
        expressions: ['p/x $rax', 'p/x $rdx'], expected: [3n, 2n]},
      {id: 'aritmetica/idiv/dividir-menos-diecisiete', title: 'CDQ e IDIV dan cociente -3 y resto -2',
        expressions: ['p/x $rax', 'p/x $rdx'], expected: [0xfffffffdn, 0xfffffffen]},
      {id: 'aritmetica/extension-acumulador/ampliar-al-a-rax', title: 'CBW, CWDE y CDQE extienden -128 en el acumulador',
        expressions: ['p/x $rbx', 'p/x $rcx', 'p/x $rax'],
        expected: [0xff80n, 0xffffff80n, 0xffffffffffffff80n]},
      {id: 'aritmetica/extension-dividendo/replicar-signo-del-dividendo', title: 'CWD, CDQ y CQO replican el signo del ancho elegido',
        expressions: ['p/x $rbx', 'p/x $rcx', 'p/x $rdx'], expected: [0xffffn, 0n, 0xffffffffffffffffn]},
      {id: 'aritmetica/multiprecision/suma-de-128-bits', title: 'ADD y ADC propagan el acarreo de 64 a 128 bits',
        expressions: ['p/x $rdx', 'p/x $rax', 'p/x ($eflags & 1)'], expected: [4n, 0n, 0n]},
      {id: 'bits/shl-sal/desplazar-81-a-la-izquierda', title: 'SHL y SAL dejan el mismo byte y flags definidos',
        expressions: ['p/x $rax', 'p/x $rbx', 'p/x ($eflags & 0x801)'], expected: [2n, 2n, 0x801n]},
      {id: 'bits/shr/desplazar-81-a-la-derecha', title: 'SHR rellena con ceros y devuelve el bit expulsado',
        expressions: ['p/x $rax', 'p/x ($eflags & 0x801)'], expected: [0x40n, 0x801n]},
      {id: 'bits/sar/desplazar-negativo', title: 'SAR conserva el signo y redondea -5 hacia -3',
        expressions: ['p/x $rax', 'p/x ($eflags & 0x801)'], expected: [0xfdn, 1n]},
      {id: 'bits/rol-ror/girar-en-ocho-bits', title: 'ROL y ROR giran el byte y publican CF',
        expressions: ['p/x $rbx', 'p/x ($r8 & 1)', 'p/x $rax', 'p/x ($eflags & 1)'], expected: [3n, 1n, 0x81n, 1n]},
      {id: 'bits/rcl-rcr/girar-con-acarreo', title: 'RCL y RCR incluyen CF como noveno bit',
        expressions: ['p/x $rbx', 'p/x ($r8 & 1)', 'p/x $rax', 'p/x ($eflags & 1)'], expected: [0n, 1n, 0x80n, 0n]},
      {id: 'bits/mascaras/limpiar-activar-alternar', title: 'las máscaras limpian, activan y alternan bits',
        expressions: ['p/x $rbx', 'p/x $rcx', 'p/x $rax'], expected: [2n, 3n, 1n]},
      {id: 'bits/bt/leer-bit-anterior', title: 'BT, BTS, BTR y BTC dejan en CF el bit anterior',
        expressions: ['p/x ($r8 & 1)', 'p/x ($r9 & 1)', 'p/x ($r10 & 1)', 'p/x ($r11 & 1)', 'p/x $rax'],
        expected: [1n, 0n, 1n, 1n, 1n]},
      {id: 'bits/bsf-bsr/buscar-primero-ultimo-y-cero', title: 'BSF y BSR encuentran los extremos y ZF marca una fuente cero',
        expressions: ['p/x $rbx', 'p/x $rcx', 'p/x ($eflags & 0x40)'], expected: [3n, 5n, 0x40n]},
      {id: 'control/cmp/igualdad-sin-escribir', title: 'CMP conserva el operando y marca igualdad',
        expressions: ['p/x $rax', 'p/x ($eflags & 0x41)'], expected: [42n, 0x40n]},
      {id: 'control/test/probar-mascara-cero', title: 'TEST observa el bit apagado y conserva el registro',
        expressions: ['p/x $rax', 'p/x ($eflags & 0x40)'], expected: [0x84n, 0x40n]},
      {id: 'control/jcc-igualdad/comparar-igual-y-distinto', title: 'JE y JNE eligen las ramas con igualdad y desigualdad',
        expressions: ['p/x $rbx', 'p/x $rcx'], expected: [1n, 1n]},
      {id: 'control/jcc-signo/mismos-bits-dos-ordenes', title: 'JL y JA interpretan los mismos flags con órdenes distintos',
        expressions: ['p/x $rbx', 'p/x $rcx', 'p/x ($eflags & 0x8c1)'], expected: [1n, 1n, 0x800n]},
      {id: 'control/jcc-sin-signo/cero-contra-maximo', title: 'JB compara cero con el extremo sin signo',
        expressions: ['p/x $rbx', 'p/x ($eflags & 1)'], expected: [1n, 1n]},
      {id: 'control/jcc-flags/detectar-of-con-jo', title: 'JO toma la rama de desbordamiento con signo',
        expressions: ['p/x $rax', 'p/x $rbx'], expected: [0x80n, 1n]},
      {id: 'control/setcc/convertir-menor-en-uno', title: 'SETL escribe un byte y MOVZX lo convierte en booleano',
        expressions: ['p/x $rbx', 'p/x $rdx'], expected: [0x11223301n, 1n]},
      {id: 'control/cmovcc/seleccionar-maximo-con-signo', title: 'CMOVL selecciona el mayor entero con signo',
        expressions: ['p/x $rax'], expected: [4n]},
      {id: 'control/loop/contar-sin-rebasar-cero', title: 'LOOP está acotado y JECXZ comprueba solo la mitad baja',
        expressions: ['p/x $rax', 'p/x $rdx', 'p/x $rcx'], expected: [6n, 1n, 0x100000000n]},
      {id: 'control/if-else/rama-si', title: 'if ejecuta el bloque afirmativo si se supera el límite',
        expressions: ['p/x $rbx'], expected: [1n]},
      {id: 'control/if-else/rama-sino', title: 'else se ejecuta al quedarse en el límite',
        expressions: ['p/x $rbx'], expected: [0n]},
      {id: 'control/while/limite-cero', title: 'while hace cero iteraciones y do-while hace una con límite cero',
        expressions: ['p/x $rax', 'p/x $rbx'], expected: [0n, 1n]},
      {id: 'control/while/limite-tres', title: 'los dos bucles terminan después de tres iteraciones',
        expressions: ['p/x $rax', 'p/x $rbx'], expected: [3n, 3n]},
      {id: 'control/for/sumar-indices', title: 'for recorre cuatro índices y acumula 6',
        expressions: ['p/x $rax', 'p/x $rcx'], expected: [6n, 4n]},
      {id: 'control/switch/caso-en-rango', title: 'la tabla de saltos selecciona el caso dentro del límite',
        expressions: ['p/x $rax'], expected: [20n]},
      {id: 'control/switch/indice-negativo', title: 'la tabla envía el índice negativo al caso por defecto',
        expressions: ['p/x $rax'], expected: [99n]},
      {id: 'pila/definicion/recuperar-orden-lifo', title: 'la pila recupera sus valores en orden inverso y vuelve a la cima original',
        expressions: ['p/x $rbx', 'p/x $rax', 'p/x ($rsp - $r12)'], expected: [11n, 7n, 0n]},
      {id: 'pila/push/medir-y-leer-cima', title: 'PUSH reserva ocho bytes y escribe el qword 42',
        expressions: ['p/x ((unsigned long long)$r12 - (unsigned long long)$rsp)', 'x/gx $rsp'], expected: [8n],
        bytes: /0x[0-9a-f]+:\s+0x0*2a\b/i},
      {id: 'pila/pop/retirar-qword', title: 'POP devuelve el valor y restaura la cima',
        expressions: ['p/x $rax', 'p/x ($rsp - $r12)'], expected: [7n, 0n]},
      {id: 'pila/call/llamadas-anidadas', title: 'las llamadas anidadas mantienen la alineación y devuelven RSP',
        expressions: ['p/x $rax', 'p/x ($rsp - $r12)', 'p/x $r11'], expected: [42n, 0n, 8n]},
      {id: 'pila/ret/volver-al-sitio-de-llamada', title: 'RET vuelve a la dirección guardada en la pila',
        expressions: ['p/x $rax', 'p/x ((unsigned long long)$rsp - (unsigned long long)$r12)',
          'p/x ((unsigned long long)$r10 - (unsigned long long)$rip)'], expected: [42n, 0n, 0n]},
      {id: 'pila/stack-frame/sumar-dwords-locales', title: 'el marco explícito aloja los dwords y restaura RSP y RBP',
        expressions: ['p/x $rax', 'p/x ($rsp - $r12)', 'p/x ($rbp - $r13)'], expected: [42n, 0n, 0n]},
      {id: 'pila/enter-leave/marco-con-enter', title: 'ENTER y LEAVE guardan y restauran el marco',
        expressions: ['p/x $rax', 'p/x ($rsp - $r12)', 'p/x ($rbp - $r13)'], expected: [42n, 0n, 0n]},
      {id: 'pila/guardar-registros/conservar-rbx', title: 'la subrutina conserva RBX y la cima de la pila',
        expressions: ['p/x $rax', 'p/x $rbx', 'p/x ($rsp - $r12)'], expected: [42n, 7n, 0n]},
      {id: 'pila/recursion/factorial-acotado', title: 'factorial cubre el caso base y conserva RBX y RSP tras recurrir',
        expressions: ['p/x $r13', 'p/x $rax', 'p/x $rbx', 'p/x ($rsp - $r12)'], expected: [1n, 120n, 77n, 0n]},
      {id: 'estructuras/definicion/leer-dos-campos', title: 'lee dos campos desde la misma base',
        expressions: ['p/x $eax', 'p/x $edx'],
        expected: [7n, 42n]},
      {id: 'estructuras/punteros/pasar-direccion', title: 'mide cuatro bytes entre punteros a dwords',
        expressions: ['p/x ($rdi - $rsi)', 'p/x $eax'],
        expected: [4n, 42n]},
      {id: 'estructuras/arreglos/indice-escalado', title: 'lee un índice escalado y la cantidad de elementos',
        expressions: ['p/x $eax', 'p/x $edx'],
        expected: [12n, 6n]},
      {id: 'estructuras/recorrido/vector-base', title: 'reduce el vector base con signo',
        expressions: ['p/x $rax', 'p/x $r8d', 'p/x $r9d', 'p/x $ebx'],
        expected: [19n, 0xfffffff9n, 12n, 1n]},
      {id: 'estructuras/recorrido/vector-vacio', title: 'el vector vacío evita leer su puntero nulo',
        expressions: ['p/x $rax', 'p/x $rbx', 'p/x $rsi'],
        expected: [0n, 0n, 0n]},
      {id: 'estructuras/recorrido/vector-extremos', title: 'conserva los extremos del dword con signo',
        expressions: ['p/x $rax', 'p/x $r8d', 'p/x $r9d', 'p/x $ebx'],
        expected: [2147483646n, 0x80000000n, 0x7fffffffn, 1n]},
      {id: 'estructuras/recorrido/suma-de-64-bits', title: 'suma por encima del máximo de 32 bits',
        expressions: ['p/x $rax', 'p/x $r8d', 'p/x $r9d', 'p/x $ebx'],
        expected: [2147483648n, 1n, 0x7fffffffn, 1n]},
      {id: 'estructuras/matrices/fila-uno-columna-dos', title: 'lee la celda 6 a 20 bytes de la base',
        expressions: ['p/x $rax', 'p/x $edx'],
        expected: [20n, 6n]},
      {id: 'estructuras/struc/instanciar-registro', title: 'STRUC e ISTRUC producen offsets, tamaño y valores',
        expressions: ['p/x $r8d', 'p/x $r9d', 'p/x $r10d', 'p/x $eax', 'p/x $edx'],
        expected: [0n, 4n, 5n, 42n, 7n]},
      {id: 'estructuras/padding/dos-registros-con-relleno', title: 'el padding cuenta en el paso entre registros',
        expressions: ['p/x $r8d', 'p/x $r9d', 'p/x ($rdi - $rsi)', 'p/x $eax', 'p/x $edx', 'x/8bx $rdi'],
        expected: [0n, 4n, 8n, 8n, 0x63n],
        bytes: /0x08\s+0x00\s+0x00\s+0x00\s+0x63\s+0x00\s+0x00\s+0x00\b/i},
      {id: 'estructuras/busqueda-ordenacion/buscar-primera-coincidencia', title: 'busca la primera coincidencia y detecta ausencia',
        expressions: ['p/x $r8d', 'p/x $eax'],
        expected: [2n, 0xffffffffn]},
      {id: 'estructuras/busqueda-ordenacion/ordenar-vector', title: 'inserción ordena el vector y conserva duplicados',
        expressions: ['p/x *(unsigned int *)($rsi + 0)', 'p/x *(unsigned int *)($rsi + 4)', 'p/x *(unsigned int *)($rsi + 8)', 'p/x *(unsigned int *)($rsi + 12)', 'p/x *(unsigned int *)($rsi + 16)', 'p/x *(unsigned int *)($rsi + 20)'],
        expected: [0xfffffff9n, 0xfffffffdn, 0n, 5n, 12n, 12n]},
      {id: 'estructuras/limites/validar-antes-de-leer', title: 'rechaza uno después del último índice y los negativos',
        expressions: ['p/x $r8d', 'p/x $r9d', 'p/x $r10d', 'p/x $edx'],
        expected: [5n, 1n, 0n, 0n]},
      {id: 'cadenas/definicion/inspeccionar-cadena', title: 'AllDoc ocupa seis bytes más el terminador',
        expressions: ['p/x $edx', 'x/7bx $rsi'],
        expected: [7n],
        bytes: /0x41\s+0x6c\s+0x6c\s+0x44\s+0x6f\s+0x63\s+0x00\b/i},
      {id: 'cadenas/longitud/contar-bytes-ascii', title: 'el bucle cuenta seis bytes ASCII',
        expressions: ['p/x $eax'],
        expected: [6n]},
      {id: 'cadenas/longitud/contar-bytes-utf8', title: 'el bucle cuenta los dos bytes de é en UTF-8',
        expressions: ['p/x $eax', 'x/3bx $rsi'],
        expected: [2n],
        bytes: /0xc3\s+0xa9\s+0x00\b/i},
      {id: 'cadenas/df/retroceder-y-restaurar', title: 'STD y CLD cambian DF y LODS retrocede',
        expressions: ['p/x $al', 'p/x ($rsi - $r9)', 'p/x ($r8 & 0x400)', 'p/x ($eflags & 0x400)'],
        expected: [0x42n, 0n, 0x400n, 0n]},
      {id: 'cadenas/movs/copiar-tres-bytes', title: 'MOVS copia los bytes y avanza los dos punteros',
        expressions: ['p/x ($rsi - $r8)', 'p/x ($rdi - $r9)', 'p/x $rcx', 'x/3bx $r9'],
        expected: [3n, 3n, 0n],
        bytes: /0x41\s+0x53\s+0x4d\b/i},
      {id: 'cadenas/lods/cargar-dos-bytes', title: 'LODS lee dos bytes sucesivos',
        expressions: ['p/x $bl', 'p/x $al', 'p/x ($rsi - $r8)'],
        expected: [0x41n, 0x42n, 2n]},
      {id: 'cadenas/stos/rellenar-tres-bytes', title: 'STOS escribe los tres bytes y agota la cuenta',
        expressions: ['p/x ($rdi - $r8)', 'p/x $rcx', 'x/3bx $r8'],
        expected: [3n, 0n],
        bytes: /0x5a\s+0x5a\s+0x5a\b/i},
      {id: 'cadenas/cmps/diferencia-en-segundo-byte', title: 'REPE CMPSB se detiene en el primer byte distinto',
        expressions: ['p/x $al', 'p/x $rcx', 'p/x ($rsi - $r8 - 1)', 'p/x ($rdi - $r9 - 1)'],
        expected: [0n, 1n, 1n, 1n]},
      {id: 'cadenas/scas/buscar-un-byte', title: 'REPNE SCASB se detiene en el byte buscado',
        expressions: ['p/x $dl', 'p/x $rcx', 'p/x ($rdi - $r8 - 1)'],
        expected: [1n, 2n, 1n]},
      {id: 'cadenas/rep/conservar-bloque-con-cuenta-cero', title: 'REP con cero conserva memoria y puntero',
        expressions: ['p/x ($rdi - $r8)', 'p/x $rcx', 'x/1bx $r8'],
        expected: [0n, 0n],
        bytes: /0x41\b/i},
      {id: 'cadenas/solapamiento/destino-posterior', title: 'copia hacia atrás con solapamiento y deja DF limpio',
        expressions: ['p/x $rcx', 'p/x ($eflags & 0x400)', 'x/5bx $r8'],
        expected: [0n, 0n],
        bytes: /0x41\s+0x41\s+0x42\s+0x43\s+0x44\b/i},
      {id: 'cadenas/solapamiento/destino-anterior', title: 'copia hacia adelante con solapamiento y deja DF limpio',
        expressions: ['p/x $rcx', 'p/x ($eflags & 0x400)', 'x/5bx $r8'],
        expected: [0n, 0n],
        bytes: /0x42\s+0x43\s+0x44\s+0x45\s+0x45\b/i},
      {id: 'cadenas/solapamiento/copia-vacia', title: 'conserva los bytes al copiar un rango vacío y deja DF limpio',
        expressions: ['p/x $rcx', 'p/x ($eflags & 0x400)', 'x/5bx $r8'],
        expected: [0n, 0n],
        bytes: /0x41\s+0x42\s+0x43\s+0x44\s+0x45\b/i},
      {id: 'entrada-salida/texto-entero/parsear-con-limites', title: 'la conversión distingue extremos, sintaxis y desbordamiento',
        expressions: ['p/x $r12', 'p/x $r13', 'p/x $ebx', 'p/x $r14d', 'p/x $r15d', 'p/x $edx'],
        expected: [0x8000000000000000n, 0x7fffffffffffffffn, 0n, 2n, 1n, 1n]},
      {id: 'abi/argumentos/ocho-enteros', title: 'la función lee los argumentos 7 y 8 de la pila',
        expressions: ['p/x $rax', 'p/x $r10', 'p/x $r11', 'p/x ($rsp - $r12)'], expected: [36n, 7n, 8n, 0n]},
      {id: 'abi/stack-abi/alinear-y-usar-red-zone', title: 'la pila se alinea antes de CALL y la hoja usa la red zone',
        expressions: ['p/x $r8', 'p/x $r9', 'p/x $eax', 'p/x ($rsp - $r12)'], expected: [0n, 8n, 42n, 0n]},
    ];
    for (const {id, title, expressions, expected, bytes} of registerCases) {
      await t.test(title, async () => {
        const cwd = await linkExample(id);
        const output = inspect(cwd, expressions);
        assert.deepEqual(printedRegisters(output), expected, output);
        if (bytes) assert.match(output, bytes);
      });
    }

    for (const variant of [
      {key: 'un-elemento', values: '-3', expected: [0xfffffffffffffffdn, 0xfffffffdn, 0xfffffffdn, 1n]},
      {key: 'elementos-iguales', values: '4, 4, 4', expected: [12n, 4n, 4n, 1n]},
    ]) {
      await t.test('la reducción calcula los extremos para ' + variant.key, async () => {
        const cwd = await linkExample('estructuras/recorrido/vector-base', variant);
        const output = inspect(cwd, ['p/x $rax', 'p/x $r8d', 'p/x $r9d', 'p/x $ebx']);
        assert.deepEqual(printedRegisters(output), variant.expected, output);
      });
    }

    await t.test('la referencia a RIP genera una relocación y carga el dword enlazado', async () => {
      const cwd = await linkExample('transferencia/rip-relativo/relocacion-rip');
      assert.match(checked('objdump', ['-d', '-M', 'intel', 'main.o'], cwd), /\[rip[+-]/i);
      assert.match(checked('readelf', ['-r', 'main.o'], cwd), /R_X86_64_PC32[^\n]*\.rodata/);
      const output = inspect(cwd, ['p/x $rbx']);
      assert.deepEqual(printedRegisters(output), [0x12345678n], output);
    });

    await t.test('NASM rechaza el MOV con dos operandos de memoria', async () => {
      const {cwd, filename} = await prepare('transferencia/mov/dos-operandos-en-memoria');
      const result = run('nasm', ['-f', 'elf64', filename, '-o', 'main.o'], cwd);
      assert.ok(result.status > 0);
      assert.match(result.stderr, /main\.asm:3:.*invalid.*operands?/i);
    });

    for (const key of ['divisor-cero', 'cociente-fuera-de-rango']) {
      await t.test(`IDIV se detiene por SIGFPE en ${key}`, async () => {
        const cwd = await linkExample('aritmetica/idiv/' + key);
        const fault = run('gdb', ['-q', '-nx', '-batch', '-ex', 'set disable-randomization off',
          '-ex', 'handle SIGFPE stop print nopass', '-ex', 'run', '-ex', 'x/i $pc', './main'], cwd);
        assert.match(fault.stdout, /received signal SIGFPE/);
        assert.match(fault.stdout, /=>[^\n]*\bidiv/);
      });
    }
  });

test('NASM expande las fuentes de módulos, enlaza dos objetos y ejecuta el PIE y la biblioteca',
  {skip: supportedHost ? false : 'Requiere Linux x86-64 con NASM, GNU Binutils y Make'}, async t => {
    const root = await mkdtemp(join(tmpdir(), 'alldoc-asm-modulos-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    for (const tool of ['nasm', 'ld', 'ar', 'make']) t.diagnostic(checked(tool, ['--version']).split('\n')[0]);

    async function writeExample(relative) {
      const example = examples.get(`asm/modulos/${relative}`);
      assert.ok(example, relative);
      const cwd = await mkdtemp(join(root, 'receta-'));
      for (const file of [example, ...(example.files ?? [])]) {
        const path = join(cwd, file.filename);
        await mkdir(dirname(path), {recursive: true});
        await writeFile(path, file.code + '\n');
      }
      return cwd;
    }

    const assembleMain = cwd => checked('nasm', ['-I', 'include/', '-f', 'elf64', 'main.asm', '-o', 'main.o'], cwd);
    const assembleMath = cwd => checked('nasm', ['-f', 'elf64', 'lib/math.asm', '-o', 'math.o'], cwd);
    const link = (cwd, filename, ...options) => checked('ld', ['-m', 'elf_x86_64', '-o', filename, ...options], cwd);
    const preprocess = cwd => checked('nasm', ['-I', 'include/', '-E', 'main.asm'], cwd);
    function assertExecution(cwd, filename = 'main', status = 12) {
      const {status: actual, stdout, stderr} = run('./' + filename, [], cwd);
      assert.deepEqual({status: actual, stdout, stderr}, {status, stdout: '', stderr: ''});
    }

    for (const [id, expression, count] of [
      ['definicion/ver-expansion', /mov\s+edi,\s*12/g, 1],
      ['define-assign/expandir-definiciones', /mov\s+edi,\s*12/g, 1],
      ['macro/sumar-inmediato', /add\s+edi,\s*5/g, 1],
      ['condicional-repeticion/repetir-tres', /add\s+edi,\s*4/g, 3],
      ['include/usar-constantes', /add\s+edi,\s*5/g, 1],
      ['etiquetas-macro/destinos-por-expansion', /\.\.@\d+\.fin:/g, 3],
    ]) await t.test(id, async () => {
      const cwd = await writeExample(id);
      const expansions = preprocess(cwd).match(expression);
      assert.equal(expansions?.length, count);
      if (id.startsWith('etiquetas-macro')) assert.equal(new Set(expansions).size, count);
      assembleMain(cwd);
      link(cwd, 'main', 'main.o');
      assertExecution(cwd);
      if (id.startsWith('condicional-repeticion')) {
        const path = join(cwd, 'main.asm');
        await writeFile(path, (await readFile(path, 'utf8')).replace('%define MODO 1', '%define MODO 0'));
        assert.doesNotMatch(preprocess(cwd), /add\s+edi,\s*4/);
        assembleMain(cwd);
        link(cwd, 'main', 'main.o');
        assertExecution(cwd, 'main', 1);
      }
    });

    await t.test('NASM ubica el include ausente en la línea 2', async () => {
      const cwd = await writeExample('include/falta-include');
      const {status, stderr} = run('nasm', ['-I', 'include/', '-f', 'elf64', 'main.asm', '-o', 'main.o'], cwd);
      assert.ok(status > 0);
      assert.match(stderr, /main\.asm:2:[^\n]*ausente\.inc/);
    });

    await t.test('los dos objetos resuelven sumar y el enlazador diagnostica su ausencia', async () => {
      const cwd = await writeExample('objetos/resolver-simbolo');
      assembleMain(cwd);
      assembleMath(cwd);
      assert.match(checked('readelf', ['-Ws', 'main.o'], cwd), /\bUND[ \t]+sumar[ \t]*$/m);
      const math = checked('readelf', ['-WSs', 'math.o'], cwd);
      const textSection = /^[ \t]*\[[ \t]*(\d+)\][ \t]+\.text[ \t]+PROGBITS\b/m.exec(math)?.[1];
      assert.ok(textSection, math);
      assert.match(math, new RegExp(`\\bGLOBAL[ \\t]+DEFAULT[ \\t]+${textSection}[ \\t]+sumar[ \\t]*$`, 'm'));
      link(cwd, 'main', 'main.o', 'math.o');
      assertExecution(cwd);

      const missing = await writeExample('objetos/falta-simbolo');
      assembleMain(missing);
      const {status, stderr} = run('ld', ['-m', 'elf_x86_64', '-o', 'main', 'main.o'], missing);
      assert.ok(status > 0);
      assert.match(stderr, /undefined reference[^\n]*\bsumar\b/);
    });

    await t.test('la referencia RIP y la llamada PLT producen EXEC y PIE ejecutables', async () => {
      const cwd = await writeExample('relocaciones/enlazar-dos-formatos');
      assembleMain(cwd);
      assembleMath(cwd);
      const relocations = checked('readelf', ['-Wr', 'main.o'], cwd);
      assert.match(relocations, /R_X86_64_PC32[^\n]*\.rodata/);
      assert.match(relocations, /R_X86_64_PLT32[^\n]*sumar/);
      link(cwd, 'fijo', '-no-pie', 'main.o', 'math.o');
      link(cwd, 'pie', '-pie', '--no-dynamic-linker', 'main.o', 'math.o');
      assert.match(checked('readelf', ['-h', 'fijo'], cwd), /Type:\s*EXEC\b/);
      assert.match(checked('readelf', ['-h', 'pie'], cwd), /Type:\s*DYN\b/);
      assert.match(checked('readelf', ['-Wr', 'pie'], cwd), /There are no relocations/);
      assert.doesNotMatch(checked('readelf', ['-l', 'pie'], cwd), /INTERP/);
      assertExecution(cwd, 'fijo');
      assertExecution(cwd, 'pie');
    });

    await t.test('Make usa la biblioteca y recompila el objeto al editar constants.inc', async () => {
      const cwd = await writeExample('bibliotecas/compilar-biblioteca');
      checked('make', ['test'], cwd, 30_000);
      assert.equal(checked('ar', ['t', 'libmath.a'], cwd).trim(), 'math.o');
      assertExecution(cwd, 'modulos');
      const constants = join(cwd, 'include/constants.inc');
      const original = await readFile(constants, 'utf8');
      // GNU Make antiguo compara marcas de tiempo con resolución de segundos.
      await delay(1100);
      await writeFile(constants, original.replace('%define SEGUNDO 5', '%define SEGUNDO 9'));
      checked('make', ['build'], cwd, 30_000);
      assertExecution(cwd, 'modulos', 16);
      checked('make', ['clean'], cwd, 30_000);
      await assert.rejects(readFile(join(cwd, 'modulos')), {code: 'ENOENT'});
    });
  });

test('x87, SSE2 y SIMD comprueban los resultados y solo ejecutan AVX cuando se habilita',
  {skip: supportedHost ? false : 'Requiere Linux x86-64 con NASM, GNU ld y GCC'}, async t => {
    const directory = await mkdtemp(join(tmpdir(), 'alldoc-asm-simd-'));
    t.after(() => rm(directory, {recursive: true, force: true}));

    await writeFile(join(directory, 'capacidades.c'), `#include <stdio.h>\nint main(void) {\n`
      + `    __builtin_cpu_init();\n    printf("%d %d\\n", !!__builtin_cpu_supports("avx"), !!__builtin_cpu_supports("avx2"));\n`
      + `    return 0;\n}\n`);
    checked('gcc', ['capacidades.c', '-o', 'capacidades'], directory);
    const [avx, avx2] = checked('./capacidades', [], directory).trim().split(' ').map(bit => bit === '1');
    t.diagnostic(`GCC detectó AVX=${avx} y AVX2=${avx2}`);

    async function execute(code, status) {
      await writeFile(join(directory, 'main.asm'), code + '\n');
      checked('nasm', ['-f', 'elf64', 'main.asm', '-o', 'main.o'], directory);
      checked('ld', ['-m', 'elf_x86_64', '-o', 'main', 'main.o'], directory);
      const result = run('./main', [], directory);
      assert.deepEqual({status: result.status, stdout: result.stdout, stderr: result.stderr}, {status, stdout: '', stderr: ''});
    }

    const numerical = [...examples.values()].filter(example => /^asm\/(flotante|simd)\//.test(example.id));
    assert.equal(numerical.length, 21);
    const conditionalStates = {'despachar-avx2-o-sse2': avx2 ? 0 : 77, 'verificar-xcr0': avx ? 0 : 77};
    for (const example of numerical) await t.test(example.id, async () => {
      const expected = conditionalStates[example.id.split('/').at(-1)] ?? 0;
      await execute(example.code, expected);
    });

    for (const [title, id, before, after] of [
      ['dejar un valor en x87', 'flotante/x87/comprobar-pila-equilibrada', 'fstp qword [rel almacenado]', 'fst qword [rel almacenado]'],
      ['tratar un double ordenado como NaN', 'flotante/comparar-sse/nan-desordenado', 'nan64: dq 0x7ff8000000000000', 'nan64: dq 2.25'],
      ['sobrepasar el margen', 'flotante/tolerancia/comparar-con-epsilon', 'epsilon: dq 1.0e-12', 'epsilon: dq 1.0e-20'],
      ['introducir NaN en la tolerancia', 'flotante/tolerancia/comparar-con-epsilon', 'dos_decimos: dq 0.2', 'dos_decimos: dq 0x7ff8000000000000'],
      ['cambiar el último carril', 'simd/paddd/sumar-con-desbordamiento', 'esperado: dd 9, 3, 0x80000000, 0', 'esperado: dd 9, 3, 0x80000000, 1'],
    ]) await t.test('el oráculo detecta ' + title, async () => {
      const {code} = examples.get('asm/' + id);
      assert.ok(code.includes(before));
      await execute(code.replace(before, after), 1);
    });

    await t.test('las rutas alternativas evitan XGETBV y AVX2 cuando faltan capacidades', async () => {
      const {code} = examples.get('asm/simd/avx-avx2/despachar-avx2-o-sse2');
      const leaf1 = 'mov eax, 1\n    cpuid';
      const leaf7 = 'mov eax, 7\n    xor ecx, ecx\n    cpuid';
      assert.ok(code.includes(leaf1) && code.includes(leaf7) && code.includes('xgetbv'));
      // UD2 convierte cualquier salto prematuro a AVX2 en un fallo de la prueba.
      const trap = code.replace('vmovdqu ymm0, [rel a]', 'ud2');
      assert.notEqual(trap, code);
      for (const flags of ['1 << 28', '1 << 27']) {
        await execute(trap.replace(leaf1, `mov ecx, ${flags}`).replace('xgetbv', 'ud2'), 77);
      }
      const enabledLeaf1 = trap.replace(leaf1, 'mov ecx, AVX_REQUISITOS');
      for (const bits of [2, 4]) await execute(enabledLeaf1.replace('xgetbv', `mov eax, ${bits}`), 77);
      await execute(enabledLeaf1.replace('xgetbv', 'mov eax, 6').replace(leaf7, 'xor ebx, ebx'), 77);
      await execute(enabledLeaf1.replace('xgetbv', 'mov eax, 6').replace('mov r8d, eax', 'mov r8d, 1')
        .replace(leaf7, 'ud2'), 77);
    });
  });

async function platformFixture(root, relative) {
  const example = examples.get('asm/' + relative);
  assert.ok(example, relative);
  const cwd = await mkdtemp(join(root, 'receta-'));
  const companions = example.cSource ? [example.cSource] : example.files ?? [];
  for (const file of [example, ...companions]) {
    await writeFile(join(cwd, file.filename), file.code + '\n');
  }
  return cwd;
}

test('Linux x86-64 verifica dialectos, objetos, C++ y diagnóstico de ISA y sistema',
  {skip: supportedHost ? false : 'Requiere Linux x86-64 con NASM, GNU Binutils, G++ y GDB'}, async t => {
    const root = await mkdtemp(join(tmpdir(), 'alldoc-asm-platforms-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const make = id => platformFixture(root, id);
    const assemble = cwd => checked('nasm', ['-f', 'elf64', 'main.asm', '-o', 'main.o'], cwd);
    const link = (cwd, ...objects) => checked('ld', ['-m', 'elf_x86_64', '-o', 'main', ...objects], cwd);
    const build = async id => {
      const cwd = await make(id);
      assemble(cwd);
      link(cwd, 'main.o');
      return cwd;
    };

    await t.test('NASM, GAS Intel y GAS AT&T producen los mismos bytes y estado 12', async () => {
      const intel = await make('dialectos/nasm-gas/cotejar-mismo-codigo');
      const att = await make('dialectos/att/cotejar-fuente-destino');
      assemble(intel);
      checked('as', ['--64', 'intel.s', '-o', 'intel.o'], intel);
      checked('as', ['--64', 'main.s', '-o', 'att.o'], att);
      const textBytes = async (cwd, name) => {
        checked('objcopy', ['-O', 'binary', '-j', '.text', name, 'code.bin'], cwd);
        return readFile(join(cwd, 'code.bin'));
      };
      const bytes = await textBytes(intel, 'main.o');
      assert.deepEqual(await textBytes(intel, 'intel.o'), bytes);
      assert.deepEqual(await textBytes(att, 'att.o'), bytes);
      for (const [cwd, name] of [[intel, 'main.o'], [intel, 'intel.o'], [att, 'att.o']]) {
        link(cwd, name);
        assert.equal(run('./main', [], cwd).status, 12);
      }
      const definition = await build('dialectos/definicion/salir-desde-linux');
      assert.equal(run('./main', [], definition).status, 12);
    });

    await t.test('la misma fuente produce ELF64, COFF AMD64 y Mach-O x86-64', async () => {
      const cwd = await make('dialectos/formatos/inspeccionar-cabeceras');
      for (const [format, pattern] of [
        ['elf64', /ELF 64-bit.*x86-64/i], ['win64', /AMD64 COFF object/i], ['macho64', /Mach-O 64-bit.*x86_64/i],
      ]) {
        const filename = `${format}.o`;
        checked('nasm', ['-f', format, 'main.asm', '-o', filename], cwd);
        assert.match(checked('file', ['-b', filename], cwd), pattern);
      }
    });

    await t.test('extern C permite el enlace con C++ y su ausencia cambia el símbolo', async () => {
      const cwd = await make('abi/cpp/enlazar-con-cpp');
      const cppOptions = ['-O2', '-ffreestanding', '-fno-pie', '-fno-exceptions', '-fno-rtti', '-fno-stack-protector',
        '-c', 'main.cpp', '-o', 'cpp.o'];
      assemble(cwd);
      checked('g++', cppOptions, cwd);
      assert.match(checked('readelf', ['-Ws', 'cpp.o'], cwd), /\bUND[ \t]+sumar[ \t]*$/m);
      link(cwd, 'main.o', 'cpp.o');
      assert.equal(run('./main', [], cwd).status, 12);
      const cpp = join(cwd, 'main.cpp');
      await writeFile(cpp, (await readFile(cpp, 'utf8')).replace('extern "C" int sumar', 'int sumar'));
      checked('g++', cppOptions, cwd);
      assert.match(checked('readelf', ['-Ws', 'cpp.o'], cwd), /\bUND[ \t]+_Z5sumarii[ \t]*$/m);
      const {status, stderr} = run('ld', ['-m', 'elf_x86_64', '-o', 'main', 'main.o', 'cpp.o'], cwd);
      assert.ok(status > 0);
      assert.match(stderr, /undefined reference[^\n]*sumar/);
    });

    await t.test('ELF32 usa la syscall i386 y NASM rechaza un registro fuera de modo', async c => {
      const invalid = await make('dialectos/linux-i386/rechazar-r8d');
      const rejected = run('nasm', ['-f', 'elf32', 'main.asm', '-o', 'main.o'], invalid);
      assert.ok(rejected.status > 0);
      assert.match(rejected.stderr, /^main\.asm:3: error: (?:invalid operands in non-64-bit mode|.*(?:not supported|invalid).*32-bit)/im);
      const cwd = await make('dialectos/linux-i386/probar-elf32');
      checked('nasm', ['-f', 'elf32', 'main.asm', '-o', 'main.o'], cwd);
      checked('ld', ['-m', 'elf_i386', '-o', 'main', 'main.o'], cwd);
      assert.match(checked('readelf', ['-h', 'main'], cwd), /Class:\s*ELF32[\s\S]*Machine:\s*Intel 80386/);
      const executed = spawnSync('./main', [], {cwd, encoding: 'utf8', timeout: 10_000});
      if (executed.error?.code === 'ENOEXEC' || (executed.status === 126 && /exec format error/i.test(executed.stderr))) {
        c.skip('El kernel no ejecuta ELF32. El formato y el diagnóstico se verificaron.');
        return;
      }
      if (executed.error) throw executed.error;
      assert.deepEqual({status: executed.status, signal: executed.signal}, {status: 12, signal: null});
    });

    await t.test('INT, IRETQ, IN y OUT se desensamblan como objetos', async () => {
      for (const [id, patterns] of [
        ['int-iret/ver-dos-codificaciones', [/\bcd\s+80\b/i, /\b48\s+cf\b/i]],
        ['in-out/inspeccionar-puertos', [/\bec\s+in\s+al,\s*dx\b/i, /\bee\s+out\s+dx,\s*al\b/i]],
      ]) {
        const cwd = await make('sistema/' + id);
        assemble(cwd);
        const instructions = checked('objdump', ['-d', '-M', 'intel', 'main.o'], cwd);
        for (const pattern of patterns) assert.match(instructions, pattern);
      }
    });

    for (const [id, signal, instruction, extra] of [
      ['excepciones/marcar-con-int3', 'SIGTRAP', /int3/, ['x/i $pc - 1']],
      ['nop-ud2/detener-en-ud2', 'SIGILL', /=>[^\n]*\bud2\b/, []],
      ['fallos/detectar-acceso-nulo', 'SIGSEGV', /=>[^\n]*\bmov\b/, ['p/x $rax']],
    ]) await t.test(signal + ' conserva el punto de diagnóstico esperado', async () => {
      const cwd = await build('sistema/' + id);
      const output = debug(cwd, ['run', 'x/i $pc', ...extra]);
      assert.match(output, new RegExp('received signal ' + signal));
      assert.match(output, instruction);
      if (signal === 'SIGTRAP') assert.match(output, /=>[^\n]*xor/);
      if (signal === 'SIGSEGV') assert.deepEqual(printedRegisters(output), [0n]);
    });

    await t.test('el ELF distingue segmentos de código y datos y ambos recorridos se comprueban', async () => {
      const kernel = await build('sistema/definicion/consultar-el-proceso');
      assert.equal(run('./main', [], kernel).status, 0);
      const memory = await build('sistema/memoria-virtual/inspeccionar-segmentos');
      const headers = checked('readelf', ['-lW', 'main'], memory);
      assert.match(headers, /\bLOAD\b[^\n]*\bR\s+E\s+/);
      assert.match(headers, /\bLOAD\b[^\n]*\bRW\s+/);
      assert.doesNotMatch(headers, /\bLOAD\b[^\n]*\bRW\s*E\s+/);
      assert.equal(run('./main', [], memory).status, 0);
      const comparison = await build('sistema/optimizacion/comparar-recorridos');
      for (const mode of ['escalar', 'bloques']) assert.equal(run('./main', [mode], comparison).status, 0);
    });
  });

test('Windows x64 ensambla con ml64 y comprueba la ABI y los datos de unwind',
  {skip: windowsHost ? false : 'Requiere un Developer Command Prompt x64 en Windows'}, async t => {
    const root = await mkdtemp(join(tmpdir(), 'alldoc-asm-windows-'));
    t.after(() => rm(root, {recursive: true, force: true}));
    const assemble = async id => {
      const cwd = await platformFixture(root, id);
      checked('ml64', ['/nologo', '/c', '/Fo', 'modulo.obj', 'main.asm'], cwd);
      const header = await readFile(join(cwd, 'modulo.obj'));
      assert.equal(header.readUInt16LE(0), 0x8664, 'AMD64 COFF');
      return cwd;
    };

    const leaf = await assemble('dialectos/masm/ensamblar-procedimiento');
    assert.match(checked('dumpbin', ['/symbols', 'modulo.obj'], leaf), /\bsumar_dos\b/);
    for (const [id, frame] of [['abi/ms-x64/usar-argumentos-win64', false], ['dialectos/windows/enlazar-desde-c', true]]) {
      await t.test(id, async () => {
        const cwd = await assemble(id);
        if (frame) {
          const sections = checked('dumpbin', ['/headers', 'modulo.obj'], cwd);
          assert.match(sections, /\.pdata/);
          assert.match(sections, /\.xdata/);
        }
        checked('cl', ['/nologo', '/W4', '/O2', '/Fe:main.exe', 'main.c', 'modulo.obj'], cwd);
        const image = await readFile(join(cwd, 'main.exe'));
        assert.equal(image.subarray(0, 2).toString(), 'MZ');
        assert.equal(image.readUInt16LE(image.readUInt32LE(0x3c) + 24), 0x20b, 'PE32+');
        assert.equal(checked(join(cwd, 'main.exe'), [], cwd), '');
      });
    }
  });

test('los ejercicios integradores comprueban estadísticas, conversión y ordenación',
  {skip: supportedHost ? false : 'Requiere Linux x86-64 con NASM, GNU ld y GCC'}, async t => {
    const root = await mkdtemp(join(tmpdir(), 'alldoc-asm-projects-'));
    t.after(() => rm(root, {recursive: true, force: true}));

    async function build(id, {elf32 = false, variant, c = false, edit} = {}) {
      const cwd = await platformFixture(root, 'ejercicios/' + id);
      if (edit) {
        const path = join(cwd, 'main.asm');
        const code = await readFile(path, 'utf8');
        const edited = edit(code);
        assert.notEqual(edited, code);
        await writeFile(path, edited);
      }
      const flags = variant === undefined ? [] : [`-DCASO=${variant}`];
      checked('nasm', [...flags, '-f', elf32 ? 'elf32' : 'elf64', 'main.asm', '-o', 'main.o'], cwd);
      if (c) {
        checked('gcc', ['-O2', '-Wall', '-Wextra', '-Werror', '-ffreestanding', '-fno-builtin', '-fno-pie',
          '-fno-stack-protector', '-c', 'main.c', '-o', 'c.o'], cwd);
      }
      checked('ld', ['-m', elf32 ? 'elf_i386' : 'elf_x86_64', '-o', 'main', 'main.o', ...(c ? ['c.o'] : [])], cwd);
      return cwd;
    }

    function assertOutput(cwd, args = [], stdout = '', stderr = '', status = 0) {
      const result = run('./main', args, cwd);
      assert.deepEqual({stdout: result.stdout, stderr: result.stderr, status: result.status}, {stdout, stderr, status});
    }

    await t.test('el contrato de conteo acepta un puntero nulo cuando la longitud es cero', async () => {
      assertOutput(await build('definicion/comprobar-contrato'));
    });

    const reports = [
      'n=6 sum=19 min=-7 max=12\n',
      'n=0 sum=0 min=NA max=NA\n',
      'n=1 sum=-3 min=-3 max=-3\n',
      'n=3 sum=12 min=4 max=4\n',
      'n=3 sum=2147483646 min=-2147483648 max=2147483647\n',
      'n=2 sum=2147483648 min=1 max=2147483647\n',
    ];
    for (const [variant, stdout] of reports.entries()) {
      await t.test(`ELF64 caso ${variant} emite el informe exacto`, async () => {
        assertOutput(await build('estadisticas/informe-elf64', {variant}), [], stdout);
      });
      await t.test(`ELF32 caso ${variant} emite el mismo informe`, async c => {
        const cwd = await build('comparacion/informe-elf32', {elf32: true, variant});
        assertElf32Execution(c, cwd, stdout);
      });
    }

    await t.test('el informe acusa una suma sin extensión de signo', async () => {
      const cwd = await build('estadisticas/informe-elf64', {
        edit: code => code.replace('movsxd r8, dword [rdi]', 'mov r8d, [rdi]'),
      });
      assertOutput(cwd, [], 'n=6 sum=8589934611 min=-7 max=12\n');
    });

    await t.test('los arneses C validan los campos y el orden de los negativos', async () => {
      assertOutput(await build('estadisticas/estadisticas-desde-c', {c: true}));
      assertOutput(await build('ordenacion/ordenar-desde-c', {c: true}));
      const unsigned = await build('ordenacion/ordenar-desde-c', {
        c: true, edit: code => code.replace('jle .colocar', 'jbe .colocar'),
      });
      assertOutput(unsigned, [], '', '', 1);
    });

    await t.test('el conversor comprueba uint32 y rechaza entradas y aridades inválidas', async () => {
      const cwd = await build('conversor/convertir-uint32');
      for (const [input, stdout] of [
        ['42', 'hex=0x2a bin=0b101010\n'],
        ['0', 'hex=0x0 bin=0b0\n'],
        ['4294967295', 'hex=0xffffffff bin=0b' + '1'.repeat(32) + '\n'],
      ]) assertOutput(cwd, [input], stdout);
      const usage = 'Uso: ./main entero_decimal_0_a_4294967295\n';
      for (const args of [[], [''], ['42', '5'], ['4294967296'], ['42x'], ['-1'], ['+42'], [' 42']]) {
        assertOutput(cwd, args, '', usage, 2);
      }
    });
  });
