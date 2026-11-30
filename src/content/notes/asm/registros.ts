// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/registros/definicion",
    "remember": "Consulta el valor de un registro después de la instrucción que lo escribe.",
    "examples": [
      {
        "id": "asm/registros/definicion/ver-eax-y-ebx",
        "title": "Seguir dos valores en el depurador",
        "instructions": "Copiar un valor de `EAX` a `EBX` y comprobar que cambiar la copia conserva el original.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 7\n    mov ebx, eax\n    add ebx, 5\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $eax' \\\n    -ex 'p/x $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0x7` y `EBX = 0xc`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/gpr",
    "remember": "Las instrucciones y la ABI pueden reservar usos concretos. `RSP` es el puntero de pila.",
    "note": "Los registros son `RAX`, `RBX`, `RCX`, `RDX`, `RSI`, `RDI`, `RBP`, `RSP` y `R8` a `R15`.",
    "examples": [
      {
        "id": "asm/registros/gpr/resultado-en-r12",
        "title": "Conservar los operandos y calcular en R12",
        "instructions": "Usar `R12` como destino de una suma y observar los tres registros.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov rax, 10\n    mov rbx, 20\n    mov r12, rax\n    add r12, rbx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $r12' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RAX = 0xa`, `RBX = 0x14` y `R12 = 0x1e`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/subregistros",
    "remember": "En modo de 64 bits, escribir `EAX` pone a cero la mitad alta de `RAX`. Escribir `AX`, `AH` o `AL` conserva los bits fuera de la parte escrita.",
    "note": "`AH` tiene una restricción de codificación cuando la instrucción lleva REX.",
    "examples": [
      {
        "id": "asm/registros/subregistros/escribir-subregistros",
        "title": "Comparar las escrituras parciales con EAX",
        "instructions": "Guardar una copia después de escribir `AX`, otra después de escribir `AL` y `AH`, y examinar `RAX` al final.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov rax, 0x1122334455667788\n    mov ax, 0xbbcc\n    mov rbx, rax\n    mov al, 0xaa\n    mov ah, 0x99\n    mov rcx, rax\n    mov eax, 42\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rcx' \\\n    -ex 'p/x $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RBX = 0x112233445566bbcc`, `RCX = 0x11223344556699aa` y `RAX = 0x000000000000002a`. GDB puede omitir los ceros a la izquierda.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/rex",
    "remember": "Las formas `AH`, `BH`, `CH` y `DH` quedan fuera de las codificaciones con REX.",
    "note": "Para pasar del byte de un registro extendido a `AH`, usa dos instrucciones con `AL` de intermediario.",
    "examples": [
      {
        "id": "asm/registros/rex/byte-rex-en-dos-pasos",
        "title": "Mover un byte de R8B a AH",
        "instructions": "Usar `AL` en una instrucción con REX y luego en otra que puede codificar `AH`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r8d, 0x2a\n    xor eax, eax\n    mov al, r8b\n    mov ah, al\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $r8' \\\n    -ex 'p/x $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`R8 = 0x2a` y `RAX = 0x2a2a`. `AH` y `AL` contienen ambos `0x2a`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/rip-eip",
    "remember": "Cuando el depurador se detiene antes de una instrucción, `x/i $rip` muestra la instrucción pendiente.",
    "note": "Para una dirección relativa a `RIP`, la base que usa la CPU es la dirección inmediatamente posterior a la instrucción codificada.",
    "examples": [
      {
        "id": "asm/registros/rip-eip/identificar-proxima-instruccion",
        "title": "Consultar la instrucción que sigue",
        "instructions": "Detenerse en `observar` y desensamblar la instrucción señalada por `RIP`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov edi, 7\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'set disassembly-flavor intel' \\\n    -ex 'x/i $rip' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`x/i $rip` muestra `mov eax,0x3c` con el modo Intel. La dirección concreta depende del enlace y del entorno.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/rsp-rbp",
    "remember": "En modo de 64 bits, `push 7` reserva ocho bytes en la pila y guarda el valor en la nueva cima.",
    "note": "El ejemplo copia la cima inicial a `RBP` para medir el cambio. Un marco de función completo sigue las reglas de la ABI.",
    "examples": [
      {
        "id": "asm/registros/rsp-rbp/medir-push-en-pila",
        "title": "Medir el espacio de un PUSH",
        "instructions": "Inspeccionar la diferencia entre `RBP` y `RSP` y el dato guardado en la cima.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov rbp, rsp\n    push 7\nobservar:\n    add rsp, 8\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d ($rbp - $rsp)' \\\n    -ex 'x/gx $rsp' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RBP - RSP` vale `8` y el qword que muestra `x/gx $rsp` vale `0x0000000000000007`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/flags",
    "remember": "Comprueba los flags que una instrucción define. `MOV` conserva los flags de estado.",
    "examples": [
      {
        "id": "asm/registros/flags/ver-flags-conservados",
        "title": "Leer dos flags después de un MOV",
        "instructions": "Fijar `ZF` y `CF`, copiar un valor con `MOV` y aislar ambos bits en el depurador.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    xor eax, eax\n    stc\n    mov ebx, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x ($eflags & 0x41)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EFLAGS & 0x41` vale `0x41`. Siguen activos `CF` (bit 0) y `ZF` (bit 6).",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/carry-overflow",
    "remember": "El mismo `ADD` produce ambos indicadores. Interpreta el que corresponda al tipo de cálculo.",
    "examples": [
      {
        "id": "asm/registros/carry-overflow/cf-of-en-ocho-bits",
        "title": "Distinguir acarreo y desbordamiento de 8 bits",
        "instructions": "Guardar los flags de dos sumas y leer solo los bits de `CF` y `OF`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov al, 0x7f\n    add al, 1\n    pushfq\n    pop rcx\n    mov al, 0xff\n    add al, 1\n    pushfq\n    pop rdx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x ($rcx & 0x801)' \\\n    -ex 'p/x ($rdx & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`0x7f + 1` produce `CF=0` y `OF=1` (máscara `0x800`). `0xff + 1` produce `CF=1` y `OF=0` (máscara `0x1`).",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/flags-estado",
    "remember": "`PF` mira ocho bits, aunque la operación tenga un ancho mayor.",
    "examples": [
      {
        "id": "asm/registros/flags-estado/mascara-zf-sf-pf-af",
        "title": "Inspeccionar dos patrones de flags",
        "instructions": "Comparar los cuatro bits de estado tras obtener `0x00` y `0x80` en `AL`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov al, 0xff\n    add al, 1\n    pushfq\n    pop rcx\n    mov al, 0x7f\n    add al, 1\n    pushfq\n    pop rdx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x ($rcx & 0xd4)' \\\n    -ex 'p/x ($rdx & 0xd4)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Para `0x00`, `ZF`, `PF` y `AF` están activos (`0x54`). Para `0x80`, están activos `SF` y `AF` (`0x90`).",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/registros/segmentos",
    "remember": "En modo de 64 bits, `FS` y `GS` pueden aportar una base distinta de cero. Linux puede usar `FS` para datos locales al hilo.",
    "note": "El selector y la base son partes distintas del estado de segmentación.",
    "examples": [
      {
        "id": "asm/registros/segmentos/inspeccionar-selectores",
        "title": "Leer los selectores de un proceso de usuario",
        "instructions": "Consultar los registros de segmento del proceso propio desde GDB.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    xor edi, edi\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'info registers cs ss fs gs' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "GDB muestra los selectores `CS`, `SS`, `FS` y `GS`. Los valores dependen del entorno.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
