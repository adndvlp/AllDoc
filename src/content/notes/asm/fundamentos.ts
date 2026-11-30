// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/fundamentos/definicion",
    "remember": "NASM convierte el texto en bytes. La CPU ejecuta los bytes de las instrucciones.",
    "examples": [
      {
        "id": "asm/fundamentos/definicion/estado-de-proceso",
        "title": "Terminar un proceso con un estado conocido",
        "instructions": "Identificar las instrucciones que cargan los argumentos de una llamada y la instrucción que la solicita.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov edi, 7\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado de salida: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 7.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/fundamentos/cpu-isa",
    "remember": "El mnemónico indica la operación. Los operandos también influyen en su codificación.",
    "examples": [
      {
        "id": "asm/fundamentos/cpu-isa/bytes-mov-ret",
        "title": "Inspeccionar los bytes de dos instrucciones",
        "instructions": "Ver la codificación de `mov eax, 42` y `ret` en un archivo de bytes.",
        "code": "bits 64\nmov eax, 42\nret",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`b8 2a 00 00 00 c3`. Los primeros cinco bytes codifican `mov eax, 42` y `c3` codifica `ret`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/fundamentos/arquitecturas",
    "remember": "Confirma la arquitectura del objeto y la ABI del programa antes de enlazar o ejecutar.",
    "note": "`EAX` y este par de instrucciones existen en ambos perfiles. NASM selecciona el modo de codificación predeterminado a partir del formato ELF.",
    "examples": [
      {
        "id": "asm/fundamentos/arquitecturas/comparar-clases-elf",
        "title": "Obtener dos objetos de la misma fuente",
        "instructions": "Comparar la clase y arquitectura de dos objetos ensamblados para perfiles distintos.",
        "code": "section .text\nglobal valor\nvalor:\n    mov eax, 42\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf32 main.asm -o ia32.o &&\n  nasm -f elf64 main.asm -o x64.o &&\n  readelf -h ia32.o x64.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`ia32.o` indica `ELF32` e `Intel 80386`. `x64.o` indica `ELF64` y `Advanced Micro Devices X86-64` con la salida de GNU readelf en inglés.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/fundamentos/modos",
    "remember": "En Linux x86-64 un programa de usuario solicita servicios del kernel con `syscall` y la ABI de Linux.",
    "note": "El modo largo incluye el modo de 64 bits y el de compatibilidad. En Linux, el código de usuario suele ejecutarse en nivel 3 y el kernel en nivel 0.",
    "examples": [
      {
        "id": "asm/fundamentos/modos/salida-desde-usuario",
        "title": "Solicitar al kernel terminar el proceso",
        "instructions": "Llamar a `exit` desde un ejecutable de usuario de Linux x86-64.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o && ld -m elf_x86_64 -o main main.o && ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 0. La llamada `exit` finaliza el proceso de este ejemplo.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/fundamentos/bases",
    "remember": "Dos dígitos hexadecimales representan un byte. `00101010` en binario equivale a `2a` en hexadecimal.",
    "examples": [
      {
        "id": "asm/fundamentos/bases/tres-literales-mismo-byte",
        "title": "Guardar 42 escrito en tres bases",
        "instructions": "Ensamblar tres literales equivalentes y comprobar los bytes que producen.",
        "code": "db 0b00101010, 0x2A, 42",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`2a 2a 2a`. Cada expresión genera un byte con el mismo valor.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/fundamentos/tamanos",
    "remember": "`DB`, `DW`, `DD` y `DQ` emiten 1, 2, 4 y 8 bytes por valor entero, respectivamente.",
    "examples": [
      {
        "id": "asm/fundamentos/tamanos/sumar-tamanos",
        "title": "Medir cuatro tamaños de dato",
        "instructions": "Emitir el valor 1 en cada ancho y medir cuántos bytes ocupa el conjunto.",
        "code": "db 1\ndw 1\ndd 1\ndq 1",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && wc -c < main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`15` bytes en total.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/fundamentos/enteros",
    "remember": "Los bits de `0xff` se leen como 255 sin signo y como −1 con signo en 8 bits.",
    "examples": [
      {
        "id": "asm/fundamentos/enteros/mismo-patron-ff",
        "title": "Comparar el patrón de −1 con el de 255",
        "instructions": "Ensamblar las dos interpretaciones de un byte y comparar su representación.",
        "code": "db -1, 255",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`ff ff`. Ambas expresiones generan el mismo patrón de 8 bits.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/fundamentos/little-endian",
    "remember": "El valor hexadecimal `0x12345678` aparece en memoria como `78 56 34 12` al leer direcciones ascendentes.",
    "examples": [
      {
        "id": "asm/fundamentos/little-endian/orden-dword",
        "title": "Leer los bytes de un dword",
        "instructions": "Ensamblar un dato de 32 bits y observar el orden de sus cuatro bytes.",
        "code": "dd 0x12345678",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`78 56 34 12` del primer byte al último.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
