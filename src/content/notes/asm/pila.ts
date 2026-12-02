// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/pila/definicion",
    "remember": "El último valor agregado es el primero que se retira. Libera el espacio que reservaste antes de regresar.",
    "examples": [
      {
        "id": "asm/pila/definicion/recuperar-orden-lifo",
        "title": "Recuperar dos valores en orden inverso",
        "instructions": "Apilar 7 y 11, retirarlos e inspeccionar si se recuperó la cima inicial.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    push 7\n    push 11\n    pop rbx\n    pop rax\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rbx' \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d ($rsp - $r12)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RBX = 11`, `RAX = 7` y `RSP - R12 = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/push",
    "remember": "La pila crece hacia direcciones menores. `push rax` hace que `[rsp]` contenga los ocho bytes del registro.",
    "note": "Para un inmediato pequeño como `7`, el valor se extiende con signo al ancho del dato apilado. `PUSH` conserva los flags.",
    "examples": [
      {
        "id": "asm/pila/push/medir-y-leer-cima",
        "title": "Observar la cima tras apilar RAX",
        "instructions": "Comparar el puntero inicial con la cima después de apilar 42.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    mov eax, 42\n    push rax\nobservar:\n    add rsp, 8\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d ((unsigned long long)$r12 - (unsigned long long)$rsp)' \\\n    -ex 'x/gx $rsp' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`R12 - RSP = 8`. El qword de la cima es `0x000000000000002a`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/pop",
    "remember": "`pop rax` consume ocho bytes de la pila en modo de 64 bits.",
    "note": "`POP` conserva los flags. Un valor previamente apilado es válido para recuperar con el mismo ancho.",
    "examples": [
      {
        "id": "asm/pila/pop/retirar-qword",
        "title": "Recuperar un qword y comprobar RSP",
        "instructions": "Retirar el valor que acaba de apilarse y comparar con el puntero inicial.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    push 7\n    pop rax\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d ($rsp - $r12)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RAX = 7` y `RSP - R12 = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/call",
    "remember": "En la ABI System V AMD64, la pila debe estar alineada a 16 bytes justo antes de una llamada ordinaria.",
    "note": "Al entrar a la subrutina, `CALL` ya reservó ocho bytes para el retorno. La función exterior vuelve a alinear la pila antes de llamar a la interior. `CALL` conserva los flags.",
    "examples": [
      {
        "id": "asm/pila/call/llamadas-anidadas",
        "title": "Encadenar dos llamadas y mantener la pila alineada",
        "instructions": "Llamar a una rutina que delega en otra, sumar uno y regresar al punto de observación.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    call exterior\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nexterior:\n    sub rsp, 8\n    call interior\n    add rsp, 8\n    add eax, 1\n    ret\ninterior:\n    mov r11, rsp\n    and r11d, 15\n    mov eax, 41\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d ($rsp - $r12)' \\\n    -ex 'p/d $r11' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 42` y `RSP - R12 = 0` al volver. `R11 = 8` guarda el residuo de `RSP` módulo 16 al entrar a la función interior.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/ret",
    "remember": "Antes de `RET`, restaura `RSP` a la posición donde quedó guardada su dirección de retorno.",
    "note": "El ejemplo usa `RET` sin inmediato. Conserva los flags y devuelve el valor de la subrutina en `EAX` según el contrato del ejemplo.",
    "examples": [
      {
        "id": "asm/pila/ret/volver-al-sitio-de-llamada",
        "title": "Comparar la dirección guardada con el destino del retorno",
        "instructions": "Copiar la dirección de retorno a un registro y compararla con `RIP` al regresar.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    call valor\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nvalor:\n    mov r10, [rsp]\n    mov eax, 42\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ((unsigned long long)$rsp - (unsigned long long)$r12)' \\\n    -ex 'p/x ((unsigned long long)$r10 - (unsigned long long)$rip)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 42`, `RSP - R12 = 0` y `R10 - RIP = 0`. La instrucción pendiente es la que sigue al `CALL`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/stack-frame",
    "remember": "Reserva primero los bytes que vas a usar. Recupera `RBP` y `RSP` al terminar.",
    "note": "El ejemplo crea el marco explícitamente con `push rbp`, `mov rbp, rsp` y una reserva de 16 bytes. Dos dwords se mantienen dentro de ese espacio.",
    "examples": [
      {
        "id": "asm/pila/stack-frame/sumar-dwords-locales",
        "title": "Sumar dos variables locales en un marco explícito",
        "instructions": "Guardar dos dwords dentro del marco y verificar los punteros al volver al llamador.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    mov r13, rbp\n    call suma_local\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nsuma_local:\n    push rbp\n    mov rbp, rsp\n    sub rsp, 16\n    mov dword [rbp - 4], 7\n    mov dword [rbp - 8], 35\n    mov eax, [rbp - 4]\n    add eax, [rbp - 8]\n    mov rsp, rbp\n    pop rbp\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d ($rsp - $r12)' \\\n    -ex 'p/d ($rbp - $r13)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 42`. Tanto `RSP - R12` como `RBP - R13` quedan en cero.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/enter-leave",
    "remember": "`LEAVE` deshace el marco. `RET` usa después la dirección que guardó el llamador.",
    "note": "El ejemplo usa `enter 16, 0`. Ambas instrucciones conservan los flags.",
    "examples": [
      {
        "id": "asm/pila/enter-leave/marco-con-enter",
        "title": "Reservar espacio con ENTER y recuperarlo con LEAVE",
        "instructions": "Guardar un dword local y comprobar el valor y los punteros después de `LEAVE` y `RET`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    mov r13, rbp\n    call valor_local\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nvalor_local:\n    enter 16, 0\n    mov dword [rbp - 4], 42\n    mov eax, [rbp - 4]\n    leave\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d ($rsp - $r12)' \\\n    -ex 'p/d ($rbp - $r13)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 42`, `RSP - R12 = 0` y `RBP - R13 = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/guardar-registros",
    "remember": "En System V AMD64, el llamador puede contar con `RBX`, `RBP` y `R12` a `R15` conservados. Además recupera el valor de `RSP`.",
    "note": "En este ejemplo `RBX` sirve de temporal dentro de la función y `EAX` lleva el resultado.",
    "examples": [
      {
        "id": "asm/pila/guardar-registros/conservar-rbx",
        "title": "Usar RBX y devolverlo con su valor anterior",
        "instructions": "Guardar `RBX` en la pila y comprobar que el llamador ve su valor original junto al resultado.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    mov ebx, 7\n    call calcular\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\ncalcular:\n    push rbx\n    mov ebx, 42\n    mov eax, ebx\n    pop rbx\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $ebx' \\\n    -ex 'p/d ($rsp - $r12)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 42`, `RBX = 7` y `RSP - R12 = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/pila/recursion",
    "remember": "Define un caso base alcanzable. Conserva los datos de cada nivel hasta que vuelva su llamada hija.",
    "note": "El argumento es un entero sin signo en `EDI`. El programa prueba 0 y 5, cuyos factoriales caben en el resultado de 32 bits. Guardar `RBX` también alinea `RSP` antes de la llamada recursiva.",
    "related": [
      "lenguajes/asm/pila/call",
      "lenguajes/asm/pila/ret"
    ],
    "examples": [
      {
        "id": "asm/pila/recursion/factorial-acotado",
        "title": "Calcular factorial con caso base y retorno equilibrado",
        "instructions": "Invocar el caso base y una cadena breve de llamadas, y observar ambos resultados, `RBX` y la pila.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    mov ebx, 77\n    xor edi, edi\n    call factorial\n    mov r13d, eax\n    mov edi, 5\n    call factorial\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nfactorial:\n    cmp edi, 1\n    jbe .base\n    push rbx\n    mov ebx, edi\n    dec edi\n    call factorial\n    imul eax, ebx\n    pop rbx\n    ret\n.base:\n    mov eax, 1\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $r13' \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $ebx' \\\n    -ex 'p/d ($rsp - $r12)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`0! = 1` en `R13` y `5! = 120` en `EAX`. `RBX = 77` y `RSP - R12 = 0` después de ambas llamadas.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
