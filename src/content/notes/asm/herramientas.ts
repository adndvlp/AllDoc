// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/herramientas/definicion",
    "remember": "Guarda por separado la fuente `main.asm`, el objeto `main.o` y el ejecutable `main`.",
    "examples": [
      {
        "id": "asm/herramientas/definicion/objeto-y-ejecutable",
        "title": "Distinguir el objeto del ejecutable",
        "instructions": "Construir ambos archivos y comparar su tipo en el encabezado ELF.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  readelf -h main.o main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El encabezado de `main.o` identifica un objeto reubicable (`REL`) y el de `main` un ejecutable (`EXEC`).",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/herramientas/instalacion",
    "remember": "Registra `uname -m`, `nasm -v` y `ld --version` cuando compartas un resultado.",
    "note": "En Debian o Ubuntu usa los comandos del ejemplo. En Windows x86-64 puedes usar WSL con una distribución Linux x86-64. En macOS prepara una máquina virtual o emulador con Linux x86-64 para ejecutar estos ELF.",
    "examples": [
      {
        "id": "asm/herramientas/instalacion/instalar-y-comprobar",
        "title": "Preparar las herramientas y ensamblar un archivo mínimo",
        "instructions": "Comprobar las versiones instaladas y que NASM acepta una fuente en formato ELF64.",
        "code": "section .text\n    nop",
        "filename": "main.asm",
        "commands": "sudo apt update &&\n  sudo apt install nasm binutils gdb &&\n  uname -m && nasm -v && ld --version && gdb --version &&\n  nasm -f elf64 main.asm -o main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`uname -m` muestra `x86_64`, las herramientas imprimen sus versiones y NASM genera `main.o`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/herramientas/nasm",
    "remember": "Usa `-f elf64` para un objeto de Linux x86-64 y `-l` para obtener un listado con bytes y líneas de fuente.",
    "examples": [
      {
        "id": "asm/herramientas/nasm/listado-nasm",
        "title": "Generar un listado con los opcodes",
        "instructions": "Relacionar dos líneas de código con sus bytes de instrucción en `main.lst`.",
        "code": "bits 64\nsection .text\n    mov eax, 42\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -l main.lst main.asm -o main.o && cat main.lst",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El listado muestra `B82A000000` en la línea de `mov eax, 42` y `C3` en la de `ret`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/herramientas/ensamblado-enlace",
    "remember": "Mira las relocaciones del objeto con `readelf -r`. Enlaza con `ld -m elf_x86_64` para este perfil.",
    "examples": [
      {
        "id": "asm/herramientas/ensamblado-enlace/resolver-relocacion-local",
        "title": "Enlazar una referencia a .rodata",
        "instructions": "Inspeccionar la referencia pendiente del objeto y ejecutar el programa enlazado.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\nvalor: dd 9\n\nsection .text\n_start:\n    mov edi, [rel valor]\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  readelf -r main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado de salida: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`readelf` muestra una relocación de `.text` hacia `.rodata`. El ejecutable enlazado termina con estado 9.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/herramientas/primer-programa",
    "remember": "En Linux x86-64, `write` es la llamada 1 y `exit` la 60. El número de llamada va en `EAX`.",
    "note": "`write` usa `RDI` para el descriptor de stdout, `RSI` para la dirección del mensaje y `RDX` para la longitud. Aquí basta escribir en `EDI` y `EDX` porque los valores son pequeños y esas escrituras ponen a cero la mitad alta. `exit` usa el estado que se carga en `EDI`. El ejemplo supone que la escritura breve termina correctamente.",
    "examples": [
      {
        "id": "asm/herramientas/primer-programa/hola-asm-elf64",
        "title": "Imprimir Hola, ASM",
        "instructions": "Ensamblar, enlazar y ejecutar un saludo de Linux x86-64 sin biblioteca C.",
        "code": "bits 64\ndefault rel\nglobal _start\n\nsection .rodata\n    msg db 'Hola, ASM', 10\n    len equ $ - msg\n\nsection .text\n_start:\n    mov eax, 1\n    mov edi, 1\n    lea rsi, [rel msg]\n    mov edx, len\n    syscall\n\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`Hola, ASM` seguido de un salto de línea en stdout y estado de salida 0.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/asm/herramientas/gdb",
    "remember": "`si` avanza una instrucción y `p/x $edi` muestra `EDI` en hexadecimal.",
    "examples": [
      {
        "id": "asm/herramientas/gdb/paso-y-registro",
        "title": "Inspeccionar el registro después de una instrucción",
        "instructions": "Detenerse en `_start`, ejecutar `mov edi, 42` y leer el registro actualizado.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov edi, 42\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'break _start' -ex run -ex si -ex 'p/x $edi' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "GDB se detiene en `_start`. Después de `si`, `p/x $edi` muestra `0x2a`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/herramientas/inspeccion",
    "remember": "Usa `objdump -d -M intel` para ver mnemónicos y `readelf -h -S` para identificar el formato y las secciones.",
    "examples": [
      {
        "id": "asm/herramientas/inspeccion/leer-elf-y-desensamblar",
        "title": "Leer el encabezado y desensamblar .text",
        "instructions": "Confirmar el formato ELF64 y recuperar las instrucciones de un objeto.",
        "code": "section .text\nglobal valor\nvalor:\n    mov eax, 42\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  readelf -h -S main.o &&\n  objdump -d -M intel main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El encabezado muestra `ELF64`, la tabla incluye `.text` y el desensamblado contiene `mov eax,0x2a` y `ret`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/herramientas/diagnosticos",
    "remember": "Empieza por el primer error y confirma si lo emitió `nasm`, `ld` o el programa.",
    "note": "En este caso define `dato` en una sección y vuelve a ensamblar. Para un símbolo de otro objeto declara `extern` y pasa el objeto que lo define al enlazador.",
    "examples": [
      {
        "id": "asm/herramientas/diagnosticos/simbolo-no-definido",
        "title": "Identificar un símbolo que falta",
        "instructions": "Reconocer el archivo, la línea y el símbolo que el ensamblador no puede resolver.",
        "code": "bits 64\nsection .text\n    mov eax, [rel dato]",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "error-ensamblado",
        "textOutput": "NASM devuelve un estado distinto de 0 e identifica `dato` como símbolo sin definición en la línea 3.",
        "resultLabel": "Ver diagnóstico de ensamblado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
