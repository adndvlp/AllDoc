// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/sintaxis/definicion",
    "remember": "Distingue las instrucciones que emiten código, como `mov`, de las directivas que organizan la salida, como `section`.",
    "examples": [
      {
        "id": "asm/sintaxis/definicion/campos-de-una-linea",
        "title": "Leer los campos de una línea NASM",
        "instructions": "Ver una etiqueta, un mnemónico, dos operandos y un comentario en un listado.",
        "code": "section .text\nvalor: mov eax, 42  ; cargar un entero\n       ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -l main.lst main.asm -o main.o && cat main.lst",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El listado conserva `valor:` y el comentario, y muestra `B82A000000` como bytes de la instrucción.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sintaxis/operandos",
    "remember": "En `add eax, 5`, `EAX` recibe la suma. `5` es un inmediato codificado en la instrucción.",
    "examples": [
      {
        "id": "asm/sintaxis/operandos/sumar-a-eax",
        "title": "Sumar un inmediato a un registro",
        "instructions": "Cargar 10, añadir 5 y devolver el contenido de `EAX` como estado del proceso.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov eax, 10\n    add eax, 5\n    mov edi, eax\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado de salida: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 15.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sintaxis/etiquetas",
    "remember": "Pon `:` al declarar una etiqueta para distinguirla de un mnemónico mal escrito. Usa `;` para anotar el código hasta el final de la línea.",
    "examples": [
      {
        "id": "asm/sintaxis/etiquetas/saltar-a-etiqueta-local",
        "title": "Saltar a una etiqueta local",
        "instructions": "Usar `.salir` como destino y comprobar que el salto omite una asignación.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    xor edi, edi\n    jmp .salir    ; continuar en _start.salir\n    mov edi, 99\n.salir:\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o && ld -m elf_x86_64 -o main main.o && ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 0. `jmp .salir` omite la asignación de 99.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sintaxis/literales",
    "remember": "Con `EQU` puedes definir una constante. `$ - mensaje` mide los bytes entre la etiqueta y la posición actual.",
    "examples": [
      {
        "id": "asm/sintaxis/literales/longitud-con-equ",
        "title": "Calcular la longitud de una cadena",
        "instructions": "Emitir el texto y un byte adicional con su longitud calculada por NASM.",
        "code": "mensaje: db 'ASM', 10\nlongitud equ $ - mensaje\ndb longitud",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`41 53 4d 0a 04`. El último byte es 4, que cuenta los tres caracteres ASCII y el salto de línea.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sintaxis/bits-default",
    "remember": "`BITS 64` es una directiva de ensamblado. El modo real de ejecución lo establece el entorno que carga el programa.",
    "note": "Puedes solicitar explícitamente `rel` o `abs` dentro de los corchetes. Las referencias con prefijo de segmento `FS` o `GS` se controlan aparte. `lea` calcula la dirección indicada por el operando.",
    "examples": [
      {
        "id": "asm/sintaxis/bits-default/direccion-rip-por-defecto",
        "title": "Inspeccionar una dirección relativa a RIP",
        "instructions": "Comprobar que `[dato]` usa una referencia relativa a `RIP` con `DEFAULT REL`.",
        "code": "bits 64\ndefault rel\n\nsection .rodata\ndato: dd 7\n\nsection .text\n    lea rax, [dato]\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  objdump -d -M intel main.o && readelf -r main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "La instrucción `lea` usa `rip` como base y el objeto contiene una relocación hacia `.rodata`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sintaxis/global-extern",
    "remember": "Enlaza este objeto con el que define el símbolo externo. Confirma la visibilidad y las referencias con `readelf`.",
    "examples": [
      {
        "id": "asm/sintaxis/global-extern/simbolos-del-objeto",
        "title": "Inspeccionar un símbolo definido y otro pendiente",
        "instructions": "Ver el símbolo global `calcular` y la referencia externa `sumar` antes del enlace.",
        "code": "bits 64\nsection .text\nglobal calcular\nextern sumar\ncalcular:\n    jmp sumar",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o && readelf -s -r main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`calcular` figura como `GLOBAL` en `.text`. `sumar` figura como `UND` y aparece como destino de una relocación.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sintaxis/secciones",
    "remember": "Una etiqueta global puede servir de entrada. `ld -e entrada` la selecciona explícitamente.",
    "note": "`.text` contiene código, `.rodata` datos de solo lectura y `.data` datos inicializados modificables. Los segmentos del ejecutable indican al cargador cómo mapearlos.",
    "examples": [
      {
        "id": "asm/sintaxis/secciones/elegir-entrada",
        "title": "Enlazar con un punto de entrada explícito",
        "instructions": "Seleccionar `entrada`, comprobar el encabezado y ejecutar el binario resultante.",
        "code": "bits 64\nglobal entrada\n\nsection .data\nestado: dd 0\n\nsection .text\nentrada:\n    mov edi, [rel estado]\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -e entrada -o main main.o &&\n  readelf -h -s main && ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "La dirección de entrada del encabezado coincide con el valor del símbolo `entrada`. El programa termina con estado 0.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
