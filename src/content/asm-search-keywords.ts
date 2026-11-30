// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const asmKeywords: Readonly<Record<string, readonly string[]>> = {
  "lenguajes/asm/fundamentos/definicion": [
    "ensamblador x86",
    "lenguaje ensamblador",
    "assembly",
    "código máquina",
    "isa"
  ],
  "lenguajes/asm/fundamentos/cpu-isa": [
    "cpu",
    "procesador",
    "arquitectura del conjunto de instrucciones",
    "isa",
    "opcode",
    "mnemónico",
    "código máquina"
  ],
  "lenguajes/asm/fundamentos/arquitecturas": [
    "x86",
    "x64",
    "amd64",
    "intel 64",
    "ia-32",
    "i386",
    "elf32",
    "elf64",
    "32 bits",
    "64 bits"
  ],
  "lenguajes/asm/fundamentos/modos": [
    "modo real",
    "modo protegido",
    "modo largo",
    "modo compatibilidad",
    "ring 3",
    "ring 0",
    "kernel",
    "usuario",
    "syscall",
    "cpl"
  ],
  "lenguajes/asm/fundamentos/bases": [
    "binario",
    "hexadecimal",
    "decimal",
    "base 2",
    "base 16",
    "0x",
    "0b",
    "conversión"
  ],
  "lenguajes/asm/fundamentos/tamanos": [
    "byte",
    "word",
    "dword",
    "qword",
    "tamaño de dato",
    "ancho",
    "db",
    "dw",
    "dd",
    "dq"
  ],
  "lenguajes/asm/fundamentos/enteros": [
    "signed",
    "unsigned",
    "entero con signo",
    "entero sin signo",
    "complemento a dos",
    "rangos",
    "0xff"
  ],
  "lenguajes/asm/fundamentos/little-endian": [
    "little-endian",
    "endianness",
    "orden de bytes",
    "byte menos significativo",
    "memoria",
    "x86"
  ],
  "lenguajes/asm/herramientas/definicion": [
    "herramientas asm",
    "toolchain",
    "nasm",
    "linker",
    "cargador",
    "objeto",
    "ejecutable",
    "elf64"
  ],
  "lenguajes/asm/herramientas/instalacion": [
    "instalar nasm",
    "apt",
    "debian",
    "ubuntu",
    "binutils",
    "gdb",
    "versiones",
    "linux",
    "wsl",
    "macos"
  ],
  "lenguajes/asm/herramientas/nasm": [
    "nasm",
    "netwide assembler",
    "sintaxis intel",
    "ensamblador",
    "-f",
    "-o",
    "listado",
    "-l"
  ],
  "lenguajes/asm/herramientas/ensamblado-enlace": [
    "ensamblado y enlace",
    "ld",
    "linker",
    "relocación",
    ".o",
    "ejecutable",
    "símbolos",
    "elf64"
  ],
  "lenguajes/asm/herramientas/primer-programa": [
    "primer programa asm",
    "hola mundo asm",
    "hello world",
    "hola asm",
    "hello64",
    "nasm linux",
    "write",
    "exit"
  ],
  "lenguajes/asm/herramientas/gdb": [
    "gdb",
    "depurar asm",
    "debug",
    "breakpoint",
    "break _start",
    "si",
    "stepi",
    "registros",
    "dwarf"
  ],
  "lenguajes/asm/herramientas/inspeccion": [
    "objdump",
    "readelf",
    "desensamblar",
    "desensamblado",
    "encabezados elf",
    "secciones",
    "símbolos",
    "intel"
  ],
  "lenguajes/asm/herramientas/diagnosticos": [
    "diagnóstico nasm",
    "symbol not defined",
    "símbolo no definido",
    "error de ensamblado",
    "error de enlace",
    "undefined reference"
  ],
  "lenguajes/asm/sintaxis/definicion": [
    "sintaxis nasm",
    "línea asm",
    "mnemónico",
    "etiqueta",
    "directiva",
    "comentario",
    "operandos intel"
  ],
  "lenguajes/asm/sintaxis/operandos": [
    "instrucción y operandos",
    "destino fuente",
    "orden intel",
    "inmediato",
    "registro",
    "mov",
    "add"
  ],
  "lenguajes/asm/sintaxis/etiquetas": [
    "etiqueta asm",
    "etiquetas locales",
    "dos puntos",
    "punto",
    ";",
    "comentario",
    "salto",
    "símbolo"
  ],
  "lenguajes/asm/sintaxis/literales": [
    "literal",
    "expresión",
    "nasm equ",
    "$",
    "longitud",
    "cadena",
    "número",
    "db"
  ],
  "lenguajes/asm/sintaxis/bits-default": [
    "bits 64",
    "bits 32",
    "default rel",
    "default abs",
    "rip",
    "direccionamiento relativo",
    "referencia de memoria"
  ],
  "lenguajes/asm/sintaxis/global-extern": [
    "global",
    "extern",
    "símbolo global",
    "símbolo externo",
    "UND",
    "exportar función",
    "importar símbolo",
    "linker"
  ],
  "lenguajes/asm/sintaxis/secciones": [
    "section",
    ".text",
    ".data",
    ".rodata",
    ".bss",
    "entry point",
    "punto de entrada",
    "_start",
    "ld -e"
  ],
  "lenguajes/asm/registros/definicion": [
    "registros x86",
    "flags",
    "estado de cpu",
    "registros de propósito general",
    "registro de estado"
  ],
  "lenguajes/asm/registros/gpr": [
    "gpr",
    "rax",
    "rbx",
    "rcx",
    "rdx",
    "rsi",
    "rdi",
    "r8",
    "r15",
    "registros generales",
    "16 registros"
  ],
  "lenguajes/asm/registros/subregistros": [
    "rax eax ax ah al",
    "subregistros asm",
    "8 bits",
    "16 bits",
    "32 bits",
    "zero extension",
    "mitad alta"
  ],
  "lenguajes/asm/registros/rex": [
    "rex",
    "rex.w",
    "r8b",
    "r8d",
    "r15",
    "registros extendidos",
    "ah",
    "bh",
    "ch",
    "dh",
    "spl"
  ],
  "lenguajes/asm/registros/rip-eip": [
    "rip",
    "eip",
    "instruction pointer",
    "contador de programa",
    "pc",
    "x/i",
    "próxima instrucción"
  ],
  "lenguajes/asm/registros/rsp-rbp": [
    "rsp",
    "rbp",
    "stack pointer",
    "base pointer",
    "pila",
    "frame pointer",
    "push"
  ],
  "lenguajes/asm/registros/flags": [
    "rflags",
    "eflags",
    "bandera",
    "flag",
    "pushfq",
    "estado",
    "zf",
    "cf",
    "mov conserva flags"
  ],
  "lenguajes/asm/registros/carry-overflow": [
    "cf",
    "of",
    "carry",
    "overflow",
    "acarreo",
    "desbordamiento",
    "add",
    "signed",
    "unsigned"
  ],
  "lenguajes/asm/registros/flags-estado": [
    "zf",
    "sf",
    "pf",
    "af",
    "zero flag",
    "sign flag",
    "parity flag",
    "auxiliary carry",
    "acarreo auxiliar"
  ],
  "lenguajes/asm/registros/segmentos": [
    "segmentación",
    "selector de segmento",
    "cs",
    "ss",
    "ds",
    "es",
    "fs",
    "gs",
    "fs_base",
    "gs_base",
    "tls"
  ],
  "lenguajes/asm/memoria/definicion": [
    "memoria x86",
    "dato",
    "dirección",
    "ancho",
    "bytes",
    "leer memoria",
    "escribir memoria"
  ],
  "lenguajes/asm/memoria/secciones-memoria": [
    ".text",
    ".data",
    ".rodata",
    ".bss",
    "secciones memoria",
    "progbits",
    "nobits",
    "elf64"
  ],
  "lenguajes/asm/memoria/datos-inicializados": [
    "db",
    "dw",
    "dd",
    "dq",
    "datos inicializados",
    "byte",
    "word",
    "dword",
    "qword",
    "little endian"
  ],
  "lenguajes/asm/memoria/reserva": [
    "resb",
    "resw",
    "resd",
    "resq",
    "reserva",
    ".bss",
    "nobits",
    "espacio no inicializado"
  ],
  "lenguajes/asm/memoria/constantes": [
    "equ",
    "$",
    "$$",
    "constantes nasm",
    "contador de posición",
    "longitud",
    "desplazamiento de sección"
  ],
  "lenguajes/asm/memoria/times": [
    "times",
    "nasm times",
    "repetir",
    "relleno",
    "padding",
    "repetición de datos"
  ],
  "lenguajes/asm/memoria/alineacion": [
    "align",
    "alineación",
    "relleno",
    "padding",
    "frontera",
    "múltiplo",
    "potencia de dos"
  ],
  "lenguajes/asm/memoria/permisos": [
    "dirección virtual",
    "permisos",
    "r-xp",
    "r--p",
    "rw-p",
    "mapeo",
    "segmentos elf",
    "readelf",
    "proc maps"
  ],
  "lenguajes/asm/memoria/texto": [
    "ascii",
    "utf-8",
    "terminador nulo",
    "nul",
    "cadenas",
    "bytes unicode",
    "longitud"
  ],
  "lenguajes/asm/transferencia/definicion": [
    "ensamblador",
    "asm",
    "x86",
    "x64",
    "amd64",
    "ia-32",
    "nasm",
    "transferencia",
    "direccionamiento"
  ],
  "lenguajes/asm/transferencia/mov": [
    "mov",
    "copiar",
    "mover",
    "eax",
    "rax",
    "registros",
    "operandos",
    "zero extension",
    "nasm"
  ],
  "lenguajes/asm/transferencia/movzx": [
    "movzx",
    "zero extend",
    "zero extension",
    "extensión con ceros",
    "byte sin signo",
    "ampliar operando"
  ],
  "lenguajes/asm/transferencia/movsx-movsxd": [
    "movsx",
    "movsxd",
    "sign extend",
    "sign extension",
    "extensión de signo",
    "byte con signo",
    "dword con signo"
  ],
  "lenguajes/asm/transferencia/lea": [
    "lea",
    "load effective address",
    "dirección efectiva",
    "puntero",
    "calcular dirección asm",
    "lea vs mov"
  ],
  "lenguajes/asm/transferencia/xchg": [
    "xchg",
    "intercambiar registros",
    "swap",
    "exchange",
    "mover valores"
  ],
  "lenguajes/asm/transferencia/inmediato-registro": [
    "inmediato",
    "registro",
    "mov eax",
    "literal",
    "immediate",
    "copia de registros"
  ],
  "lenguajes/asm/transferencia/indirecto": [
    "indirecto",
    "[reg]",
    "[rbx]",
    "puntero",
    "dereferencia",
    "corchetes",
    "memoria por registro"
  ],
  "lenguajes/asm/transferencia/base-indice": [
    "base índice escala desplazamiento",
    "sib",
    "rbx + rcx*4",
    "indexado",
    "arreglo dword",
    "dirección efectiva"
  ],
  "lenguajes/asm/transferencia/rip-relativo": [
    "rip relativo",
    "direccionamiento relativo a rip",
    "rel",
    "[rel dato]",
    "pcrel",
    "reubicación",
    "r_x86_64_pc32"
  ],
  "lenguajes/asm/transferencia/tamano-operando": [
    "tamaño de operando",
    "operation size not specified",
    "byte",
    "word",
    "dword",
    "qword",
    "operand size",
    "inmediato a memoria"
  ]
};
