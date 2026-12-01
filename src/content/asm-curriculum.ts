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
  },
  {
    "key": "aritmetica",
    "label": "Aritmética entera",
    "children": [
      {
        "id": "lenguajes/asm/aritmetica/definicion",
        "label": "Definición",
        "description": "La aritmética entera opera con un ancho fijo. Un resultado grande queda reducido a los bits que caben en el destino, y los flags permiten interpretar algunos desbordamientos."
      },
      {
        "id": "lenguajes/asm/aritmetica/add",
        "label": "ADD",
        "description": "`ADD destino, fuente` suma ambos operandos y escribe la suma en el destino con el ancho de la instrucción."
      },
      {
        "id": "lenguajes/asm/aritmetica/adc",
        "label": "ADC",
        "description": "`ADC destino, fuente` suma el destino, la fuente y el `CF` de entrada antes de guardar el resultado."
      },
      {
        "id": "lenguajes/asm/aritmetica/sub",
        "label": "SUB",
        "description": "`SUB destino, fuente` resta la fuente al destino y almacena el resultado en el destino."
      },
      {
        "id": "lenguajes/asm/aritmetica/sbb",
        "label": "SBB",
        "description": "`SBB destino, fuente` resta al destino la fuente y el `CF` de entrada."
      },
      {
        "id": "lenguajes/asm/aritmetica/inc-dec",
        "label": "INC y DEC",
        "description": "`INC` incrementa un registro o una ubicación de memoria en uno. `DEC` la decrementa en uno."
      },
      {
        "id": "lenguajes/asm/aritmetica/neg",
        "label": "NEG",
        "description": "`NEG` resta el operando de cero y guarda en el mismo sitio el opuesto en complemento a dos."
      },
      {
        "id": "lenguajes/asm/aritmetica/mul",
        "label": "MUL",
        "description": "`MUL` multiplica sin signo un operando explícito por el acumulador implícito y entrega un producto de ancho doble."
      },
      {
        "id": "lenguajes/asm/aritmetica/imul",
        "label": "IMUL",
        "description": "`IMUL` multiplica con signo. La forma de un operando conserva un producto de ancho doble. Las formas de dos y tres operandos escriben la parte baja en el destino."
      },
      {
        "id": "lenguajes/asm/aritmetica/div",
        "label": "DIV",
        "description": "`DIV` divide sin signo un dividendo implícito de ancho doble por un divisor de registro o memoria."
      },
      {
        "id": "lenguajes/asm/aritmetica/idiv",
        "label": "IDIV",
        "description": "`IDIV` divide con signo un dividendo de ancho doble. El cociente se trunca hacia cero y el resto tiene el signo del dividendo cuando es distinto de cero."
      },
      {
        "id": "lenguajes/asm/aritmetica/extension-acumulador",
        "label": "CBW, CWDE y CDQE",
        "description": "`CBW` extiende el signo de `AL` a `AX`. `CWDE` lo extiende de `AX` a `EAX` y `CDQE`, de `EAX` a `RAX`."
      },
      {
        "id": "lenguajes/asm/aritmetica/extension-dividendo",
        "label": "CWD, CDQ y CQO",
        "description": "`CWD`, `CDQ` y `CQO` copian el signo del acumulador a la mitad alta de `DX:AX`, `EDX:EAX` o `RDX:RAX`, según el ancho."
      },
      {
        "id": "lenguajes/asm/aritmetica/multiprecision",
        "label": "Aritmética multiprecisión",
        "description": "Un entero de más de 64 bits puede repartirse en palabras de 64 bits. Suma o resta desde la parte menos significativa y propaga el acarreo o préstamo a la siguiente."
      }
    ]
  },
  {
    "key": "bits",
    "label": "Operaciones de bits",
    "children": [
      {
        "id": "lenguajes/asm/bits/definicion",
        "label": "Definición",
        "description": "Las operaciones de bits tratan un valor como un conjunto de posiciones binarias. Permiten elegir, combinar, invertir o mover bits dentro de un ancho."
      },
      {
        "id": "lenguajes/asm/bits/and",
        "label": "AND",
        "description": "`AND` produce un 1 en cada posición donde ambos operandos tienen un 1."
      },
      {
        "id": "lenguajes/asm/bits/or",
        "label": "OR",
        "description": "`OR` produce un 1 en cada posición donde al menos uno de los operandos tiene un 1."
      },
      {
        "id": "lenguajes/asm/bits/xor",
        "label": "XOR",
        "description": "`XOR` produce un 1 en las posiciones donde los dos operandos difieren."
      },
      {
        "id": "lenguajes/asm/bits/not",
        "label": "NOT",
        "description": "`NOT` invierte todos los bits del operando y guarda el resultado en el mismo lugar."
      },
      {
        "id": "lenguajes/asm/bits/shl-sal",
        "label": "SHL y SAL",
        "description": "`SHL` y `SAL` desplazan bits a la izquierda y rellenan por la derecha con ceros. Ambos nombres designan la misma operación."
      },
      {
        "id": "lenguajes/asm/bits/shr",
        "label": "SHR",
        "description": "`SHR` desplaza bits a la derecha y rellena con ceros por la izquierda. Sirve para desplazar una cantidad sin signo."
      },
      {
        "id": "lenguajes/asm/bits/sar",
        "label": "SAR",
        "description": "`SAR` desplaza bits a la derecha replicando el bit de signo por la izquierda."
      },
      {
        "id": "lenguajes/asm/bits/rol-ror",
        "label": "ROL y ROR",
        "description": "`ROL` gira a la izquierda y `ROR` gira a la derecha. Los bits que salen por un extremo vuelven por el otro."
      },
      {
        "id": "lenguajes/asm/bits/rcl-rcr",
        "label": "RCL y RCR",
        "description": "`RCL` y `RCR` giran el operando a través del acarreo. `CF` actúa como una posición adicional del conjunto."
      },
      {
        "id": "lenguajes/asm/bits/mascaras",
        "label": "Máscaras",
        "description": "Una máscara selecciona posiciones concretas sobre las que actúa una operación de bits."
      },
      {
        "id": "lenguajes/asm/bits/bt",
        "label": "BT, BTS, BTR y BTC",
        "description": "`BT` copia el bit seleccionado a `CF`. `BTS`, `BTR` y `BTC` también copian su valor anterior y luego lo activan, limpian o alternan, respectivamente."
      },
      {
        "id": "lenguajes/asm/bits/bsf-bsr",
        "label": "BSF y BSR",
        "description": "`BSF` busca el índice del bit en uno menos significativo. `BSR` busca el del más significativo."
      }
    ]
  },
  {
    "key": "control",
    "label": "Comparaciones y control de flujo",
    "children": [
      {
        "id": "lenguajes/asm/control/definicion",
        "label": "Definición",
        "description": "El flujo de ejecución puede avanzar a la instrucción siguiente, saltar a una etiqueta o repetir un bloque según una condición."
      },
      {
        "id": "lenguajes/asm/control/cmp",
        "label": "CMP",
        "description": "`CMP destino, fuente` calcula los flags como si restara la fuente al destino. Ambos operandos conservan sus valores."
      },
      {
        "id": "lenguajes/asm/control/test",
        "label": "TEST",
        "description": "`TEST` fija los flags según el AND de sus operandos y conserva sus valores originales."
      },
      {
        "id": "lenguajes/asm/control/jmp",
        "label": "JMP",
        "description": "`JMP` transfiere incondicionalmente el flujo al destino indicado. En código de usuario es habitual saltar a una etiqueta del mismo segmento."
      },
      {
        "id": "lenguajes/asm/control/jcc-igualdad",
        "label": "Jcc de igualdad",
        "description": "`JE` y `JZ` saltan cuando `ZF=1`. `JNE` y `JNZ` saltan cuando `ZF=0`."
      },
      {
        "id": "lenguajes/asm/control/jcc-signo",
        "label": "Jcc con signo",
        "description": "Para orden con signo tras `CMP`, `JL` comprueba `SF≠OF` y `JGE` comprueba `SF=OF`. `JLE` y `JG` también tienen en cuenta `ZF`."
      },
      {
        "id": "lenguajes/asm/control/jcc-sin-signo",
        "label": "Jcc sin signo",
        "description": "Para orden sin signo tras `CMP`, `JB` usa `CF=1` y `JAE` usa `CF=0`. `JBE` usa `CF=1` o `ZF=1`, y `JA` exige que ambos sean cero."
      },
      {
        "id": "lenguajes/asm/control/jcc-flags",
        "label": "Jcc de flags",
        "description": "Los saltos `JO`, `JC`, `JS` y `JP` consultan directamente `OF`, `CF`, `SF` y `PF`, respectivamente."
      },
      {
        "id": "lenguajes/asm/control/setcc",
        "label": "SETcc",
        "description": "`SETcc` escribe un byte con 1 si se cumple su condición y con 0 en caso contrario. Admite un registro de ocho bits o un byte de memoria."
      },
      {
        "id": "lenguajes/asm/control/cmovcc",
        "label": "CMOVcc",
        "description": "`CMOVcc` lee un operando fuente y lo copia al registro destino si se cumple su condición. La fuente puede ser un registro o memoria."
      },
      {
        "id": "lenguajes/asm/control/loop",
        "label": "LOOP y JRCXZ/JECXZ",
        "description": "En modo de 64 bits, `LOOP` decrementa `RCX` con el tamaño de dirección predeterminado y salta si el contador sigue distinto de cero."
      },
      {
        "id": "lenguajes/asm/control/if-else",
        "label": "if / else",
        "description": "Un `if / else` usa un salto condicional para elegir entre dos bloques y un punto común donde ambos caminos se reúnen."
      },
      {
        "id": "lenguajes/asm/control/while",
        "label": "while y do-while",
        "description": "`while` comprueba la condición antes del cuerpo. `do-while` ejecuta el cuerpo y después comprueba si debe repetirlo."
      },
      {
        "id": "lenguajes/asm/control/for",
        "label": "for",
        "description": "Un bucle `for` combina inicialización, comprobación, cuerpo y actualización de un contador."
      },
      {
        "id": "lenguajes/asm/control/switch",
        "label": "switch y tablas de saltos",
        "description": "Una tabla de saltos asocia índices válidos con destinos. El programa comprueba el índice, lee la entrada y salta a la dirección resultante."
      }
    ]
  },
  {
    "key": "pila",
    "label": "Pila y subrutinas",
    "children": [
      {
        "id": "lenguajes/asm/pila/definicion",
        "label": "Definición",
        "description": "La pila guarda datos temporales y direcciones de retorno en orden LIFO. En modo de 64 bits, `RSP` señala la cima."
      },
      {
        "id": "lenguajes/asm/pila/push",
        "label": "PUSH",
        "description": "`PUSH` reduce el puntero de pila y guarda el valor en la nueva cima. Con un registro de 64 bits usa ocho bytes."
      },
      {
        "id": "lenguajes/asm/pila/pop",
        "label": "POP",
        "description": "`POP` a un registro general como `RAX` lee el dato de la cima, lo copia al destino y avanza el puntero de pila según el ancho."
      },
      {
        "id": "lenguajes/asm/pila/call",
        "label": "CALL",
        "description": "Una llamada cercana con `CALL` guarda en la pila la dirección de la instrucción siguiente y transfiere el control a la subrutina."
      },
      {
        "id": "lenguajes/asm/pila/ret",
        "label": "RET",
        "description": "El retorno cercano con `RET` retira de la pila la dirección guardada por `CALL` y reanuda la ejecución en esa dirección."
      },
      {
        "id": "lenguajes/asm/pila/stack-frame",
        "label": "Frame y variables locales",
        "description": "Un marco de pila puede usar `RBP` como referencia estable mientras `RSP` cambia. Las variables locales reservadas por la función se alcanzan por desplazamientos."
      },
      {
        "id": "lenguajes/asm/pila/enter-leave",
        "label": "ENTER y LEAVE",
        "description": "Con nivel de anidación cero, `ENTER` guarda `RBP`, fija la base del marco y reserva espacio local. `LEAVE` restaura la cima a partir de `RBP` y recupera el `RBP` guardado."
      },
      {
        "id": "lenguajes/asm/pila/guardar-registros",
        "label": "Guardado de registros",
        "description": "Un contrato de llamada define qué registros conserva la función. Si una rutina modifica un registro que debe preservar, guarda su valor y lo restaura antes de volver."
      },
      {
        "id": "lenguajes/asm/pila/recursion",
        "label": "Recursión",
        "description": "Una subrutina recursiva resuelve un caso directamente y se llama a sí misma con un problema más pequeño en los demás casos."
      }
    ]
  },
  {
    "key": "estructuras",
    "label": "Arreglos y estructuras",
    "children": [
      {
        "id": "lenguajes/asm/estructuras/definicion",
        "label": "Definición",
        "description": "Un arreglo guarda elementos de tamaño uniforme. Una estructura agrupa campos con su propio tamaño y desplazamiento."
      },
      {
        "id": "lenguajes/asm/estructuras/punteros",
        "label": "Punteros",
        "description": "Un puntero guarda la dirección de un dato. La instrucción que lo usa determina cuántos bytes se leen o escriben."
      },
      {
        "id": "lenguajes/asm/estructuras/arreglos",
        "label": "Arreglos",
        "description": "En un arreglo contiguo de elementos de tamaño fijo, el elemento i comienza en base + i × tamaño."
      },
      {
        "id": "lenguajes/asm/estructuras/recorrido",
        "label": "Recorrido y reducción",
        "description": "Una reducción recorre un vector y acumula resultados como suma, mínimo y máximo."
      },
      {
        "id": "lenguajes/asm/estructuras/matrices",
        "label": "Matrices",
        "description": "Una matriz contigua en orden por filas guarda todos los elementos de una fila antes de los de la siguiente."
      },
      {
        "id": "lenguajes/asm/estructuras/struc",
        "label": "STRUC y ENDSTRUC",
        "description": "`STRUC` y `ENDSTRUC` definen los desplazamientos y el tamaño de un tipo en NASM. `ISTRUC`, `AT` e `IEND` permiten inicializar una instancia."
      },
      {
        "id": "lenguajes/asm/estructuras/padding",
        "label": "Padding y offsets",
        "description": "El padding es el espacio reservado entre campos o al final de una estructura para satisfacer el diseño de memoria."
      },
      {
        "id": "lenguajes/asm/estructuras/busqueda-ordenacion",
        "label": "Búsqueda y ordenación",
        "description": "La búsqueda lineal comprueba elementos uno a uno. La ordenación por inserción coloca cada elemento en su posición dentro del prefijo ya ordenado."
      },
      {
        "id": "lenguajes/asm/estructuras/limites",
        "label": "Límites y acceso inválido",
        "description": "Una dirección calculada puede caer fuera del arreglo aunque esté en una página accesible. El programa debe validar los índices."
      }
    ]
  },
  {
    "key": "cadenas",
    "label": "Cadenas y bloques de memoria",
    "children": [
      {
        "id": "lenguajes/asm/cadenas/definicion",
        "label": "Definición",
        "description": "Un bloque de memoria tiene una dirección inicial y un tamaño. Una cadena puede añadir una convención de codificación o de terminación."
      },
      {
        "id": "lenguajes/asm/cadenas/longitud",
        "label": "Longitud y terminación",
        "description": "La longitud de una cadena terminada en cero cuenta los bytes anteriores al primer cero. El tamaño del bloque permite limitar la lectura."
      },
      {
        "id": "lenguajes/asm/cadenas/df",
        "label": "DF, CLD y STD",
        "description": "El bit `DF` de `RFLAGS` gobierna la dirección de las instrucciones de cadena. `CLD` lo limpia y `STD` lo activa."
      },
      {
        "id": "lenguajes/asm/cadenas/movs",
        "label": "MOVS",
        "description": "`MOVS` copia un elemento de `[RSI]` a `[RDI]` en los ejemplos x86-64 y ajusta ambos punteros según `DF`."
      },
      {
        "id": "lenguajes/asm/cadenas/lods",
        "label": "LODS",
        "description": "`LODS` carga el elemento de `[RSI]` en el acumulador del ancho indicado y ajusta `RSI` según `DF`."
      },
      {
        "id": "lenguajes/asm/cadenas/stos",
        "label": "STOS",
        "description": "`STOS` escribe el acumulador del ancho indicado en `[RDI]` y ajusta `RDI` según `DF`."
      },
      {
        "id": "lenguajes/asm/cadenas/cmps",
        "label": "CMPS",
        "description": "`CMPS` compara los elementos de `[RSI]` y `[RDI]`, actualiza los flags y ajusta ambos punteros."
      },
      {
        "id": "lenguajes/asm/cadenas/scas",
        "label": "SCAS",
        "description": "`SCAS` compara el acumulador con el elemento de `[RDI]`, actualiza los flags y ajusta `RDI`."
      },
      {
        "id": "lenguajes/asm/cadenas/rep",
        "label": "REP, REPE y REPNE",
        "description": "`REP` repite según la cuenta. En `CMPS` y `SCAS`, `REPE` continúa mientras hay igualdad y `REPNE` mientras hay diferencia."
      },
      {
        "id": "lenguajes/asm/cadenas/solapamiento",
        "label": "Copia y solapamiento",
        "description": "Dos rangos se solapan cuando comparten posiciones de memoria. Una copia correcta conserva los bytes originales del origen para todos los elementos."
      }
    ]
  },
  {
    "key": "entrada-salida",
    "label": "Entrada/salida Linux",
    "children": [
      {
        "id": "lenguajes/asm/entrada-salida/definicion",
        "label": "Definición",
        "description": "La entrada y salida de Linux se hace sobre descriptores, números que identifican recursos abiertos del proceso."
      },
      {
        "id": "lenguajes/asm/entrada-salida/syscall",
        "label": "SYSCALL y ABI Linux",
        "description": "En Linux x86-64, `SYSCALL` entra al kernel con el número de servicio en `EAX` y los argumentos en registros fijos."
      },
      {
        "id": "lenguajes/asm/entrada-salida/write",
        "label": "write",
        "description": "`write` solicita transferir una cantidad de bytes desde un búfer hacia un descriptor abierto."
      },
      {
        "id": "lenguajes/asm/entrada-salida/read",
        "label": "read",
        "description": "`read` intenta llenar un búfer con hasta la cantidad pedida. Devuelve los bytes que leyó, cero al llegar al final en los casos de este ejemplo o un error negativo en la ABI cruda."
      },
      {
        "id": "lenguajes/asm/entrada-salida/exit",
        "label": "exit",
        "description": "La llamada cruda `exit` termina el hilo que la invoca. En este ejecutable de un solo hilo eso termina el proceso."
      },
      {
        "id": "lenguajes/asm/entrada-salida/int-80",
        "label": "int 0x80 en IA-32",
        "description": "El perfil Linux i386 usa `INT 0x80` para estas llamadas con sus números y registros de 32 bits propios de ELF32."
      },
      {
        "id": "lenguajes/asm/entrada-salida/errores",
        "label": "Retornos y errores",
        "description": "Las llamadas crudas de este perfil devuelven los errores de Linux como `-errno` en `RAX`. El significado de un retorno válido depende de la llamada."
      },
      {
        "id": "lenguajes/asm/entrada-salida/entero-texto",
        "label": "Conversión decimal a texto",
        "description": "Para representar un entero en base diez, se obtiene cada cifra del resto de dividir su magnitud por diez."
      },
      {
        "id": "lenguajes/asm/entrada-salida/texto-entero",
        "label": "Texto a entero",
        "description": "Para convertir texto decimal, se valida cada byte y se acumula `magnitud × 10 + cifra` dentro del rango del entero."
      },
      {
        "id": "lenguajes/asm/entrada-salida/archivos",
        "label": "Archivos y descriptores",
        "description": "`openat` obtiene un descriptor, `read` usa ese descriptor y `close` lo libera."
      },
      {
        "id": "lenguajes/asm/entrada-salida/consola",
        "label": "Consola y secuencias ANSI",
        "description": "Las secuencias de control se escriben como bytes. Una terminal compatible interpreta sus efectos visuales."
      }
    ]
  },
  {
    "key": "abi",
    "label": "ABI e interoperabilidad con C",
    "children": [
      {
        "id": "lenguajes/asm/abi/definicion",
        "label": "Definición",
        "description": "Una ABI de funciones fija cómo se pasan los argumentos y resultados, qué registros se preservan y cómo se organiza la pila al cruzar una llamada."
      },
      {
        "id": "lenguajes/asm/abi/sysv-amd64",
        "label": "System V AMD64",
        "description": "System V AMD64 define la convención de funciones y la representación de datos que siguen Linux x86-64 y sus herramientas."
      },
      {
        "id": "lenguajes/asm/abi/registros-abi",
        "label": "Registros caller/callee-saved",
        "description": "Los registros caller-saved pueden cambiar en la llamada. La función llamada debe restaurar los registros callee-saved que modifique."
      },
      {
        "id": "lenguajes/asm/abi/argumentos",
        "label": "Argumentos y retorno",
        "description": "Los argumentos enteros que exceden los seis registros ordinarios de System V AMD64 se pasan en la pila. La dirección de retorno ocupa el primer espacio al entrar al callee."
      },
      {
        "id": "lenguajes/asm/abi/stack-abi",
        "label": "Alineación de pila y red zone",
        "description": "En una llamada ordinaria System V AMD64, `RSP` queda alineado a 16 bytes antes de `CALL` y vale 8 módulo 16 al entrar en la función."
      },
      {
        "id": "lenguajes/asm/abi/sysv-i386",
        "label": "System V i386 / cdecl",
        "description": "En la convención cdecl de i386, los argumentos enteros ordinarios se reciben en la pila y un entero de 32 bits se devuelve en `EAX`."
      },
      {
        "id": "lenguajes/asm/abi/asm-desde-c",
        "label": "Funciones ASM desde C",
        "description": "C puede llamar a una función NASM exportada si coinciden su nombre, firma y convención de llamada."
      },
      {
        "id": "lenguajes/asm/abi/c-desde-asm",
        "label": "C desde ASM",
        "description": "Una función NASM puede invocar una función escrita en C si prepara los argumentos y la pila como establece la ABI."
      },
      {
        "id": "lenguajes/asm/abi/variadicas",
        "label": "printf y funciones variádicas",
        "description": "Al llamar a una función variádica en System V AMD64, `AL` indica una cota superior del número de registros vectoriales usados por los argumentos, entre 0 y 8."
      },
      {
        "id": "lenguajes/asm/abi/gcc-s",
        "label": "Ensamblado de C con gcc",
        "description": "`gcc -S` detiene la compilación después de generar el archivo de ensamblado. El resultado muestra cómo implementa el compilador la ABI de la máquina elegida."
      },
      {
        "id": "lenguajes/asm/abi/ms-x64",
        "label": "ABI Microsoft x64",
        "description": "Microsoft x64 pasa los cuatro primeros argumentos enteros en RCX, RDX, R8 y R9. El llamador reserva 32 bytes para que la función pueda guardar esos argumentos. Los enteros de retorno usan RAX."
      },
      {
        "id": "lenguajes/asm/abi/cpp",
        "label": "Enlace con C++ y extern C",
        "description": "C++ puede codificar la firma en el nombre de enlace. extern \"C\" usa enlace de lenguaje C para la función declarada y permite que ASM la encuentre por el símbolo esperado."
      }
    ]
  },
  {
    "key": "modulos",
    "label": "Preprocesador y módulos",
    "children": [
      {
        "id": "lenguajes/asm/modulos/definicion",
        "label": "Definición",
        "description": "El preprocesador de NASM transforma el texto antes de que el ensamblador genere un objeto. El enlazador combina objetos y resuelve referencias entre ellos."
      },
      {
        "id": "lenguajes/asm/modulos/define-assign",
        "label": "%define y %assign",
        "description": "%define guarda una sustitución de texto, que puede contener registros o expresiones. %assign evalúa una expresión numérica en el momento de la asignación."
      },
      {
        "id": "lenguajes/asm/modulos/macro",
        "label": "%macro y %endmacro",
        "description": "%macro define un bloque de texto parametrizado. Cada llamada al bloque inserta las instrucciones resultantes en el punto de expansión."
      },
      {
        "id": "lenguajes/asm/modulos/condicional-repeticion",
        "label": "%if y %rep",
        "description": "%if selecciona texto según una condición evaluada por NASM. %rep duplica texto una cantidad conocida durante el preprocesamiento."
      },
      {
        "id": "lenguajes/asm/modulos/include",
        "label": "%include",
        "description": "%include inserta el texto de otro archivo. La opción -I añade un directorio de búsqueda y una guarda protege las definiciones frente a inclusiones repetidas."
      },
      {
        "id": "lenguajes/asm/modulos/etiquetas-macro",
        "label": "Etiquetas locales de macro",
        "description": "NASM sustituye cada etiqueta %% por un símbolo exclusivo de la expansión de esa macro. Los saltos de cada expansión conservan su destino propio."
      },
      {
        "id": "lenguajes/asm/modulos/objetos",
        "label": "Objetos y símbolos",
        "description": "Un objeto ELF conserva símbolos definidos, referencias externas y reubicaciones. global exporta una definición y extern declara un símbolo que aporta otra unidad."
      },
      {
        "id": "lenguajes/asm/modulos/relocaciones",
        "label": "Relocaciones y PIE",
        "description": "Una reubicación permite al enlazador ajustar una referencia pendiente. Las referencias relativas a RIP sirven para código que puede cargarse en distintas direcciones."
      },
      {
        "id": "lenguajes/asm/modulos/bibliotecas",
        "label": "Bibliotecas y Makefile",
        "description": "Una biblioteca estática agrupa objetos en un archivo .a. El enlazador extrae las definiciones necesarias. Make reconstruye los objetos cuyas fuentes o includes cambiaron."
      }
    ]
  },
  {
    "key": "flotante",
    "label": "Punto flotante",
    "children": [
      {
        "id": "lenguajes/asm/flotante/definicion",
        "label": "Definición",
        "description": "El punto flotante representa valores con signo, exponente y significando en un formato de precisión finita."
      },
      {
        "id": "lenguajes/asm/flotante/ieee-754",
        "label": "IEEE 754",
        "description": "Binary32 usa 32 bits y binary64 usa 64. Cada formato codifica normales, subnormales, ceros con signo, infinitos y NaN."
      },
      {
        "id": "lenguajes/asm/flotante/redondeo",
        "label": "Redondeo, NaN e infinito",
        "description": "El redondeo selecciona un valor representable. NaN expresa un resultado indeterminado y produce una comparación desordenada. Los infinitos se ordenan respecto a los valores finitos."
      },
      {
        "id": "lenguajes/asm/flotante/x87",
        "label": "Pila x87",
        "description": "x87 expone ocho ranuras que se nombran relativas a TOP. FLD apila un valor y las formas que terminan en P pueden retirar ST0."
      },
      {
        "id": "lenguajes/asm/flotante/fld-fstp",
        "label": "FLD y FSTP",
        "description": "FLD convierte un operando de memoria al formato interno y lo apila. FSTP guarda ST0 con el formato de destino y luego lo retira."
      },
      {
        "id": "lenguajes/asm/flotante/aritmetica-x87",
        "label": "FADD, FSUB, FMUL y FDIV",
        "description": "Las operaciones x87 pueden combinar ST0 con otro registro de la pila o con un operando flotante de memoria. Las variantes con P también retiran ST0."
      },
      {
        "id": "lenguajes/asm/flotante/comparar-x87",
        "label": "Comparaciones x87",
        "description": "FCOM y FUCOM escriben condiciones en el estado de x87. FCOMI y FUCOMI fijan ZF, PF y CF directamente. Con un NaN silencioso, FUCOMI obtiene unordered."
      },
      {
        "id": "lenguajes/asm/flotante/xmm",
        "label": "XMM y MOVSS/MOVSD",
        "description": "Cada registro XMM tiene 128 bits. En su forma escalar, MOVSS transfiere 32 bits y MOVSD transfiere 64 bits en la parte baja."
      },
      {
        "id": "lenguajes/asm/flotante/aritmetica-sse",
        "label": "Aritmética escalar SSE",
        "description": "Los sufijos SS y SD seleccionan precisión simple o doble. Los mnemónicos ADD, SUB, MUL y DIV con esos sufijos operan sobre el elemento bajo de XMM."
      },
      {
        "id": "lenguajes/asm/flotante/comparar-sse",
        "label": "UCOMISS y UCOMISD",
        "description": "UCOMISS compara dos valores binary32 y UCOMISD compara binary64. Un NaN silencioso hace que ZF, PF y CF valgan 1."
      },
      {
        "id": "lenguajes/asm/flotante/cvt",
        "label": "Conversiones CVT",
        "description": "CVTSI2SD convierte un entero con signo a binary64. CVTSD2SI usa el modo de redondeo de MXCSR y CVTTSD2SI trunca hacia cero al convertir a entero."
      },
      {
        "id": "lenguajes/asm/flotante/tolerancia",
        "label": "Tolerancia numérica",
        "description": "Una tolerancia expresa el error admisible. Cerca de cero conviene un margen absoluto. Para magnitudes que varían mucho se puede combinar un término absoluto con uno relativo."
      }
    ]
  },
  {
    "key": "simd",
    "label": "SIMD y capacidades",
    "children": [
      {
        "id": "lenguajes/asm/simd/definicion",
        "label": "Definición",
        "description": "SIMD aplica la misma operación a varios elementos de un registro. Cada instrucción define el tipo y el ancho de sus carriles."
      },
      {
        "id": "lenguajes/asm/simd/escalar-vector",
        "label": "Escalar y empaquetado",
        "description": "Una instrucción escalar opera sobre un elemento. Una empaquetada opera sobre varios carriles del mismo ancho."
      },
      {
        "id": "lenguajes/asm/simd/cpuid",
        "label": "CPUID",
        "description": "CPUID devuelve información según la hoja seleccionada en EAX y, en algunas hojas, la subhoja seleccionada en ECX."
      },
      {
        "id": "lenguajes/asm/simd/movdqu-movdqa",
        "label": "MOVDQU y MOVDQA",
        "description": "Ambas instrucciones transfieren 16 bytes. MOVDQA requiere alineación a 16 bytes para su operando de memoria. MOVDQU admite una dirección desalineada."
      },
      {
        "id": "lenguajes/asm/simd/paddd",
        "label": "PADDD",
        "description": "PADDD suma dwords empaquetados de forma independiente. Cada resultado se conserva módulo 2³² y el acarreo de un carril queda fuera del siguiente."
      },
      {
        "id": "lenguajes/asm/simd/logica-simd",
        "label": "PAND, POR y PXOR",
        "description": "Las operaciones lógicas empaquetadas combinan los bits correspondientes en todo el registro. El significado por carril depende del patrón que se use como máscara."
      },
      {
        "id": "lenguajes/asm/simd/avx-avx2",
        "label": "AVX y AVX2",
        "description": "AVX amplía el cálculo flotante vectorial y permite usar YMM. AVX2 añade operaciones enteras empaquetadas de 256 bits. La capacidad de ejecutar ambas depende de CPU y sistema operativo."
      },
      {
        "id": "lenguajes/asm/simd/xgetbv",
        "label": "XGETBV y requisitos del SO",
        "description": "XGETBV con ECX=0 lee XCR0. Para usar YMM, el sistema tiene que gestionar el estado de XMM y YMM, señalados por los bits 1 y 2."
      },
      {
        "id": "lenguajes/asm/simd/colas",
        "label": "Colas y alineación",
        "description": "Un recorrido procesa bloques que caben completos. Los elementos restantes forman una cola y pueden procesarse individualmente."
      }
    ]
  },
  {
    "key": "dialectos",
    "label": "Dialectos y plataformas",
    "children": [
      {
        "id": "lenguajes/asm/dialectos/definicion",
        "label": "Definición",
        "description": "Un dialecto define cómo se escriben instrucciones, operandos y directivas. El formato de objeto organiza las secciones y símbolos, y la ABI define cómo participa el programa en su entorno."
      },
      {
        "id": "lenguajes/asm/dialectos/nasm-gas",
        "label": "NASM frente a GAS Intel",
        "description": "NASM usa el orden destino, fuente. GNU as puede adoptar el mismo orden con .intel_syntax noprefix, con sus propias directivas de secciones y símbolos."
      },
      {
        "id": "lenguajes/asm/dialectos/att",
        "label": "Sintaxis AT&T",
        "description": "AT&T suele escribir fuente antes de destino, usa % ante registros y $ ante valores inmediatos. Los sufijos b, w, l y q indican ancho."
      },
      {
        "id": "lenguajes/asm/dialectos/masm",
        "label": "MASM",
        "description": "MASM es el ensamblador de Microsoft. Para x64 se usa ml64. PROC y ENDP delimitan procedimientos, y PUBLIC hace que el símbolo esté disponible para el enlace."
      },
      {
        "id": "lenguajes/asm/dialectos/formatos",
        "label": "ELF, PE/COFF y Mach-O",
        "description": "ELF, COFF y Mach-O definen disposiciones diferentes para secciones, símbolos y reubicaciones. Windows usa objetos COFF y ejecutables PE. Linux usa ELF y macOS usa Mach-O."
      },
      {
        "id": "lenguajes/asm/dialectos/windows",
        "label": "Windows x64",
        "description": "Windows x64 usa la ABI Microsoft y carga ejecutables PE32+. Las rutinas con marco describen su prólogo para que el sistema pueda deshacer la pila durante el manejo de excepciones."
      },
      {
        "id": "lenguajes/asm/dialectos/linux-i386",
        "label": "Linux i386 y compatibilidad",
        "description": "Un ejecutable i386 usa ELF32 y la convención de llamadas y syscalls de 32 bits. Un kernel Linux x86-64 requiere soporte IA-32 para cargarlo."
      }
    ]
  },
  {
    "key": "sistema",
    "label": "Sistema y diagnóstico avanzado",
    "children": [
      {
        "id": "lenguajes/asm/sistema/definicion",
        "label": "Definición",
        "description": "El procesador distingue niveles de privilegio. Un proceso Linux usa la ABI de llamadas al sistema para solicitar un servicio del kernel."
      },
      {
        "id": "lenguajes/asm/sistema/excepciones",
        "label": "Excepciones e interrupciones",
        "description": "Una excepción es síncrona a una instrucción. Una interrupción externa puede llegar entre instrucciones. Un trap permite que el estado guardado apunte después de la instrucción que lo provocó."
      },
      {
        "id": "lenguajes/asm/sistema/int-iret",
        "label": "INT e IRET",
        "description": "INT solicita la entrada por un vector de la tabla de interrupciones, sujeto a los permisos de la puerta. IRETQ restaura el contexto de retorno de una interrupción en modo de 64 bits."
      },
      {
        "id": "lenguajes/asm/sistema/in-out",
        "label": "IN y OUT",
        "description": "IN lee un puerto de E/S y OUT escribe en un puerto. En modo protegido o largo, IOPL y los permisos de E/S de la tarea condicionan el acceso."
      },
      {
        "id": "lenguajes/asm/sistema/nop-ud2",
        "label": "NOP y UD2",
        "description": "NOP ocupa bytes y avanza el flujo sin cambiar los registros de datos. UD2 genera deliberadamente la excepción de instrucción inválida."
      },
      {
        "id": "lenguajes/asm/sistema/memoria-virtual",
        "label": "Segmentación y paginación",
        "description": "En modo de 64 bits la paginación traduce direcciones lineales y aplica permisos. Las bases de FS y GS conservan usos especiales de segmentación."
      },
      {
        "id": "lenguajes/asm/sistema/fallos",
        "label": "Depuración de fallos",
        "description": "Un fallo de acceso detiene el programa en la instrucción que usó una dirección inválida. GDB permite identificar el operando y el valor del puntero."
      },
      {
        "id": "lenguajes/asm/sistema/optimizacion",
        "label": "Medición y optimización",
        "description": "Una comparación de rendimiento usa entradas equivalentes, verifica el resultado y repite la medición para reducir el ruido."
      }
    ]
  },
  {
    "key": "ejercicios",
    "label": "Ejercicios integradores",
    "children": [
      {
        "id": "lenguajes/asm/ejercicios/definicion",
        "label": "Definición",
        "description": "Un ejercicio integrador combina procesamiento de datos, llamadas entre funciones y comprobaciones de resultados."
      },
      {
        "id": "lenguajes/asm/ejercicios/estadisticas",
        "label": "Estadísticas de un vector",
        "description": "El recorrido obtiene cantidad, suma de 64 bits, mínimo y máximo a partir de enteros con signo de 32 bits."
      },
      {
        "id": "lenguajes/asm/ejercicios/conversor",
        "label": "Conversor de bases",
        "description": "La división entera repetida por una base genera los dígitos desde el menos significativo. Los restos se guardan en orden inverso para construir la salida."
      },
      {
        "id": "lenguajes/asm/ejercicios/ordenacion",
        "label": "Rutina de ordenación interoperable",
        "description": "La ordenación por inserción desplaza los enteros mayores hacia la derecha hasta encontrar el lugar del elemento actual. C pasa un puntero y un conteo según SysV."
      },
      {
        "id": "lenguajes/asm/ejercicios/comparacion",
        "label": "Comparación x86 y x64",
        "description": "En i386 una suma de 64 bits se puede representar con dos palabras de 32 bits. ADD actualiza la parte baja y ADC incorpora su acarreo a la parte alta."
      }
    ]
  }
];
