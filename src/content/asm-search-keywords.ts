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
  ],
  "lenguajes/asm/aritmetica/definicion": [
    "aritmética entera",
    "ancho fijo",
    "módulo",
    "bits de resultado",
    "cf",
    "of",
    "desbordamiento asm"
  ],
  "lenguajes/asm/aritmetica/add": [
    "add",
    "suma asm",
    "sumar",
    "cf",
    "of",
    "carry",
    "overflow",
    "0x7f",
    "0xff"
  ],
  "lenguajes/asm/aritmetica/adc": [
    "adc",
    "add with carry",
    "sumar con acarreo",
    "propagar cf",
    "suma de partes"
  ],
  "lenguajes/asm/aritmetica/sub": [
    "sub",
    "resta asm",
    "restar",
    "préstamo",
    "borrow",
    "carry",
    "signed"
  ],
  "lenguajes/asm/aritmetica/sbb": [
    "sbb",
    "subtract with borrow",
    "resta con préstamo",
    "borrow",
    "multiprecisión"
  ],
  "lenguajes/asm/aritmetica/inc-dec": [
    "inc",
    "dec",
    "incrementar",
    "decrementar",
    "cf conservado",
    "contador",
    "overflow"
  ],
  "lenguajes/asm/aritmetica/neg": [
    "neg",
    "negar entero",
    "complemento a dos",
    "mínimo con signo",
    "cf",
    "of",
    "0x80"
  ],
  "lenguajes/asm/aritmetica/mul": [
    "mul",
    "multiplicar sin signo",
    "unsigned",
    "edx:eax",
    "rdx:rax",
    "producto ancho doble"
  ],
  "lenguajes/asm/aritmetica/imul": [
    "imul",
    "multiplicar con signo",
    "signed",
    "tres operandos",
    "truncar producto",
    "cf",
    "of"
  ],
  "lenguajes/asm/aritmetica/div": [
    "div",
    "división sin signo",
    "unsigned",
    "cociente",
    "resto",
    "edx:eax",
    "divide error",
    "#de"
  ],
  "lenguajes/asm/aritmetica/idiv": [
    "idiv",
    "división con signo",
    "signed",
    "cociente",
    "resto",
    "cdq",
    "divisor cero",
    "#de",
    "sigfpe",
    "división negativa"
  ],
  "lenguajes/asm/aritmetica/extension-acumulador": [
    "cbw",
    "cwde",
    "cdqe",
    "extensión del acumulador",
    "extender signo",
    "al ax eax rax"
  ],
  "lenguajes/asm/aritmetica/extension-dividendo": [
    "cwd",
    "cdq",
    "cqo",
    "dividir",
    "dividir con signo",
    "extender dividendo",
    "edx:eax",
    "rdx:rax"
  ],
  "lenguajes/asm/aritmetica/multiprecision": [
    "multiprecisión asm",
    "aritmética grande",
    "128 bits",
    "adc",
    "sbb",
    "carry chain",
    "suma por partes"
  ],
  "lenguajes/asm/bits/definicion": [
    "operaciones de bits",
    "bitwise",
    "máscara",
    "flags",
    "desplazamiento",
    "rotación",
    "operaciones lógicas"
  ],
  "lenguajes/asm/bits/and": [
    "and",
    "y lógico",
    "bitwise and",
    "máscara",
    "limpiar bits",
    "intersección"
  ],
  "lenguajes/asm/bits/or": [
    "or",
    "o lógico",
    "bitwise or",
    "activar bits",
    "máscara",
    "unión"
  ],
  "lenguajes/asm/bits/xor": [
    "xor",
    "o exclusivo",
    "bitwise xor",
    "alternar bits",
    "limpiar eax",
    "zero idiom"
  ],
  "lenguajes/asm/bits/not": [
    "not",
    "complemento a uno",
    "invertir bits",
    "bitwise not",
    "flags conservados"
  ],
  "lenguajes/asm/bits/shl-sal": [
    "shl",
    "sal",
    "shift left",
    "desplazamiento izquierda",
    "mover bits",
    "acarreo"
  ],
  "lenguajes/asm/bits/shr": [
    "shr",
    "shift right",
    "desplazamiento lógico derecha",
    "unsigned",
    "división por dos"
  ],
  "lenguajes/asm/bits/sar": [
    "sar",
    "arithmetic shift right",
    "desplazamiento aritmético",
    "signo",
    "negativo",
    "floor"
  ],
  "lenguajes/asm/bits/rol-ror": [
    "rol",
    "ror",
    "rotate",
    "rotación",
    "girar",
    "bits circulares",
    "cf"
  ],
  "lenguajes/asm/bits/rcl-rcr": [
    "rcl",
    "rcr",
    "rotate through carry",
    "rotación con acarreo",
    "cf",
    "nueve bits"
  ],
  "lenguajes/asm/bits/mascaras": [
    "máscara de bits",
    "bitmask",
    "seleccionar bit",
    "limpiar bit",
    "activar bit",
    "alternar bit"
  ],
  "lenguajes/asm/bits/bt": [
    "bt",
    "bts",
    "btr",
    "btc",
    "bit test",
    "bit set",
    "bit reset",
    "bit complement",
    "cf"
  ],
  "lenguajes/asm/bits/bsf-bsr": [
    "bsf",
    "bsr",
    "bit scan",
    "buscar primer bit",
    "buscar último bit",
    "zf",
    "operando cero"
  ],
  "lenguajes/asm/control/definicion": [
    "control de flujo asm",
    "flujo secuencial",
    "salto condicional",
    "rama",
    "condición",
    "bucle"
  ],
  "lenguajes/asm/control/cmp": [
    "cmp",
    "comparar asm",
    "comparación intel",
    "flags",
    "zf",
    "cf",
    "diferencia"
  ],
  "lenguajes/asm/control/test": [
    "test",
    "and sin guardar",
    "comprobar bit",
    "máscara",
    "comprobar cero",
    "zf"
  ],
  "lenguajes/asm/control/jmp": [
    "jmp",
    "salto incondicional",
    "goto",
    "salto directo",
    "salto indirecto"
  ],
  "lenguajes/asm/control/jcc-igualdad": [
    "je",
    "jz",
    "jne",
    "jnz",
    "igualdad asm",
    "desigualdad asm",
    "jcc igualdad",
    "zero flag"
  ],
  "lenguajes/asm/control/jcc-signo": [
    "jl",
    "jle",
    "jg",
    "jge",
    "jcc con signo",
    "salto orden firmado",
    "signed comparison",
    "extremos"
  ],
  "lenguajes/asm/control/jcc-sin-signo": [
    "jb",
    "jbe",
    "ja",
    "jae",
    "jcc sin signo",
    "above below",
    "unsigned comparison",
    "carry"
  ],
  "lenguajes/asm/control/jcc-flags": [
    "jo",
    "jno",
    "jc",
    "jnc",
    "js",
    "jns",
    "jp",
    "jnp",
    "jcc flags",
    "desbordamiento",
    "paridad"
  ],
  "lenguajes/asm/control/setcc": [
    "setcc",
    "setl",
    "sete",
    "setz",
    "booleano asm",
    "materializar condición",
    "movzx"
  ],
  "lenguajes/asm/control/cmovcc": [
    "cmov",
    "cmovcc",
    "cmovl",
    "movimiento condicional",
    "máximo asm",
    "selección"
  ],
  "lenguajes/asm/control/loop": [
    "loop",
    "jrcxz",
    "jecxz",
    "contador rcx",
    "ecx cero",
    "bucle acotado asm"
  ],
  "lenguajes/asm/control/if-else": [
    "if else asm",
    "si sino",
    "rama condicional",
    "jle",
    "dos ramas"
  ],
  "lenguajes/asm/control/while": [
    "while",
    "do while",
    "do-while",
    "condición previa",
    "condición posterior",
    "bucles acotados"
  ],
  "lenguajes/asm/control/for": [
    "for asm",
    "iteración",
    "índice",
    "sumar índices",
    "contador",
    "límite exclusivo"
  ],
  "lenguajes/asm/control/switch": [
    "switch asm",
    "tabla de saltos asm",
    "jump table",
    "salto indirecto",
    "caso por defecto",
    "índice fuera de rango"
  ],
  "lenguajes/asm/pila/definicion": [
    "pila asm",
    "stack",
    "lifo",
    "rsp",
    "push",
    "pop",
    "subrutina",
    "temporales"
  ],
  "lenguajes/asm/pila/push": [
    "push",
    "apilar",
    "guardar en pila",
    "rsp",
    "qword",
    "cima",
    "decremento"
  ],
  "lenguajes/asm/pila/pop": [
    "pop",
    "desapilar",
    "recuperar de pila",
    "rsp",
    "cima",
    "qword"
  ],
  "lenguajes/asm/pila/call": [
    "call",
    "llamada asm",
    "llamar subrutina",
    "llamada anidada",
    "dirección de retorno",
    "rsp",
    "sysv"
  ],
  "lenguajes/asm/pila/ret": [
    "ret",
    "return asm",
    "retornar subrutina",
    "dirección de retorno",
    "cadena call ret",
    "rip"
  ],
  "lenguajes/asm/pila/stack-frame": [
    "stack frame asm",
    "marco de pila",
    "variables locales",
    "rbp menos 4",
    "prólogo",
    "epílogo",
    "stack frame"
  ],
  "lenguajes/asm/pila/enter-leave": [
    "enter",
    "leave",
    "marco de pila",
    "enter 16 0",
    "prólogo",
    "epílogo",
    "rbp rsp"
  ],
  "lenguajes/asm/pila/guardar-registros": [
    "guardar registros",
    "preservar rbx",
    "callee saved",
    "caller saved",
    "convención de llamada",
    "sysv amd64"
  ],
  "lenguajes/asm/pila/recursion": [
    "recursión asm",
    "factorial asm",
    "factorial",
    "caso base",
    "llamada recursiva",
    "preservar pila"
  ],
  "lenguajes/asm/estructuras/definicion": [
    "arreglos asm",
    "estructuras asm",
    "layout",
    "campos",
    "registros de datos",
    "disposición de memoria"
  ],
  "lenguajes/asm/estructuras/punteros": [
    "puntero asm",
    "punteros asm",
    "desreferenciar",
    "dirección base",
    "memoria indirecta"
  ],
  "lenguajes/asm/estructuras/arreglos": [
    "arreglo asm",
    "vector asm",
    "array nasm",
    "índice",
    "dd",
    "tamaño de elemento"
  ],
  "lenguajes/asm/estructuras/recorrido": [
    "reducción asm",
    "recorrido de vector",
    "suma de arreglo",
    "mínimo máximo",
    "vector vacío",
    "movsxd"
  ],
  "lenguajes/asm/estructuras/matrices": [
    "matriz asm",
    "matrices asm",
    "fila columna",
    "row major",
    "arreglo bidimensional"
  ],
  "lenguajes/asm/estructuras/struc": [
    "struc asm",
    "endstruc",
    "istruc",
    "estructura nasm",
    "campo",
    "tamaño de estructura"
  ],
  "lenguajes/asm/estructuras/padding": [
    "padding asm",
    "relleno",
    "offsets",
    "alineación de campos",
    "stride",
    "tamaño de registro"
  ],
  "lenguajes/asm/estructuras/busqueda-ordenacion": [
    "búsqueda lineal asm",
    "ordenar vector",
    "ordenación por inserción",
    "buscar duplicados",
    "enteros con signo"
  ],
  "lenguajes/asm/estructuras/limites": [
    "límites de arreglo asm",
    "acceso inválido",
    "bounds check",
    "índice negativo",
    "fuera de rango"
  ],
  "lenguajes/asm/cadenas/definicion": [
    "cadena asm",
    "string asm",
    "bloque de bytes",
    "byte nulo",
    "terminador",
    "db"
  ],
  "lenguajes/asm/cadenas/longitud": [
    "longitud de cadena asm",
    "strlen",
    "byte nulo",
    "terminación",
    "UTF-8",
    "código Unicode"
  ],
  "lenguajes/asm/cadenas/df": [
    "direction flag",
    "df asm",
    "cld",
    "std",
    "rflags",
    "dirección ascendente",
    "dirección descendente"
  ],
  "lenguajes/asm/cadenas/movs": [
    "movs",
    "movsb",
    "movsw",
    "movsd",
    "movsq",
    "copiar memoria",
    "rsi rdi"
  ],
  "lenguajes/asm/cadenas/lods": [
    "lods",
    "lodsb",
    "lodsw",
    "lodsd",
    "lodsq",
    "cargar byte",
    "acumulador al",
    "rsi"
  ],
  "lenguajes/asm/cadenas/stos": [
    "stos",
    "stosb",
    "stosw",
    "stosd",
    "stosq",
    "rellenar memoria",
    "al",
    "rdi"
  ],
  "lenguajes/asm/cadenas/cmps": [
    "cmps",
    "cmpsb",
    "comparar bloques",
    "repe cmpsb",
    "zf",
    "primera diferencia"
  ],
  "lenguajes/asm/cadenas/scas": [
    "scas",
    "scasb",
    "repne scasb",
    "buscar byte",
    "zf",
    "al rdi"
  ],
  "lenguajes/asm/cadenas/rep": [
    "rep",
    "repe",
    "repne",
    "repz",
    "repnz",
    "prefijo de repetición",
    "rcx",
    "contador cero"
  ],
  "lenguajes/asm/cadenas/solapamiento": [
    "copia con solapamiento",
    "memmove",
    "solapamiento asm",
    "copia hacia atrás",
    "rep movsb",
    "copiar bloque"
  ],
  "lenguajes/asm/entrada-salida/definicion": [
    "entrada salida linux asm",
    "descriptores estándar",
    "stdin",
    "stdout",
    "stderr",
    "unix"
  ],
  "lenguajes/asm/entrada-salida/syscall": [
    "syscall linux x64",
    "llamada al sistema asm",
    "abi de syscalls",
    "linux amd64",
    "r10",
    "hola elf64"
  ],
  "lenguajes/asm/entrada-salida/write": [
    "write syscall asm",
    "longitud write",
    "escribir stdout",
    "bytes escritos",
    "escritura parcial"
  ],
  "lenguajes/asm/entrada-salida/read": [
    "read eof asm",
    "syscall leer",
    "entrada estándar",
    "stdin",
    "fin de archivo",
    "lectura parcial"
  ],
  "lenguajes/asm/entrada-salida/exit": [
    "exit syscall asm",
    "código de salida",
    "estado de proceso",
    "status shell",
    "syscall 60",
    "exit_group"
  ],
  "lenguajes/asm/entrada-salida/int-80": [
    "int 0x80 elf32",
    "ia-32 linux asm",
    "syscall i386",
    "hola elf32",
    "ld elf_i386",
    "nasm 32 bits"
  ],
  "lenguajes/asm/entrada-salida/errores": [
    "retorno syscall negativo",
    "errores asm linux",
    "errno crudo",
    "EBADF",
    "EINTR",
    "write all",
    "escritura parcial"
  ],
  "lenguajes/asm/entrada-salida/entero-texto": [
    "itoa asm",
    "entero a texto",
    "formato decimal asm",
    "imprimir número",
    "división por diez",
    "int64 min"
  ],
  "lenguajes/asm/entrada-salida/texto-entero": [
    "atoi asm",
    "texto a entero asm",
    "parsear decimal",
    "conversión ASCII",
    "signo decimal",
    "overflow int64"
  ],
  "lenguajes/asm/entrada-salida/archivos": [
    "openat asm",
    "close linux",
    "descriptor archivo",
    "AT_FDCWD",
    "leer archivo asm",
    "o_rdonly"
  ],
  "lenguajes/asm/entrada-salida/consola": [
    "consola asm",
    "secuencias ansi",
    "terminal color",
    "escape esc",
    "sgr",
    "color verde",
    "salida redirigida"
  ],
  "lenguajes/asm/abi/definicion": [
    "abi asm",
    "interfaz binaria",
    "convención de llamada",
    "calling convention",
    "llamada a función",
    "contrato binario"
  ],
  "lenguajes/asm/abi/sysv-amd64": [
    "system v amd64",
    "sysv amd64",
    "sysv abi",
    "linux x86 64 c",
    "interoperabilidad binaria",
    "rdi rsi rax"
  ],
  "lenguajes/asm/abi/registros-abi": [
    "callee saved asm",
    "caller saved asm",
    "registros volátiles",
    "rbx rbp r12 r15",
    "preservar registros",
    "registros sysv"
  ],
  "lenguajes/asm/abi/argumentos": [
    "argumentos en pila",
    "séptimo argumento amd64",
    "seis argumentos",
    "rsp offset",
    "retorno rax",
    "pasar argumentos x64"
  ],
  "lenguajes/asm/abi/stack-abi": [
    "red zone asm",
    "alineación de pila sysv",
    "rsp mod 16",
    "pila amd64",
    "función hoja",
    "128 bytes",
    "alineación antes de call"
  ],
  "lenguajes/asm/abi/sysv-i386": [
    "cdecl asm",
    "system v i386",
    "sysv i386",
    "gcc multilib",
    "retorno eax",
    "elf32 c",
    "esp 4"
  ],
  "lenguajes/asm/abi/asm-desde-c": [
    "funciones asm desde c",
    "llamar asm desde c",
    "sum_i32",
    "enlazar c nasm",
    "sumar vector asm",
    "puntero y longitud"
  ],
  "lenguajes/asm/abi/c-desde-asm": [
    "c desde asm",
    "llamar c desde nasm",
    "extern c asm",
    "llamada externa",
    "gcc enlazar asm c",
    "simbolo extern"
  ],
  "lenguajes/asm/abi/variadicas": [
    "printf asm",
    "variádicas asm",
    "al printf",
    "xmm0 printf",
    "argumentos variádicos sysv",
    "libc printf",
    "printf double"
  ],
  "lenguajes/asm/abi/gcc-s": [
    "gcc -s asm",
    "gcc masm intel",
    "ensamblado generado",
    "llamada externa gcc",
    "inspección de ensamblado",
    "gcc -O0"
  ],
  "lenguajes/asm/abi/ms-x64": [
    "abi microsoft x64",
    "win64",
    "shadow space",
    "quinto argumento rsp 40",
    "rcx rdx r8 r9"
  ],
  "lenguajes/asm/abi/cpp": [
    "extern c",
    "c++ nasm",
    "name mangling",
    "símbolo sin decorar",
    "enlace cpp"
  ],
  "lenguajes/asm/modulos/definicion": [
    "preprocesador nasm",
    "módulos asm",
    "nasm -E",
    "ensamblado por separado"
  ],
  "lenguajes/asm/modulos/define-assign": [
    "%define %assign nasm",
    "macro de una línea",
    "constante de preprocesador"
  ],
  "lenguajes/asm/modulos/macro": [
    "%macro %endmacro nasm",
    "macro multilínea",
    "parámetros %1 %2"
  ],
  "lenguajes/asm/modulos/condicional-repeticion": [
    "%if %rep %endrep",
    "ensamblado condicional",
    "repetición de macros"
  ],
  "lenguajes/asm/modulos/include": [
    "%include nasm",
    "dependencia inc",
    "ruta -I",
    "archivo faltante"
  ],
  "lenguajes/asm/modulos/etiquetas-macro": [
    "%% etiqueta macro",
    "macro local label nasm",
    "salto dentro de macro"
  ],
  "lenguajes/asm/modulos/objetos": [
    "global extern",
    "símbolos ELF",
    "objetos separados",
    "nm",
    "undefined reference"
  ],
  "lenguajes/asm/modulos/relocaciones": [
    "relocaciones PIE",
    "RIP-relative",
    "R_X86_64_PC32",
    "R_X86_64_PLT32",
    "ET_DYN"
  ],
  "lenguajes/asm/modulos/bibliotecas": [
    "biblioteca estática nasm",
    "ar rcs",
    "proyecto modulos",
    "makefile",
    "make test"
  ],
  "lenguajes/asm/flotante/definicion": [
    "punto flotante asm",
    "float double",
    "binary64",
    "x87 sse2",
    "suma 3.75"
  ],
  "lenguajes/asm/flotante/ieee-754": [
    "ieee 754 binary64",
    "cero con signo",
    "+0 -0",
    "representación double",
    "bit signo"
  ],
  "lenguajes/asm/flotante/redondeo": [
    "redondeo nearest ties even",
    "infinito",
    "nan",
    "mxcsr",
    "comparación ordenada"
  ],
  "lenguajes/asm/flotante/x87": [
    "pila x87",
    "st0 top",
    "fnstsw",
    "stack fault",
    "fugas stack"
  ],
  "lenguajes/asm/flotante/fld-fstp": [
    "fld fstp asm",
    "lectura escritura",
    "binary32",
    "binary64",
    "fpu"
  ],
  "lenguajes/asm/flotante/aritmetica-x87": [
    "fadd fsub fmul fdiv x87",
    "operaciones reales",
    "fstp"
  ],
  "lenguajes/asm/flotante/comparar-x87": [
    "fucomi fucomip",
    "fcomi",
    "x87 nan",
    "unordered",
    "cf pf zf"
  ],
  "lenguajes/asm/flotante/xmm": [
    "xmm movss movsd",
    "sse2",
    "carga escalar",
    "xmm float double"
  ],
  "lenguajes/asm/flotante/aritmetica-sse": [
    "addss addsd subsd mulsd divsd",
    "sse2 aritmética escalar",
    "sse double float"
  ],
  "lenguajes/asm/flotante/comparar-sse": [
    "ucomiss ucomisd",
    "nan unordered",
    "jp jne flags",
    "sse compare"
  ],
  "lenguajes/asm/flotante/cvt": [
    "cvt cvtsi2sd cvtsd2si cvttsd2si",
    "truncar",
    "redondear",
    "entero sse"
  ],
  "lenguajes/asm/flotante/tolerancia": [
    "comparar punto flotante",
    "epsilon tolerancia",
    "0.1 + 0.2",
    "error absoluto"
  ],
  "lenguajes/asm/simd/definicion": [
    "simd",
    "carriles",
    "packed",
    "suma vectorial",
    "paddd",
    "sse2"
  ],
  "lenguajes/asm/simd/escalar-vector": [
    "escalar empaquetado",
    "addsd addpd",
    "simd carriles",
    "sse2"
  ],
  "lenguajes/asm/simd/cpuid": [
    "cpuid leaf hoja 1",
    "sse2 bit 26",
    "registros capacidades cpu"
  ],
  "lenguajes/asm/simd/movdqu-movdqa": [
    "movdqu movdqa",
    "simd alineación 16 bytes",
    "unaligned vector load"
  ],
  "lenguajes/asm/simd/paddd": [
    "paddd asm",
    "dword carriles wraparound",
    "overflow simd sse2"
  ],
  "lenguajes/asm/simd/logica-simd": [
    "pand por pxor sse2",
    "vector máscara",
    "lógica packed"
  ],
  "lenguajes/asm/simd/avx-avx2": [
    "avx avx2",
    "vpaddd ymm",
    "cpuid hoja 7 ebx 5",
    "osxsave",
    "fallback sse2"
  ],
  "lenguajes/asm/simd/xgetbv": [
    "xgetbv xcr0",
    "estado xmm ymm",
    "osxsave bit 27",
    "avx bit 28"
  ],
  "lenguajes/asm/simd/colas": [
    "cola simd",
    "vector tail",
    "límites",
    "n=0",
    "SSE2 escalar"
  ],
  "lenguajes/asm/dialectos/definicion": [
    "dialectos ensamblador",
    "nasm gas masm",
    "plataforma",
    "formato objeto",
    "abi"
  ],
  "lenguajes/asm/dialectos/nasm-gas": [
    "nasm gas intel",
    ".intel_syntax noprefix",
    "GNU as",
    "comparar bytes"
  ],
  "lenguajes/asm/dialectos/att": [
    "at&t sintaxis att",
    "gas %registro $inmediato",
    "movl addl",
    "orden de operandos"
  ],
  "lenguajes/asm/dialectos/masm": [
    "masm ml64",
    "proc endp",
    "public",
    "coff win64",
    "assembler microsoft"
  ],
  "lenguajes/asm/dialectos/formatos": [
    "elf64 win64 macho64",
    "elf pe coff mach-o",
    "objeto ejecutable",
    "nasm -f"
  ],
  "lenguajes/asm/dialectos/windows": [
    "windows x64 masm",
    "pe32+",
    "proc frame",
    "allocstack",
    "endprolog",
    "unwind"
  ],
  "lenguajes/asm/dialectos/linux-i386": [
    "linux i386",
    "elf32",
    "int 0x80",
    "ia32 compat",
    "r8d registro fuera del perfil"
  ],
  "lenguajes/asm/sistema/definicion": [
    "modo usuario kernel",
    "privilegios cpl",
    "syscall getpid",
    "linux x86-64"
  ],
  "lenguajes/asm/sistema/excepciones": [
    "excepciones x86",
    "fault trap abort",
    "breakpoint int3 sigtrap",
    "interrupciones"
  ],
  "lenguajes/asm/sistema/int-iret": [
    "int iret iretq",
    "idt puerta interrupciones",
    "contexto retorno",
    "int 0x80"
  ],
  "lenguajes/asm/sistema/in-out": [
    "in out x86",
    "puertos e/s",
    "iopl",
    "permisos",
    "objdump"
  ],
  "lenguajes/asm/sistema/nop-ud2": [
    "nop ud2 x86",
    "sigill",
    "instrucción inválida",
    "0f 0b"
  ],
  "lenguajes/asm/sistema/memoria-virtual": [
    "paginación x86-64",
    "memoria virtual",
    "elf segmentos load",
    "permisos rw rx",
    "fs gs"
  ],
  "lenguajes/asm/sistema/fallos": [
    "gdb sigsegv",
    "fallo acceso",
    "puntero nulo",
    "depuración asm linux"
  ],
  "lenguajes/asm/sistema/optimizacion": [
    "perf stat",
    "medición asm",
    "rendimiento ciclos instrucciones",
    "desenrollado bucle"
  ],
  "lenguajes/asm/ejercicios/definicion": [
    "ejercicio integrador asm",
    "caso vacío",
    "fixture",
    "vector",
    "confirmar resultado"
  ],
  "lenguajes/asm/ejercicios/estadisticas": [
    "estadísticas de un vector asm",
    "n=6 sum=19",
    "vector vacío min NA",
    "suma int64",
    "sysv"
  ],
  "lenguajes/asm/ejercicios/conversor": [
    "conversor de bases asm",
    "decimal hexadecimal binario",
    "uint32",
    "div",
    "overflow"
  ],
  "lenguajes/asm/ejercicios/ordenacion": [
    "ordenación interoperable asm c",
    "inserción int32",
    "ordenar desde c",
    "vector vacío"
  ],
  "lenguajes/asm/ejercicios/comparacion": [
    "comparar x86 x64",
    "estadísticas elf32",
    "i386 64 bits add adc",
    "int 0x80",
    "suma ancha"
  ]
};
