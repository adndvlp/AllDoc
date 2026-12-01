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
  ]
};
