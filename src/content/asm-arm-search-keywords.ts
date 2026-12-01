// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const asmArmKeywords: Readonly<Record<string, readonly string[]>> = {
  "lenguajes/asm-arm/arquitectura/definicion": [
    "arquitectura arm",
    "arm1176",
    "armv6",
    "procesador"
  ],
  "lenguajes/asm-arm/arquitectura/isa": [
    "isa arm",
    "código máquina",
    "a32",
    "inst",
    "opcode"
  ],
  "lenguajes/asm-arm/arquitectura/cpu": [
    "cpu arm",
    "ciclo de instrucción",
    "fetch decode execute",
    "pc",
    "cauce"
  ],
  "lenguajes/asm-arm/arquitectura/load-store": [
    "risc",
    "load/store",
    "load store",
    "ldr",
    "str",
    "memoria arm"
  ],
  "lenguajes/asm-arm/arquitectura/conjuntos-instrucciones": [
    "A32 T32 A64",
    "aarch32",
    "aarch64",
    "arm64",
    "thumb"
  ],
  "lenguajes/asm-arm/arquitectura/perfiles": [
    "armv6",
    "armv6-m",
    "arm1176jzf-s",
    "cortex-m0",
    "perfiles arm"
  ],
  "lenguajes/asm-arm/arquitectura/memoria-buses": [
    "memoria arm",
    "bus",
    "byte addressable",
    "ldrb"
  ],
  "lenguajes/asm-arm/arquitectura/isa-abi-entorno": [
    "isa abi entorno",
    "linux eabi",
    "svc",
    "syscall arm",
    "aapcs"
  ],
  "lenguajes/asm-arm/representacion/definicion": [
    "representación de datos arm",
    "bits",
    "enteros",
    "hexadecimal"
  ],
  "lenguajes/asm-arm/representacion/bases": [
    "binario y hexadecimal arm",
    "bases",
    "nibble",
    "0x",
    "0b"
  ],
  "lenguajes/asm-arm/representacion/tamanos": [
    "byte halfword word doubleword",
    ".byte .hword .word .quad",
    "tamaño arm"
  ],
  "lenguajes/asm-arm/representacion/sin-signo": [
    "enteros sin signo arm",
    "uint32",
    "unsigned",
    "0xff",
    "ldrb"
  ],
  "lenguajes/asm-arm/representacion/complemento-a-dos": [
    "complemento a dos ARM",
    "int32",
    "signed",
    "negativo",
    "representación"
  ],
  "lenguajes/asm-arm/representacion/carry-overflow": [
    "carry overflow arm",
    "acarreo",
    "desbordamiento",
    "nzcv",
    "0xffffffff",
    "0x7fffffff"
  ],
  "lenguajes/asm-arm/representacion/endianness": [
    "little-endian arm",
    "endianness",
    "orden de bytes",
    "0x12345678"
  ],
  "lenguajes/asm-arm/representacion/ascii": [
    "ascii arm",
    ".ascii",
    ".asciz",
    "cadena",
    "nul",
    "bytes"
  ],
  "lenguajes/asm-arm/sintaxis/definicion": [
    "sintaxis arm",
    "gnu as",
    "directiva",
    ".text",
    ".global"
  ],
  "lenguajes/asm-arm/sintaxis/operandos": [
    "mnemónicos arm",
    "operandos",
    "comentario @",
    "origen",
    "destino"
  ],
  "lenguajes/asm-arm/sintaxis/etiquetas": [
    "etiquetas arm",
    "símbolos",
    "label",
    "branch",
    "destino de salto"
  ],
  "lenguajes/asm-arm/sintaxis/inmediatos": [
    "inmediatos arm",
    "immediate",
    "literal",
    "mov",
    "#",
    "thumb"
  ],
  "lenguajes/asm-arm/sintaxis/arquitectura-directivas": [
    ".syntax unified",
    ".arch armv6",
    ".cpu arm1176jzf-s",
    "directivas arm",
    "ual"
  ],
  "lenguajes/asm-arm/sintaxis/estado-directivas": [
    ".arm",
    ".thumb",
    ".thumb_func",
    "thumb_func",
    "estado arm",
    "símbolo thumb"
  ],
  "lenguajes/asm-arm/sintaxis/secciones": [
    ".text .data .bss .rodata",
    "secciones elf arm",
    "memoria",
    "reserva"
  ],
  "lenguajes/asm-arm/sintaxis/simbolos": [
    ".global .type .size",
    "símbolos elf",
    "_start",
    "readelf arm"
  ],
  "lenguajes/asm-arm/sintaxis/constantes": [
    ".equ .set",
    "constantes arm",
    "símbolos absolutos",
    ".equiv"
  ],
  "lenguajes/asm-arm/sintaxis/primer-programa": [
    "primer programa arm",
    "hello world arm",
    "hola arm",
    "qemu-arm",
    "svc write exit"
  ],
  "lenguajes/asm-arm/registros/definicion": [
    "registros arm",
    "aarch32",
    "estado",
    "gpr"
  ],
  "lenguajes/asm-arm/registros/registros-generales": [
    "r0 r12",
    "r8 arm",
    "registros altos",
    "registros bajos",
    "gpr"
  ],
  "lenguajes/asm-arm/registros/sp-lr-pc": [
    "sp r13",
    "lr r14",
    "pc r15",
    "stack pointer",
    "link register"
  ],
  "lenguajes/asm-arm/registros/estado": [
    "cpsr",
    "apsr",
    "mrs",
    "estado arm",
    "cortex-m0"
  ],
  "lenguajes/asm-arm/registros/nzcv": [
    "NZCV ARM",
    "negativo cero carry overflow",
    "flags",
    "cmp",
    "préstamo"
  ],
  "lenguajes/asm-arm/registros/sufijo-s": [
    "sufijo s arm",
    "set flags",
    "add adds",
    "nzcv"
  ],
  "lenguajes/asm-arm/registros/mov": [
    "mov movs arm",
    "copiar registro",
    "inmediato",
    "cero",
    "z flag"
  ],
  "lenguajes/asm-arm/registros/mvn": [
    "mvn mvns arm",
    "invertir bits",
    "0xffffffff",
    "complemento bit a bit"
  ],
  "lenguajes/asm-arm/registros/nop": [
    "nop arm",
    "no operation",
    "instrucción vacía"
  ],
  "lenguajes/asm-arm/aritmetica/definicion": [
    "aritmética arm",
    "enteros",
    "registro",
    "a32",
    "alu"
  ],
  "lenguajes/asm-arm/aritmetica/add": [
    "add arm",
    "adds",
    "suma arm",
    "addition",
    "a32",
    "acarreo",
    "overflow",
    "nzcv"
  ],
  "lenguajes/asm-arm/aritmetica/adc": [
    "adc adcs arm",
    "sumar acarreo",
    "carry in",
    "multiprecisión"
  ],
  "lenguajes/asm-arm/aritmetica/sub": [
    "sub subs arm",
    "resta",
    "préstamo",
    "banderas",
    "carry"
  ],
  "lenguajes/asm-arm/aritmetica/sbc": [
    "sbc sbcs arm",
    "borrow",
    "préstamo",
    "resta con acarreo"
  ],
  "lenguajes/asm-arm/aritmetica/rsb": [
    "rsb rsbs arm",
    "negación",
    "reverse subtract",
    "complemento a dos"
  ],
  "lenguajes/asm-arm/aritmetica/cmp": [
    "cmp arm",
    "comparar",
    "signed unsigned",
    "lt hi"
  ],
  "lenguajes/asm-arm/aritmetica/cmn": [
    "cmn arm",
    "comparar negativos",
    "flags suma",
    "zero flag"
  ],
  "lenguajes/asm-arm/aritmetica/mul": [
    "mul muls arm",
    "multiplicación entera",
    "producto bajo",
    "cortex-m0"
  ],
  "lenguajes/asm-arm/aritmetica/mla-mls": [
    "mla mls arm",
    "multiplicar acumular",
    "multiply accumulate",
    "arm1176"
  ],
  "lenguajes/asm-arm/aritmetica/multiplicacion-larga": [
    "umull smull arm",
    "multiplicación larga",
    "parte alta",
    "64 bits",
    "producto"
  ],
  "lenguajes/asm-arm/aritmetica/division": [
    "división entera arm",
    "dividir",
    "sdiv udiv",
    "cociente",
    "resto",
    "arm1176",
    "cortex-m0"
  ],
  "lenguajes/asm-arm/aritmetica/multiprecision": [
    "multiprecisión arm",
    "multiword",
    "64 bits",
    "adds adc",
    "carry"
  ]
};
