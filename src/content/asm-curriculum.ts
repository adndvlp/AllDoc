// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const asmCurriculum = [
  {
    "key": "fundamentos",
    "label": "Fundamentos",
    "children": [
      {
        "id": "lenguajes/asm/fundamentos/definicion",
        "label": "Definición",
        "description": "El ensamblador expresa instrucciones de una arquitectura con mnemónicos y permite nombrar direcciones y datos con etiquetas."
      },
      {
        "id": "lenguajes/asm/fundamentos/cpu-isa",
        "label": "CPU, ISA y código máquina",
        "description": "La ISA define las instrucciones, registros y efectos que un programa puede observar. Distintos procesadores pueden implementar la misma ISA."
      },
      {
        "id": "lenguajes/asm/fundamentos/arquitecturas",
        "label": "x86, IA-32 y x86-64",
        "description": "x86 es una familia de arquitecturas. IA-32 designa el perfil de 32 bits y x86-64, conocido también como AMD64 o Intel 64, lo amplía con registros y direccionamiento de 64 bits."
      },
      {
        "id": "lenguajes/asm/fundamentos/modos",
        "label": "Modos y privilegios",
        "description": "El modo de ejecución define las reglas de decodificación y direccionamiento. El nivel de privilegio determina qué operaciones puede realizar el código."
      },
      {
        "id": "lenguajes/asm/fundamentos/bases",
        "label": "Binario y hexadecimal",
        "description": "Binario y hexadecimal representan números en bases 2 y 16. Un dígito hexadecimal representa cuatro bits."
      },
      {
        "id": "lenguajes/asm/fundamentos/tamanos",
        "label": "Byte, word, dword y qword",
        "description": "En NASM, `byte`, `word`, `dword` y `qword` representan tamaños de 8, 16, 32 y 64 bits, respectivamente."
      },
      {
        "id": "lenguajes/asm/fundamentos/enteros",
        "label": "Enteros con y sin signo",
        "description": "Un patrón de bits puede representar un entero sin signo o uno con signo en complemento a dos. Para 8 bits, los rangos son 0 a 255 y −128 a 127, respectivamente."
      },
      {
        "id": "lenguajes/asm/fundamentos/little-endian",
        "label": "Little-endian",
        "description": "En x86, un dato de varios bytes se guarda con el byte menos significativo en la dirección más baja."
      }
    ]
  },
  {
    "key": "herramientas",
    "label": "Herramientas",
    "children": [
      {
        "id": "lenguajes/asm/herramientas/definicion",
        "label": "Definición",
        "description": "NASM ensambla el código fuente y el enlazador GNU ld combina objetos y resuelve referencias para formar un ejecutable. El cargador de Linux prepara el proceso a partir de ese archivo."
      },
      {
        "id": "lenguajes/asm/herramientas/instalacion",
        "label": "Instalación y versiones",
        "description": "Para seguir las fichas iniciales usa GNU/Linux x86-64 con NASM, GNU Binutils y GDB. Binutils incluye `ld`, `objdump` y `readelf`."
      },
      {
        "id": "lenguajes/asm/herramientas/nasm",
        "label": "NASM",
        "description": "NASM ensambla código x86 en sintaxis Intel. La opción `-f` fija el formato de salida y `-o` fija el nombre del archivo."
      },
      {
        "id": "lenguajes/asm/herramientas/ensamblado-enlace",
        "label": "Ensamblado y enlace",
        "description": "El objeto puede registrar referencias que necesitan ajuste. El enlazador asigna direcciones a las secciones y aplica esos ajustes, llamados relocaciones."
      },
      {
        "id": "lenguajes/asm/herramientas/primer-programa",
        "label": "Primer programa",
        "description": "Un ejecutable independiente puede empezar en `_start`, pedir a Linux que escriba un mensaje con `write` y terminar el proceso con `exit`."
      },
      {
        "id": "lenguajes/asm/herramientas/gdb",
        "label": "GDB",
        "description": "GDB permite detener un programa en una instrucción, ejecutarlo paso a paso e inspeccionar registros o memoria."
      },
      {
        "id": "lenguajes/asm/herramientas/inspeccion",
        "label": "objdump y readelf",
        "description": "`objdump -d` desensambla las secciones de código. `readelf` inspecciona la estructura ELF, incluidos encabezados, secciones, símbolos y relocaciones."
      },
      {
        "id": "lenguajes/asm/herramientas/diagnosticos",
        "label": "Diagnósticos",
        "description": "El ensamblador detecta errores de sintaxis y referencias que faltan en la fuente. El enlazador informa de referencias externas que siguen sin definición. Un fallo al ejecutar se observa después de construir el programa."
      }
    ]
  },
  {
    "key": "sintaxis",
    "label": "Sintaxis",
    "children": [
      {
        "id": "lenguajes/asm/sintaxis/definicion",
        "label": "Definición",
        "description": "Una línea de NASM puede declarar una etiqueta, una instrucción o directiva con sus operandos y un comentario iniciado por `;`."
      },
      {
        "id": "lenguajes/asm/sintaxis/operandos",
        "label": "Instrucciones y operandos",
        "description": "Una instrucción combina un mnemónico con la forma de operandos que admite. En `mov` y `add` de NASM se escribe primero el destino."
      },
      {
        "id": "lenguajes/asm/sintaxis/etiquetas",
        "label": "Etiquetas y comentarios",
        "description": "Una etiqueta nombra una posición del programa. NASM interpreta una etiqueta que empieza con punto como local a la última etiqueta no local."
      },
      {
        "id": "lenguajes/asm/sintaxis/literales",
        "label": "Literales y expresiones",
        "description": "NASM admite literales numéricos y cadenas. Las expresiones que puede resolver al ensamblar sirven, por ejemplo, para calcular el tamaño del texto emitido."
      },
      {
        "id": "lenguajes/asm/sintaxis/bits-default",
        "label": "BITS y DEFAULT REL",
        "description": "`BITS` fija el modo para el que NASM codifica las instrucciones. En modo de 64 bits, `DEFAULT REL` selecciona por defecto direccionamiento relativo a `RIP` para referencias de memoria sin registros como `[dato]`."
      },
      {
        "id": "lenguajes/asm/sintaxis/global-extern",
        "label": "global y extern",
        "description": "`global` publica un símbolo definido en este objeto. `extern` declara un símbolo cuya definición aportará otro objeto o biblioteca al enlazar."
      },
      {
        "id": "lenguajes/asm/sintaxis/secciones",
        "label": "section y punto de entrada",
        "description": "`section` selecciona dónde emite NASM los bytes. En el ejecutable, el enlazador fija la dirección de entrada que el cargador transfiere al programa."
      }
    ]
  },
  {
    "key": "registros",
    "label": "Registros y flags",
    "children": [
      {
        "id": "lenguajes/asm/registros/definicion",
        "label": "Definición",
        "description": "Los registros contienen estado de la CPU. Los de propósito general admiten datos y direcciones, mientras registros como `RIP` y `RFLAGS` describen el flujo de ejecución y su estado."
      },
      {
        "id": "lenguajes/asm/registros/gpr",
        "label": "Registros generales",
        "description": "En modo de 64 bits hay 16 registros generales de 64 bits. Se pueden usar como operandos de tamaño completo o mediante vistas de 32, 16 y 8 bits."
      },
      {
        "id": "lenguajes/asm/registros/subregistros",
        "label": "RAX, EAX, AX, AH y AL",
        "description": "`EAX` y `AX` son los 32 y 16 bits bajos de `RAX`. `AH` y `AL` son los bytes alto y bajo de `AX`, respectivamente."
      },
      {
        "id": "lenguajes/asm/registros/rex",
        "label": "R8–R15 y REX",
        "description": "El prefijo REX amplía la codificación para acceder a registros `R8` a `R15` y, en las instrucciones que lo admiten, seleccionar operandos de 64 bits con `REX.W`."
      },
      {
        "id": "lenguajes/asm/registros/rip-eip",
        "label": "RIP y EIP",
        "description": "`RIP` es el puntero de instrucción de 64 bits. En IA-32, ese papel lo desempeña `EIP` con 32 bits."
      },
      {
        "id": "lenguajes/asm/registros/rsp-rbp",
        "label": "RSP y RBP",
        "description": "`RSP` apunta a la cima de la pila. Una función puede usar `RBP` como referencia estable dentro de su marco."
      },
      {
        "id": "lenguajes/asm/registros/flags",
        "label": "RFLAGS y EFLAGS",
        "description": "`RFLAGS` contiene bits de estado y control. `EFLAGS` designa sus 32 bits bajos, donde viven flags de estado como `CF`, `ZF` y `OF`."
      },
      {
        "id": "lenguajes/asm/registros/carry-overflow",
        "label": "CF y OF",
        "description": "En una suma, `CF` señala un acarreo que excede el ancho del valor sin signo. `OF` señala un resultado que excede el rango con signo del mismo ancho."
      },
      {
        "id": "lenguajes/asm/registros/flags-estado",
        "label": "ZF, SF, PF y AF",
        "description": "En `ADD`, `ZF` indica resultado cero, `SF` refleja el bit de signo, `PF` indica paridad par del byte bajo y `AF` refleja el acarreo entre los bits 3 y 4."
      },
      {
        "id": "lenguajes/asm/registros/segmentos",
        "label": "Registros de segmento",
        "description": "`CS`, `SS`, `DS`, `ES`, `FS` y `GS` contienen selectores de segmento. En el modo de 64 bits se usan bases cero para `CS`, `SS`, `DS` y `ES` al formar direcciones lineales."
      }
    ]
  },
  {
    "key": "memoria",
    "label": "Datos y memoria",
    "children": [
      {
        "id": "lenguajes/asm/memoria/definicion",
        "label": "Definición",
        "description": "La memoria direccionable se organiza en bytes. Una instrucción de acceso combina una dirección con un ancho de lectura o escritura."
      },
      {
        "id": "lenguajes/asm/memoria/secciones-memoria",
        "label": ".text, .data, .rodata y .bss",
        "description": "`.text` contiene código, `.data` datos inicializados modificables, `.rodata` datos de solo lectura y `.bss` espacio de datos que empieza a cero al cargar el programa."
      },
      {
        "id": "lenguajes/asm/memoria/datos-inicializados",
        "label": "DB, DW, DD y DQ",
        "description": "Estas pseudoinstrucciones de NASM emiten datos inicializados. Para cada entero, `DB`, `DW`, `DD` y `DQ` ocupan 1, 2, 4 y 8 bytes, respectivamente."
      },
      {
        "id": "lenguajes/asm/memoria/reserva",
        "label": "RESB, RESW, RESD y RESQ",
        "description": "`RESB`, `RESW`, `RESD` y `RESQ` reservan una cantidad de elementos de 1, 2, 4 y 8 bytes, respectivamente."
      },
      {
        "id": "lenguajes/asm/memoria/constantes",
        "label": "EQU, $ y $$",
        "description": "`EQU` define una constante sin emitir espacio de almacenamiento. `$` representa la posición actual de ensamblado y `$$` el inicio de la sección en curso."
      },
      {
        "id": "lenguajes/asm/memoria/times",
        "label": "TIMES",
        "description": "El prefijo `TIMES` repite una instrucción o pseudoinstrucción el número de veces indicado por una expresión que NASM puede resolver al ensamblar."
      },
      {
        "id": "lenguajes/asm/memoria/alineacion",
        "label": "Alineación",
        "description": "Alinear un dato o instrucción significa situar su dirección en un múltiplo de un tamaño, por ejemplo cuatro u ocho bytes."
      },
      {
        "id": "lenguajes/asm/memoria/permisos",
        "label": "Direcciones virtuales y permisos",
        "description": "Cada proceso usa direcciones virtuales. Los mapeos de memoria registran qué intervalos se pueden leer, escribir o ejecutar."
      },
      {
        "id": "lenguajes/asm/memoria/texto",
        "label": "ASCII, UTF-8 y terminadores",
        "description": "ASCII asigna valores de siete bits a un conjunto básico de caracteres. UTF-8 conserva esos valores y usa secuencias de varios bytes para otros valores Unicode."
      }
    ]
  },
  {
    "key": "transferencia",
    "label": "Transferencia y direccionamiento",
    "children": [
      {
        "id": "lenguajes/asm/transferencia/definicion",
        "label": "Definición",
        "description": "Las instrucciones de transferencia copian datos entre registros y memoria, o cargan un valor inmediato. El modo de direccionamiento indica cómo se calcula la dirección de un operando en memoria."
      },
      {
        "id": "lenguajes/asm/transferencia/mov",
        "label": "MOV",
        "description": "`MOV destino, fuente` copia el valor del operando fuente al destino y conserva los flags de estado."
      },
      {
        "id": "lenguajes/asm/transferencia/movzx",
        "label": "MOVZX",
        "description": "`MOVZX` copia un byte o una palabra a un registro más ancho y rellena con ceros los bits añadidos."
      },
      {
        "id": "lenguajes/asm/transferencia/movsx-movsxd",
        "label": "MOVSX y MOVSXD",
        "description": "`MOVSX` amplía un byte o una palabra replicando su bit de signo. En modo de 64 bits, `MOVSXD` permite ampliar un dword con signo a un registro de 64 bits."
      },
      {
        "id": "lenguajes/asm/transferencia/lea",
        "label": "LEA",
        "description": "`LEA` calcula la dirección efectiva del operando fuente y la escribe en un registro. El cálculo de dirección no lee el dato almacenado allí."
      },
      {
        "id": "lenguajes/asm/transferencia/xchg",
        "label": "XCHG",
        "description": "`XCHG` intercambia los valores de dos operandos del mismo ancho. Permite dos registros o un registro y una ubicación de memoria."
      },
      {
        "id": "lenguajes/asm/transferencia/inmediato-registro",
        "label": "Inmediato y registro",
        "description": "Un inmediato es un valor codificado en la instrucción. Un operando registro toma el valor que tiene ese registro al ejecutar la instrucción."
      },
      {
        "id": "lenguajes/asm/transferencia/indirecto",
        "label": "Indirecto [reg]",
        "description": "Con `[reg]`, el registro proporciona la dirección del acceso a memoria. El otro operando o un prefijo de tamaño determina cuántos bytes se leen o escriben."
      },
      {
        "id": "lenguajes/asm/transferencia/base-indice",
        "label": "Base, índice, escala y desplazamiento",
        "description": "Una dirección efectiva puede sumar una base, un índice multiplicado por 1, 2, 4 u 8 y un desplazamiento constante en bytes."
      },
      {
        "id": "lenguajes/asm/transferencia/rip-relativo",
        "label": "Relativo a RIP",
        "description": "En modo de 64 bits, una referencia relativa a `RIP` suma un desplazamiento con signo de 32 bits a la dirección de la instrucción siguiente."
      },
      {
        "id": "lenguajes/asm/transferencia/tamano-operando",
        "label": "Tamaño de operando",
        "description": "El tamaño de un acceso puede inferirse de un registro como `AL` o `EAX`. Cuando una escritura a memoria tiene como fuente solo un inmediato, especifica un ancho aceptado por la instrucción."
      }
    ]
  }
];
