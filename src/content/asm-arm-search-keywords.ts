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
  ],
  "lenguajes/asm-arm/bits/definicion": [
    "lógica y bits arm",
    "máscara",
    "campos binarios",
    "bitwise"
  ],
  "lenguajes/asm-arm/bits/and": [
    "and ands arm",
    "conjunción",
    "máscara",
    "conservar bits"
  ],
  "lenguajes/asm-arm/bits/orr": [
    "orr orrs arm",
    "activar bits",
    "or",
    "disyunción"
  ],
  "lenguajes/asm-arm/bits/eor": [
    "eor eors arm",
    "xor",
    "alternar bits",
    "exclusión"
  ],
  "lenguajes/asm-arm/bits/bic": [
    "bic bics arm",
    "bit clear",
    "limpiar máscara",
    "borrar bit"
  ],
  "lenguajes/asm-arm/bits/tst": [
    "tst arm",
    "probar un bit",
    "and sin destino",
    "zero flag"
  ],
  "lenguajes/asm-arm/bits/teq": [
    "teq arm",
    "xor sin destino",
    "igualdad bit a bit",
    "zero flag"
  ],
  "lenguajes/asm-arm/bits/lsl": [
    "lsl lsls arm",
    "desplazamiento izquierda",
    "logical shift left"
  ],
  "lenguajes/asm-arm/bits/lsr": [
    "lsr lsrs arm",
    "desplazamiento derecha",
    "logical shift right"
  ],
  "lenguajes/asm-arm/bits/asr": [
    "asr asrs arm",
    "desplazamiento aritmético",
    "signo",
    "arithmetic shift right"
  ],
  "lenguajes/asm-arm/bits/ror-rrx": [
    "ror rors rrx arm",
    "rotación",
    "acarreo",
    "rotate right"
  ],
  "lenguajes/asm-arm/bits/mascaras": [
    "máscaras arm",
    "campo de bits",
    "bit mask",
    "activar desactivar"
  ],
  "lenguajes/asm-arm/bits/extension": [
    "sxtb sxth uxtb uxth",
    "extensión de signo",
    "zero extend",
    "sign extend"
  ],
  "lenguajes/asm-arm/bits/rev": [
    "rev arm",
    "invertir bytes",
    "orden de bytes",
    "byte swap",
    "endianness"
  ],
  "lenguajes/asm-arm/direccionamiento/definicion": [
    "memoria y direccionamiento arm",
    "dirección efectiva",
    "load store",
    "puntero"
  ],
  "lenguajes/asm-arm/direccionamiento/punteros": [
    "punteros arm",
    "direcciones",
    "pointer",
    "adr",
    "offset bytes"
  ],
  "lenguajes/asm-arm/direccionamiento/alineacion": [
    "alineación arm",
    "align",
    "dirección múltiplo de 4",
    ".balign"
  ],
  "lenguajes/asm-arm/direccionamiento/ldr": [
    "ldr arm",
    "ldr r0 [r1]",
    "load word",
    "carga desde memoria"
  ],
  "lenguajes/asm-arm/direccionamiento/str": [
    "str arm",
    "store word",
    "escritura de memoria",
    "guardar palabra"
  ],
  "lenguajes/asm-arm/direccionamiento/byte": [
    "ldrb strb arm",
    "byte",
    "unsigned load",
    "store byte"
  ],
  "lenguajes/asm-arm/direccionamiento/halfword": [
    "ldrh strh arm",
    "halfword",
    "media palabra",
    "16 bits"
  ],
  "lenguajes/asm-arm/direccionamiento/carga-signo": [
    "ldrsb ldrsh arm",
    "carga con signo",
    "extensión de signo",
    "0x80 0xff 0x7f"
  ],
  "lenguajes/asm-arm/direccionamiento/offset": [
    "offset arm",
    "desplazamiento inmediato",
    "registro desplazamiento",
    "direccionamiento"
  ],
  "lenguajes/asm-arm/direccionamiento/indexado": [
    "preindexado postindexado arm",
    "writeback",
    "base actualizada",
    "ldr [rn]!"
  ],
  "lenguajes/asm-arm/direccionamiento/escalado": [
    "offset escalado arm",
    "lsl #2",
    "índice vector",
    "ldr registro desplazado"
  ],
  "lenguajes/asm-arm/direccionamiento/direcciones-literales": [
    "ldr =",
    "ldr =expresión",
    "adr",
    "pseudoinstrucción",
    "dirección",
    "literal pool"
  ],
  "lenguajes/asm-arm/direccionamiento/literal-pool": [
    "pool de literales arm",
    ".ltorg",
    "pc relativo",
    "ldr =",
    "constant pool"
  ],
  "lenguajes/asm-arm/direccionamiento/ldm-stm": [
    "ldm stm arm",
    "ldmia stmia",
    "carga múltiple",
    "almacén múltiple",
    "writeback"
  ],
  "lenguajes/asm-arm/datos/definicion": [
    "datos arm",
    "directivas de datos",
    "estructura de memoria",
    "almacenamiento"
  ],
  "lenguajes/asm-arm/datos/datos-numericos": [
    ".byte .hword .word arm",
    "datos numéricos",
    "little-endian",
    "0x12345678"
  ],
  "lenguajes/asm-arm/datos/cadenas": [
    ".ascii .asciz arm",
    "cadena de bytes",
    "nul",
    "terminador",
    "longitud"
  ],
  "lenguajes/asm-arm/datos/reserva": [
    ".space .zero arm",
    "reserva bytes",
    "bss arm",
    "relleno"
  ],
  "lenguajes/asm-arm/datos/alinear-datos": [
    ".balign .p2align arm",
    "alineación de datos",
    "relleno",
    "padding"
  ],
  "lenguajes/asm-arm/datos/variables": [
    "variables constantes memoria arm",
    ".data .rodata",
    "almacenamiento escribible"
  ],
  "lenguajes/asm-arm/datos/vectores": [
    "vector arm",
    "array",
    "índice base cero",
    "palabras contiguas",
    "ldr lsl #2"
  ],
  "lenguajes/asm-arm/datos/matrices": [
    "matrices por filas arm",
    "row-major",
    "fila columna",
    "offset 20"
  ],
  "lenguajes/asm-arm/datos/estructuras": [
    "estructuras arm",
    "padding",
    "registro de datos",
    "offset campo"
  ],
  "lenguajes/asm-arm/datos/limites": [
    "límites de acceso arm",
    "índice fuera de rango",
    "bounds check",
    "bhs",
    "vector"
  ],
  "lenguajes/asm-arm/control-flujo/definicion": [
    "control de flujo arm",
    "saltos",
    "branches",
    "condiciones",
    "nzcv"
  ],
  "lenguajes/asm-arm/control-flujo/b-bx": [
    "b bx arm",
    "salto directo",
    "salto por registro",
    "bx lr",
    "interworking"
  ],
  "lenguajes/asm-arm/control-flujo/eq-ne": [
    "eq ne arm",
    "beq bne",
    "igualdad",
    "z flag"
  ],
  "lenguajes/asm-arm/control-flujo/condiciones-signo": [
    "lt le gt ge arm",
    "comparación con signo",
    "signed",
    "n v z"
  ],
  "lenguajes/asm-arm/control-flujo/condiciones-sin-signo": [
    "lo ls hi hs arm",
    "bcc bcs",
    "unsigned",
    "comparación sin signo"
  ],
  "lenguajes/asm-arm/control-flujo/otras-condiciones": [
    "mi pl vs vc arm",
    "negativo",
    "overflow",
    "condiciones",
    "nzcv"
  ],
  "lenguajes/asm-arm/control-flujo/predicacion": [
    "predicación arm",
    "movne moveq",
    "ejecución condicional a32",
    "thumb"
  ],
  "lenguajes/asm-arm/control-flujo/if-else": [
    "if else arm",
    "alternativa condicional",
    "blt bgt",
    "rama thumb"
  ],
  "lenguajes/asm-arm/control-flujo/while": [
    "while arm",
    "bucle precondición",
    "condición inicial",
    "loop"
  ],
  "lenguajes/asm-arm/control-flujo/do-while": [
    "do-while arm",
    "bucle postcondición",
    "repetir",
    "una vuelta"
  ],
  "lenguajes/asm-arm/control-flujo/for": [
    "for arm",
    "ciclo contado",
    "índice",
    "condición",
    "incremento"
  ],
  "lenguajes/asm-arm/control-flujo/recorrido": [
    "suma y mínimo de vector arm",
    "contar positivos",
    "vector vacío",
    "recorrido",
    "−3 7 0 −1 7 2"
  ],
  "lenguajes/asm-arm/control-flujo/busqueda-lineal": [
    "búsqueda lineal arm",
    "buscar vector",
    "duplicados",
    "índice 1 e índice 4",
    "find"
  ],
  "lenguajes/asm-arm/subrutinas/definicion": [
    "subrutinas arm",
    "función",
    "call arm",
    "lr"
  ],
  "lenguajes/asm-arm/subrutinas/bl-blx": [
    "bl blx arm",
    "branch link",
    "interworking",
    "thumb_func"
  ],
  "lenguajes/asm-arm/subrutinas/retorno": [
    "bx lr",
    "retorno arm",
    "return",
    "r14"
  ],
  "lenguajes/asm-arm/subrutinas/funcion-hoja": [
    "función hoja",
    "leaf arm",
    "sin marco"
  ],
  "lenguajes/asm-arm/subrutinas/llamadas-anidadas": [
    "llamada anidada arm",
    "bl lr push",
    "función no hoja"
  ],
  "lenguajes/asm-arm/subrutinas/parametros": [
    "parámetros arm",
    "retorno r0",
    "firma asm"
  ],
  "lenguajes/asm-arm/subrutinas/recursion": [
    "recursión arm",
    "factorial",
    "caso base",
    "pila"
  ],
  "lenguajes/asm-arm/pila/definicion": [
    "pila arm",
    "stack frame",
    "memoria temporal"
  ],
  "lenguajes/asm-arm/pila/stack-pointer": [
    "stack pointer",
    "sp r13",
    "full descending",
    "stmdb"
  ],
  "lenguajes/asm-arm/pila/push-pop": [
    "push pop arm thumb",
    "stmdb ldmia",
    "registros apilados"
  ],
  "lenguajes/asm-arm/pila/guardar-lr": [
    "guardar lr",
    "r14",
    "push lr",
    "preservar retorno"
  ],
  "lenguajes/asm-arm/pila/marco": [
    "frame pointer",
    "marco activación",
    "r11",
    "frame record"
  ],
  "lenguajes/asm-arm/pila/locales": [
    "variables locales",
    "stack slots",
    "sp offset"
  ],
  "lenguajes/asm-arm/pila/alineacion-pila": [
    "sp mod 8",
    "alineación pila aapcs32",
    "stack alignment arm"
  ],
  "lenguajes/asm-arm/pila/restauracion": [
    "restaurar registros",
    "pop arm",
    "callee-saved",
    "r4"
  ],
  "lenguajes/asm-arm/aapcs32/definicion": [
    "aapcs32",
    "arm abi 32",
    "protocolo llamada",
    "calling convention"
  ],
  "lenguajes/asm-arm/aapcs32/argumentos": [
    "r0 r1 r2 r3",
    "registro argumentos",
    "aapcs32 retorno 64 bits"
  ],
  "lenguajes/asm-arm/aapcs32/preservacion": [
    "caller saved callee saved",
    "caller-saved callee-saved",
    "r12 ip",
    "r9 aapcs32"
  ],
  "lenguajes/asm-arm/aapcs32/argumentos-pila": [
    "quinto argumento arm",
    "parámetros pila",
    "aapcs32 stack arguments"
  ],
  "lenguajes/asm-arm/aapcs32/interfaz-publica": [
    "interfaz pública",
    "aapcs32 public interface",
    "sp aligned",
    "abi"
  ],
  "lenguajes/asm-arm/aapcs32/desde-c": [
    "c llama asm arm",
    "extern c",
    "función ensamblador gcc",
    "arm eabi"
  ],
  "lenguajes/asm-arm/aapcs32/llamar-c": [
    "asm llama c arm",
    "bl función c",
    "símbolos gcc",
    "aapcs32"
  ],
  "lenguajes/asm-arm/aapcs32/agregados": [
    "retorno struct arm",
    "aapcs32 agregado",
    "sret",
    "parámetro oculto"
  ],
  "lenguajes/asm-arm/aapcs32/abi-float": [
    "soft float hard float",
    "softfp",
    "vfp aapcs32",
    "Tag_ABI_VFP_args"
  ],
  "lenguajes/asm-arm/herramientas/definicion": [
    "toolchain arm",
    "herramientas as ld gcc gdb",
    "depuración arm"
  ],
  "lenguajes/asm-arm/herramientas/gnu-as": [
    "gnu as arm",
    "arm-linux-gnueabi-as",
    "ensamblar objeto",
    "arm-none-eabi-as"
  ],
  "lenguajes/asm-arm/herramientas/enlazado": [
    "linker arm",
    "ld _start gcc",
    "enlace estático",
    "símbolo entrada"
  ],
  "lenguajes/asm-arm/herramientas/elf": [
    "elf32",
    "secciones segmentos",
    "readelf arm",
    "progbits nobits"
  ],
  "lenguajes/asm-arm/herramientas/reubicaciones": [
    "reubicación arm",
    "r_arm_call",
    "readelf -r",
    "símbolo extern"
  ],
  "lenguajes/asm-arm/herramientas/inspeccion": [
    "objdump readelf nm arm",
    "desensamblado",
    "símbolo t elf"
  ],
  "lenguajes/asm-arm/herramientas/gdb": [
    "gdb arm",
    "breakpoint",
    "break medir",
    "qemu -g"
  ],
  "lenguajes/asm-arm/herramientas/paso-a-paso": [
    "stepi info registers x/wd",
    "gdb memoria arm",
    "depurar paso a paso"
  ],
  "lenguajes/asm-arm/herramientas/diagnosticos": [
    "error ensamblado",
    "undefined reference",
    "enlace arm",
    "diagnóstico as"
  ],
  "lenguajes/asm-arm/herramientas/gcc-s": [
    "gcc -s",
    "compilar c a asm",
    "arm-linux-gnueabi-gcc",
    "salida ensamblador"
  ],
  "lenguajes/asm-arm/proyectos/definicion": [
    "proyecto arm",
    "unidades compilación",
    "ensamblador enlazador",
    "arm linux"
  ],
  "lenguajes/asm-arm/proyectos/archivos": [
    "archivo .s .S",
    "cpp gcc asm",
    "defines ensamblador"
  ],
  "lenguajes/asm-arm/proyectos/include": [
    ".include as",
    "archivo inc",
    "constantes include arm"
  ],
  "lenguajes/asm-arm/proyectos/macros": [
    ".macro .endm as",
    "macro ensamblador arm",
    "expansión"
  ],
  "lenguajes/asm-arm/proyectos/externos": [
    ".extern .global arm",
    "extern symbol",
    "símbolo no resuelto"
  ],
  "lenguajes/asm-arm/proyectos/makefile": [
    "makefile arm",
    "make test clean",
    "dependencias gcc as"
  ],
  "lenguajes/asm-arm/proyectos/ordenacion": [
    "ordenación arm",
    "insertion sort",
    "vector",
    "enteros con signo"
  ],
  "lenguajes/asm-arm/proyectos/proyecto-vector": [
    "biblioteca de estadísticas",
    "proyecto vector asm+c",
    "aapcs32 c arm",
    "suma_vector"
  ],
  "lenguajes/asm-arm/qtarmsim/definicion": [
    "QtARMSim",
    "ARMSim",
    "simulador Thumb",
    "Cortex-M0"
  ],
  "lenguajes/asm-arm/qtarmsim/instalacion": [
    "instalar QtARMSim",
    "qtarmsim 2.0.4",
    "venv",
    "backend integrado"
  ],
  "lenguajes/asm-arm/qtarmsim/inspeccion": [
    "registros QtARMSim",
    "volcado de memoria",
    "Memory Dump",
    "paso a paso",
    "RAM"
  ],
  "lenguajes/asm-arm/qtarmsim/firmware": [
    "firmware QtARMSim",
    "ROM",
    "printInt",
    "BL",
    "firmware docente"
  ],
  "lenguajes/asm-arm/qtarmsim/lcd-virtual": [
    "lcd virtual qtarmsim",
    "lcd display",
    "printString",
    "firmware",
    "ASCIIZ",
    "fila",
    "columna"
  ],
  "lenguajes/asm-arm/qtarmsim/division-firmware": [
    "sdivide",
    "división firmware",
    "cociente",
    "residuo",
    "Cortex-M0",
    "QtARMSim"
  ],
  "lenguajes/asm-arm/qtarmsim/compatibilidad": [
    "QtARMSim GNU as",
    "firmware símbolo externo",
    "printString undefined",
    "enlace Thumb",
    "hardware"
  ],
  "lenguajes/asm-arm/linux-arm/definicion": [
    "Linux ARM EABI",
    "ELF32 ARM",
    "QEMU user-mode",
    "kernel",
    "ARMv6"
  ],
  "lenguajes/asm-arm/linux-arm/entrada": [
    "_start main ARM",
    "punto de entrada ELF",
    "runtime C",
    "ld -e _start",
    "CRT"
  ],
  "lenguajes/asm-arm/linux-arm/svc": [
    "SVC #0 ARM Linux",
    "número syscall r7",
    "getpid",
    "r0 EABI"
  ],
  "lenguajes/asm-arm/linux-arm/exit": [
    "salida estado exit ARM Linux",
    "r7 1",
    "exit status",
    "código de retorno"
  ],
  "lenguajes/asm-arm/linux-arm/write": [
    "write ARM",
    "stdout",
    "r7 4",
    "escritura parcial",
    "EINTR",
    "descriptor 1"
  ],
  "lenguajes/asm-arm/linux-arm/read": [
    "linux arm read eof",
    "stdin r7 3",
    "bytes leídos",
    "descriptor 0",
    "búfer"
  ],
  "lenguajes/asm-arm/linux-arm/libc": [
    "printf ARM libc",
    "AAPCS32",
    "GCC cruzado",
    "glibc armel",
    "main",
    "-static"
  ],
  "lenguajes/asm-arm/linux-arm/errores": [
    "errno ARM EABI",
    "EBADF",
    "retorno negativo en r0",
    "read fd -1"
  ],
  "lenguajes/asm-arm/linux-arm/qemu": [
    "qemu arm user-mode",
    "ELF ARMv6",
    "qemu-arm -cpu arm1176",
    "QEMU_STRACE",
    "syscall"
  ],
  "lenguajes/asm-arm/aarch64/definicion": [
    "arm64",
    "aarch64",
    "a64",
    "armv8-a",
    "qué es arm64"
  ],
  "lenguajes/asm-arm/aarch64/registros-a64": [
    "x0",
    "w0",
    "xzr",
    "wzr",
    "sp",
    "registros de 64 bits",
    "zero extension",
    "arm64"
  ],
  "lenguajes/asm-arm/aarch64/nzcv-a64": [
    "nzcv a64",
    "adds",
    "subs",
    "carry",
    "overflow",
    "flags",
    "mrs nzcv"
  ],
  "lenguajes/asm-arm/aarch64/inmediatos-a64": [
    "movz",
    "movk",
    "movn",
    "inmediatos aarch64",
    "constante 64 bits"
  ],
  "lenguajes/asm-arm/aarch64/aritmetica-a64": [
    "add",
    "sub",
    "adc",
    "sbc",
    "aritmética a64",
    "acarreo 128 bits"
  ],
  "lenguajes/asm-arm/aarch64/multiplicacion-a64": [
    "mul",
    "madd",
    "msub",
    "multiplicación a64",
    "acumular producto"
  ],
  "lenguajes/asm-arm/aarch64/division-a64": [
    "sdiv",
    "udiv",
    "división aarch64",
    "divisor cero",
    "resto",
    "msub"
  ],
  "lenguajes/asm-arm/aarch64/logica-a64": [
    "and",
    "orr",
    "eor",
    "ands",
    "tst",
    "máscara a64"
  ],
  "lenguajes/asm-arm/aarch64/desplazamientos-a64": [
    "lsl",
    "lsr",
    "asr",
    "ror",
    "desplazamiento lógico",
    "desplazamiento aritmético"
  ],
  "lenguajes/asm-arm/aarch64/csel": [
    "csel",
    "csinc",
    "csinv",
    "csneg",
    "selección condicional",
    "mínimo máximo"
  ],
  "lenguajes/asm-arm/aarch64/saltos-a64": [
    "b.eq",
    "b.ne",
    "b.cond",
    "cbz",
    "cbnz",
    "tbz",
    "tbnz",
    "salto condicional a64"
  ],
  "lenguajes/asm-arm/aapcs64/definicion": [
    "aapcs64",
    "abi arm64",
    "convenio de llamada",
    "argumentos x0",
    "retorno x0"
  ],
  "lenguajes/asm-arm/aapcs64/cargas-a64": [
    "ldr x",
    "ldr w",
    "str x",
    "str w",
    "ldrb",
    "strb",
    "tamaño de operandos"
  ],
  "lenguajes/asm-arm/aapcs64/extension-a64": [
    "ldrsw",
    "sxtw",
    "uxtw",
    "extensión de signo",
    "extensión con ceros"
  ],
  "lenguajes/asm-arm/aapcs64/adrp": [
    "adrp",
    "adr",
    "lo12",
    "página 4096",
    "relocaciones aarch64"
  ],
  "lenguajes/asm-arm/aapcs64/pares": [
    "ldp",
    "stp",
    "pares de registros",
    "pre index",
    "post index",
    "pila arm64"
  ],
  "lenguajes/asm-arm/aapcs64/llamadas-a64": [
    "bl",
    "blr",
    "ret",
    "x30",
    "lr",
    "función hoja",
    "función anidada"
  ],
  "lenguajes/asm-arm/aapcs64/argumentos-a64": [
    "x0 x7",
    "noveno argumento",
    "parámetros pila",
    "retorno aapcs64"
  ],
  "lenguajes/asm-arm/aapcs64/preservacion-a64": [
    "callee saved",
    "caller saved",
    "x19 x29",
    "x18",
    "preservar 64 bits",
    "aapcs64"
  ],
  "lenguajes/asm-arm/aapcs64/pila-a64": [
    "sp alineado 16",
    "stack align",
    "marco aarch64",
    "pila aapcs64"
  ],
  "lenguajes/asm-arm/aapcs64/c-a64": [
    "c aarch64",
    "interoperabilidad c asm",
    "uint64_t",
    "entero exacto",
    "> 2^53",
    "aapcs64"
  ],
  "lenguajes/asm-arm/linux-aarch64/definicion": [
    "arm64 linux",
    "linux aarch64",
    "_start",
    "main",
    "elf arm64",
    "a64 syscall"
  ],
  "lenguajes/asm-arm/linux-aarch64/elf64": [
    "elf64 arm64",
    "aarch64-linux-gnu-as",
    "aarch64-linux-gnu-ld",
    "readelf",
    "objdump"
  ],
  "lenguajes/asm-arm/linux-aarch64/svc-a64": [
    "svc #0",
    "x8",
    "x0 x5",
    "syscall arm64",
    "número de syscall",
    "errno"
  ],
  "lenguajes/asm-arm/linux-aarch64/exit-a64": [
    "exit 93",
    "x8 93",
    "estado de salida 8 bits",
    "status linux aarch64"
  ],
  "lenguajes/asm-arm/linux-aarch64/write-a64": [
    "write 64",
    "linux aarch64 stdout",
    "x0 descriptor",
    "x1 buffer",
    "x2 length"
  ],
  "lenguajes/asm-arm/linux-aarch64/read-a64": [
    "read 63",
    "stdin",
    "eof",
    "ingreso linux aarch64",
    "buffer 8 bytes"
  ],
  "lenguajes/asm-arm/linux-aarch64/qemu-a64": [
    "qemu-aarch64",
    "cortex-a53",
    "qemu user mode",
    "emular linux arm64",
    "qemu -strace"
  ],
  "lenguajes/asm-arm/linux-aarch64/proyecto-a64": [
    "estadísticas arm64",
    "proyecto aarch64",
    "asm+c aapcs64",
    "vector 12",
    "make test",
    "verificar abi"
  ],
  "lenguajes/asm-arm/bare-metal/definicion": [
    "cortex-m3",
    "armv7-m",
    "bare metal",
    "stellaris",
    "lm3s6965",
    "microcontrolador"
  ],
  "lenguajes/asm-arm/bare-metal/arranque": [
    "arranque cortex-m3",
    "reset_handler",
    "startup",
    "proyecto armv7-m",
    "firmware bare metal"
  ],
  "lenguajes/asm-arm/bare-metal/linker-script": [
    "linker script",
    "cortex-m3 linker script",
    "memoria.ld",
    "mapa de memoria",
    "vma",
    "lma",
    "loadaddr"
  ],
  "lenguajes/asm-arm/bare-metal/vectores-excepcion": [
    "tabla de vectores",
    "isr vector",
    "thumb_func",
    "vtor",
    "vector de reset",
    "msp"
  ],
  "lenguajes/asm-arm/bare-metal/mmio": [
    "mmio",
    "e/s mapeada en memoria",
    "systick",
    "rvr",
    "registro de recarga"
  ],
  "lenguajes/asm-arm/bare-metal/polling": [
    "polling",
    "sondeo",
    "countflag",
    "wait",
    "systick",
    "timeout"
  ],
  "lenguajes/asm-arm/bare-metal/thumb-2": [
    "thumb-2",
    "thumb2",
    "t32",
    ".w",
    "adds.w",
    "registro alto",
    "codificación ancha"
  ],
  "lenguajes/asm-arm/bare-metal/control-thumb2": [
    "it",
    "cbz",
    "cbnz",
    "movlt",
    "thumb-2",
    "salto cero",
    "rama condicional"
  ],
  "lenguajes/asm-arm/bare-metal/movw-movt": [
    "movw",
    "movt",
    "thumb-2",
    "inmediato de 32 bits",
    "mitad alta",
    "mitad baja"
  ],
  "lenguajes/asm-arm/bare-metal/division-thumb2": [
    "sdiv",
    "udiv",
    "división hardware",
    "cociente",
    "cortex-m3",
    "thumb-2"
  ],
  "lenguajes/asm-arm/bare-metal/excepciones": [
    "excepción cortex-m3",
    "excepciones armv6",
    "svc",
    "ipsr",
    "exc_return",
    "marco de excepción"
  ],
  "lenguajes/asm-arm/raspberry-pi/definicion": [
    "raspberry pi zero",
    "bcm2835",
    "arm1176 bare metal",
    "kernel.img"
  ],
  "lenguajes/asm-arm/raspberry-pi/placa": [
    "raspberry pi zero v1.3",
    "mapa bcm2835",
    "0x20200000",
    "0x20003000",
    "0x2000b200"
  ],
  "lenguajes/asm-arm/raspberry-pi/imagen": [
    "kernel.img",
    "kernel.elf",
    "0x8000",
    "objcopy",
    "bootcode.bin",
    "start.elf",
    "fixup.dat",
    "microsd"
  ],
  "lenguajes/asm-arm/raspberry-pi/gpio": [
    "gpio",
    "gpfsel1",
    "gpio17",
    "bits 23:21",
    "máscara gpio"
  ],
  "lenguajes/asm-arm/raspberry-pi/led-pulsador": [
    "gpio17 gpio27",
    "pin 11",
    "pin 13",
    "led",
    "pulsador",
    "pull-up",
    "gplev0",
    "gpset0",
    "gpclr0"
  ],
  "lenguajes/asm-arm/raspberry-pi/timer": [
    "system timer",
    "clo",
    "c1",
    "compare",
    "cs",
    "irq 1",
    "500000",
    "bcm2835"
  ],
  "lenguajes/asm-arm/raspberry-pi/irq-fiq": [
    "irq",
    "fiq",
    "cpsid",
    "cpsie",
    "irq_pending_1",
    "enable irqs 1",
    "bcm2835"
  ],
  "lenguajes/asm-arm/raspberry-pi/contexto": [
    "cpsr",
    "spsr_irq",
    "sp_irq",
    "lr_irq",
    "contexto",
    "push",
    "pop"
  ],
  "lenguajes/asm-arm/raspberry-pi/vector-retorno": [
    "vector irq",
    "vbar",
    "0x18",
    "subs pc lr",
    "arm1176",
    "retorno de interrupción"
  ],
  "lenguajes/asm-arm/raspberry-pi/proyecto-led": [
    "gpio17 gpio27 bcm2835",
    "proyecto led temporizado",
    "raspberry pi zero",
    "kernel.img",
    "irq timer"
  ],
  "lenguajes/asm-arm/arduino-due/definicion": [
    "arduino due",
    "atsam3x8e",
    "armv7-m",
    "thumb-2",
    "sam3x"
  ],
  "lenguajes/asm-arm/arduino-due/entorno": [
    "arduino due uno",
    "entorno arduino",
    "sam-ba",
    "startup",
    "flash 0x80000",
    "programación usb"
  ],
  "lenguajes/asm-arm/arduino-due/pio": [
    "piob",
    "pioc",
    "pb27",
    "pc23",
    "gpio",
    "d7 d13",
    "per",
    "pdsr",
    "sodr",
    "codr"
  ],
  "lenguajes/asm-arm/arduino-due/systick": [
    "systick",
    "reload",
    "11999",
    "cortex-m3",
    "tick",
    "e000e010",
    "timer core"
  ],
  "lenguajes/asm-arm/arduino-due/nvic": [
    "nvic",
    "irq13",
    "pioc",
    "iser",
    "ipr",
    "prioridades",
    "shpr3",
    "cortex-m3"
  ],
  "lenguajes/asm-arm/arduino-due/contexto-m": [
    "msp psp xpsr",
    "exc_return",
    "ipsr",
    "frame",
    "exception",
    "cortex-m"
  ],
  "lenguajes/asm-arm/arduino-due/handler": [
    "pioc_handler",
    "isr",
    "antirrebote",
    "reconocimiento",
    "flanco",
    "pc23",
    "bx lr"
  ],
  "lenguajes/asm-arm/arduino-due/temporizadores": [
    "tc0 rtc",
    "timer counter",
    "captura comparación",
    "hora fecha",
    "sam3x",
    "40080000"
  ],
  "lenguajes/asm-arm/arduino-due/dma": [
    "dma dmac",
    "sam3x",
    "irq39",
    "descriptor",
    "origen destino",
    "transferencias"
  ],
  "lenguajes/asm-arm/arduino-due/proyecto-due": [
    "atsam3x8e pulsador pc23",
    "arduino due",
    "proyecto led",
    "pioc irq13",
    "systick",
    "d7 d13",
    "due.bin"
  ],
  "lenguajes/asm-arm/extensiones/definicion": [
    "extensiones ARM",
    "rendimiento",
    "VFP",
    "punto flotante",
    "NEON",
    "SIMD",
    "atomics",
    "barreras"
  ],
  "lenguajes/asm-arm/extensiones/vfp": [
    "vfpv2",
    "ARM1176JZF-S",
    "vadd.f64",
    "vcmp",
    "vmrs",
    "fpscr",
    "coma flotante"
  ],
  "lenguajes/asm-arm/extensiones/fp-a64": [
    "FP escalar",
    "fmul",
    "fmov",
    "fcmp",
    "FPCR",
    "FPSR",
    "aarch64",
    "precisión simple"
  ],
  "lenguajes/asm-arm/extensiones/neon": [
    "simd neon carriles",
    "advanced simd",
    "v0.4s",
    "vector de cuatro elementos",
    "aarch64"
  ],
  "lenguajes/asm-arm/extensiones/exclusivos": [
    "ldaxr stlxr",
    "ldxr stxr",
    "clrex",
    "atómicos",
    "monitor exclusivo",
    "read modify write",
    "concurrencia"
  ],
  "lenguajes/asm-arm/extensiones/barreras": [
    "dmb dsb isb",
    "memory barrier",
    "dmb ish",
    "inner shareable",
    "orden de memoria",
    "sincronización"
  ],
  "lenguajes/asm-arm/extensiones/acceso-eficiente": [
    "alineación",
    "balign",
    "ldp",
    "acceso eficiente",
    "layout",
    "dirección alineada",
    "memoria normal"
  ],
  "lenguajes/asm-arm/extensiones/rendimiento": [
    "ciclos simulador qemu",
    "instrucción",
    "benchmark",
    "perf stat",
    "rendimiento",
    "medir en hardware"
  ]
};
