// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/bits/definicion",
    "remember": "Numera desde cero el bit menos significativo. Fija el ancho antes de interpretar el resultado.",
    "examples": [
      {
        "id": "asm/bits/definicion/extraer-nibble-bajo",
        "title": "Extraer los cuatro bits bajos",
        "instructions": "Aplicar una máscara que conserva las posiciones 0 a 3.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0xae\n    and al, 0x0f\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0x0e`. Los cuatro bits altos quedan a cero.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/and",
    "remember": "Un 1 en la máscara conserva el bit del destino. Un 0 lo limpia.",
    "note": "`AND` limpia `CF` y `OF` y define `SF`, `ZF` y `PF` según el resultado. `AF` queda indefinido.",
    "examples": [
      {
        "id": "asm/bits/and/filtrar-bits",
        "title": "Conservar los bits que coinciden",
        "instructions": "Aplicar `0xaa` a `0xf0` y comprobar los bits restantes y el acarreo.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0xf0\n    stc\n    and al, 0xaa\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0xa0`. La máscara de `CF` y `OF` da cero.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/or",
    "remember": "Un 1 en la máscara activa el bit del destino. Un 0 lo conserva.",
    "note": "`OR` limpia `CF` y `OF`, define `SF`, `ZF` y `PF` según el resultado y deja `AF` indefinido.",
    "examples": [
      {
        "id": "asm/bits/or/activar-dos-bits",
        "title": "Activar los bits cero y dos",
        "instructions": "Combinar `0xa0` con una máscara que añade los bits 0 y 2.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0xa0\n    or al, 0x05\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0xa5` y `CF=0` y `OF=0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/xor",
    "remember": "`xor eax, eax` deja `RAX` a cero en modo de 64 bits.",
    "note": "`XOR` limpia `CF` y `OF`, define `SF`, `ZF` y `PF` según el resultado y deja `AF` indefinido.",
    "examples": [
      {
        "id": "asm/bits/xor/diferencias-y-cero",
        "title": "Comparar dos patrones y limpiar EAX",
        "instructions": "Guardar los bits distintos en EBX y observar RAX después de hacer XOR consigo mismo.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0b0011\n    xor al, 0b0101\n    mov ebx, eax\n    xor eax, eax\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x40)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 0x6`, `RAX = 0` y `ZF=1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/not",
    "remember": "`NOT` conserva los flags. Invertir todos los bits es el complemento a uno.",
    "examples": [
      {
        "id": "asm/bits/not/invertir-byte",
        "title": "Invertir un patrón y observar CF",
        "instructions": "Invertir los bits de 0x55 con un acarreo previamente fijado.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x55\n    stc\n    not al\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0xaa` y `CF=1` se conserva.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/shl-sal",
    "remember": "Con un desplazamiento de 1, `CF` recibe el bit alto que salió y `OF` resulta del XOR entre `CF` y el nuevo bit alto.",
    "note": "El conteo se reduce a sus 5 bits bajos, o 6 si el operando es de 64 bits. Un conteo enmascarado de cero conserva los flags. Para un conteo distinto de cero, `SF`, `ZF` y `PF` dependen del resultado y `AF` queda indefinido. `OF` se define para 1 y `CF` queda indefinido si el conteo alcanza el ancho del destino.",
    "examples": [
      {
        "id": "asm/bits/shl-sal/desplazar-81-a-la-izquierda",
        "title": "Comparar SHL y SAL con un paso",
        "instructions": "Desplazar 0x81 con ambos mnemónicos y leer los flags de la segunda instrucción.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x81\n    mov ebx, eax\n    shl al, 1\n    sal bl, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL` y `BL` quedan en `0x02`. El bit alto que salió deja `CF=1` y el nuevo bit alto cero deja `OF=1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/shr",
    "remember": "Con un desplazamiento de 1, `CF` recibe el bit bajo que salió y `OF` copia el bit alto anterior.",
    "note": "El conteo enmascarado de cero conserva los flags. Para un conteo distinto de cero, `SF`, `ZF` y `PF` dependen del resultado y `AF` queda indefinido. `OF` se define para 1 y `CF` queda indefinido si el conteo alcanza el ancho.",
    "examples": [
      {
        "id": "asm/bits/shr/desplazar-81-a-la-derecha",
        "title": "Desplazar 0x81 sin signo",
        "instructions": "Ver qué bits conserva el resultado cuando el extremo alto se rellena con cero.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x81\n    shr al, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0x40`, `CF=1` y `OF=1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/sar",
    "remember": "Para un negativo, desplazar a la derecha equivale a dividir por una potencia de dos redondeando hacia abajo. `IDIV` trunca hacia cero.",
    "note": "Con un paso, `CF` recibe el bit bajo anterior y `OF` queda en cero. Para conteo distinto de cero, `SF`, `ZF` y `PF` dependen del resultado y `AF` queda indefinido.",
    "examples": [
      {
        "id": "asm/bits/sar/desplazar-negativo",
        "title": "Desplazar -5 sin perder el signo",
        "instructions": "Aplicar `SAR` a un byte con signo y contrastarlo con el truncado de una división.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0xfb\n    sar al, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/d (signed char) $al' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "-5 desplazado un bit da -3, con patrón `0xfd`. `CF=1` y `OF=0`. Dividir -5 entre 2 con `IDIV` daría -2.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/rol-ror",
    "remember": "Con un giro de un paso, `CF` recibe el bit que salió. El valor anterior de `CF` queda fuera del giro.",
    "note": "Las rotaciones dejan `SF`, `ZF`, `AF` y `PF` intactos. `OF` se define para el giro de un paso.",
    "examples": [
      {
        "id": "asm/bits/rol-ror/girar-en-ocho-bits",
        "title": "Girar 0x81 a la izquierda y devolverlo",
        "instructions": "Guardar el resultado intermedio de ROL y aplicar ROR para recuperar el byte inicial.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x81\n    rol al, 1\n    mov ebx, eax\n    pushfq\n    pop r8\n    ror al, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x ($r8 & 1)' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`ROL` da `0x03` con `CF=1` y `ROR` recupera `0x81` con `CF=1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/rcl-rcr",
    "remember": "Con un paso, el `CF` anterior entra por un extremo y el bit que sale se convierte en el nuevo `CF`.",
    "note": "`SF`, `ZF`, `AF` y `PF` se conservan. `OF` se define para un giro de un paso.",
    "examples": [
      {
        "id": "asm/bits/rcl-rcr/girar-con-acarreo",
        "title": "Girar un byte y su acarreo",
        "instructions": "Partir de 0x80 y CF=0. Girar un paso a la izquierda y otro a la derecha.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x80\n    clc\n    rcl al, 1\n    mov ebx, eax\n    pushfq\n    pop r8\n    rcr al, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x ($r8 & 1)' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RCL` deja `AL = 0x00` y `CF=1`. `RCR` recupera `AL = 0x80` y `CF=0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/mascaras",
    "remember": "Limpia una posición con AND y una máscara que tenga cero allí. Actívala con OR o altérnala con XOR usando una máscara que tenga uno allí.",
    "examples": [
      {
        "id": "asm/bits/mascaras/limpiar-activar-alternar",
        "title": "Limpiar, activar y alternar bits",
        "instructions": "Desde 0b1010, limpiar el bit 3, activar el 0 y alternar el 1.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0b1010\n    and al, 0b11110111\n    mov ebx, eax\n    or al, 0b00000001\n    mov ecx, eax\n    xor al, 0b00000010\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rcx' \\\n    -ex 'p/x $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Los tres valores son `0x02` tras AND, `0x03` tras OR y `0x01` tras XOR.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/bt",
    "remember": "`CF` contiene el valor anterior del bit, incluso cuando se modifica el operando.",
    "note": "Aquí el operando es un registro y se usan índices válidos para su ancho. El ejemplo guarda `CF` con `SETC`, que lo copia a un byte.",
    "examples": [
      {
        "id": "asm/bits/bt/leer-bit-anterior",
        "title": "Consultar y modificar bits de EAX",
        "instructions": "Guardar cada valor anterior antes de que otra operación reemplace CF.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0b1010\n    bt eax, 1\n    setc r8b\n    bts eax, 0\n    setc r9b\n    btr eax, 3\n    setc r10b\n    btc eax, 1\n    setc r11b\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x ($r8 & 1)' \\\n    -ex 'p/x ($r9 & 1)' \\\n    -ex 'p/x ($r10 & 1)' \\\n    -ex 'p/x ($r11 & 1)' \\\n    -ex 'p/x $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Los valores de `CF` guardados son `1`, `0`, `1` y `1`, en ese orden. `EAX` queda en `0x1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/bits/bsf-bsr",
    "remember": "Si la fuente es cero, `ZF=1` y el destino queda indefinido. Consulta ZF antes de usar el índice.",
    "note": "Cuando hay algún bit en uno, `ZF=0`. Los otros flags de estado se dejan indefinidos.",
    "examples": [
      {
        "id": "asm/bits/bsf-bsr/buscar-primero-ultimo-y-cero",
        "title": "Buscar extremos de un patrón y detectar el vacío",
        "instructions": "Buscar ambos índices en 0x28 y luego consultar solo ZF al buscar en cero.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x28\n    bsf ebx, eax\n    bsr ecx, eax\n    xor eax, eax\n    bsf edx, eax\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $ebx' \\\n    -ex 'p/d $ecx' \\\n    -ex 'p/x ($eflags & 0x40)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 3`, `ECX = 5` y, tras buscar en cero, `ZF=1`. El ejemplo omite EDX en esa última comprobación.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
