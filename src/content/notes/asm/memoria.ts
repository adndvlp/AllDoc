// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/memoria/definicion",
    "remember": "La misma dirección puede usarse con anchos distintos. El ancho determina cuántos bytes modifica una escritura.",
    "examples": [
      {
        "id": "asm/memoria/definicion/escribir-y-leer-dword",
        "title": "Cambiar un dword y leerlo como bytes",
        "instructions": "Modificar cuatro bytes en `.data` y comparar su interpretación como entero con su orden en memoria.",
        "code": "bits 64\nglobal _start, observar\n\nsection .data\nvalor: dd 7\n\nsection .text\n_start:\n    lea rbx, [rel valor]\n    mov dword [rbx], 42\n    mov eax, [rbx]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $eax' \\\n    -ex 'x/4bx $rbx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0x2a`. Los cuatro bytes desde `RBX` son `2a 00 00 00`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/secciones-memoria",
    "remember": "El objeto describe secciones. El ejecutable describe segmentos con los permisos que usa el cargador.",
    "examples": [
      {
        "id": "asm/memoria/secciones-memoria/inspeccionar-cuatro-secciones",
        "title": "Encontrar las cuatro secciones en un ELF",
        "instructions": "Ensamblar un archivo con código, datos de solo lectura, datos modificables y espacio reservado.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\nmensaje: db \"ASM\", 10\n\nsection .data\nvalor: dd 7\n\nsection .bss\nbuffer: resd 1\n\nsection .text\n_start:\n    mov eax, [rel valor]\n    mov [rel buffer], eax\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o && readelf -SW main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`.text` aparece con `AX`, `.rodata` con `A`, `.data` con `WA` y `.bss` como `NOBITS` con `WA`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/datos-inicializados",
    "remember": "Cada valor ocupa su ancho y se deposita en orden little-endian.",
    "examples": [
      {
        "id": "asm/memoria/datos-inicializados/bytes-de-los-tamanos",
        "title": "Ver juntos los cuatro anchos",
        "instructions": "Emitir un valor distinto por ancho y leer sus bytes en orden.",
        "code": "db 0x12\ndw 0x3456\ndd 0x789abcde\ndq 0x1122334455667788",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Los 15 bytes son `12 56 34 de bc 9a 78 88 77 66 55 44 33 22 11`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/reserva",
    "remember": "El argumento indica el número de elementos. `resd 3` reserva 12 bytes.",
    "examples": [
      {
        "id": "asm/memoria/reserva/medir-bss",
        "title": "Medir una reserva en .bss",
        "instructions": "Inspeccionar el tamaño y tipo de la sección sin escribir un inicializador.",
        "code": "section .bss\nbytes: resb 2\npalabra: resw 1\ndoble: resd 1\ncuadruple: resq 1",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o && readelf -SW main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`.bss` tiene tipo `NOBITS` y tamaño `0x10` (16 bytes). El ELF registra ese espacio sin almacenar en el archivo 16 bytes de inicialización.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/constantes",
    "remember": "`$ - etiqueta` mide desde la etiqueta. `$ - $$` mide desde el comienzo de la sección.",
    "examples": [
      {
        "id": "asm/memoria/constantes/comparar-dolar-y-doble-dolar",
        "title": "Emitir la longitud y el desplazamiento",
        "instructions": "Medir un bloque precedido por un byte extra y comprobar qué distancia calcula cada expresión.",
        "code": "section .text\n    db 0xaa\nbloque: db 1, 2, 3\nlongitud equ $ - bloque\ndesplazamiento equ $ - $$\n    db longitud, desplazamiento",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`aa 01 02 03 03 04`. El bloque ocupa 3 bytes y la posición de medición está en el desplazamiento 4 de la sección.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/times",
    "remember": "`times 3 db 0` agrega tres bytes cero durante el ensamblado.",
    "examples": [
      {
        "id": "asm/memoria/times/repetir-tres-ceros",
        "title": "Insertar tres bytes de relleno",
        "instructions": "Separar dos valores visibles con exactamente tres bytes cero.",
        "code": "db 'A'\ntimes 3 db 0\ndb 'Z'",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`41 00 00 00 5a`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/alineacion",
    "remember": "`align 4, db 0` agrega el relleno necesario para llegar al siguiente desplazamiento múltiplo de cuatro en la sección.",
    "note": "Para que también quede alineada la dirección final, la base que asigna el enlazador debe respetar la alineación de la sección.",
    "examples": [
      {
        "id": "asm/memoria/alineacion/relleno-hasta-frontera",
        "title": "Alinear un byte en una frontera de cuatro",
        "instructions": "Emitir un byte inicial y localizar el siguiente dato a partir de los bytes de relleno.",
        "code": "section .text\n    db 0xaa\n    align 4, db 0\nalineado: db 0xbb",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`aa 00 00 00 bb`. `0xbb` está en el desplazamiento 4.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/permisos",
    "remember": "En Linux, `/proc/PID/maps` muestra los permisos vigentes de los mapeos del proceso.",
    "examples": [
      {
        "id": "asm/memoria/permisos/permisos-de-dos-datos",
        "title": "Relacionar dos símbolos con sus mapeos",
        "instructions": "Comparar la dirección de un dato de solo lectura con la de un dato modificable sin escribir en ninguno.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\nsolo_lectura: dd 7\n\nsection .data\nmodificable: dd 42\n\nsection .text\n_start:\n    lea rax, [rel solo_lectura]\n    lea rbx, [rel modificable]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  readelf -lW main &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x $rbx' \\\n    -ex 'info proc mappings' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Las direcciones en `RAX` y `RBX` caen en mapeos del ejecutable. En el enlace habitual de GNU ld, el primero permite lectura y el segundo permite lectura y escritura.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/memoria/texto",
    "remember": "Cuenta bytes cuando pases una longitud de memoria. El cero final es un byte adicional si usas un terminador.",
    "examples": [
      {
        "id": "asm/memoria/texto/ascii-utf8-y-nul",
        "title": "Guardar A y é con terminador",
        "instructions": "Emitir ambos valores en UTF-8 y separar los bytes del texto del terminador.",
        "code": "db 'A', 0xc3, 0xa9, 0",
        "filename": "main.asm",
        "commands": "nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`41 c3 a9 00`. El texto usa tres bytes. El último byte `00` actúa como terminador.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
