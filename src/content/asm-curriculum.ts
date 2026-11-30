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
      }
    ]
  }
];
