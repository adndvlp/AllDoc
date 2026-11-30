// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/cadenas/definicion",
    "remember": "El procesador mueve y compara elementos de ancho fijo. El programa decide cómo interpretar los bytes.",
    "note": "Esta cadena usa ASCII y termina en cero. Un bloque binario de longitud conocida puede contener bytes cero en cualquier posición.",
    "examples": [
      {
        "id": "asm/cadenas/definicion/inspeccionar-cadena",
        "title": "Inspeccionar texto y terminador",
        "instructions": "Leer en memoria los seis bytes de AllDoc y el cero final.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    texto db 'AllDoc', 0\n    tamanio equ $ - texto\n\nsection .text\n_start:\n    lea rsi, [rel texto]\n    mov edx, tamanio\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $edx' \\\n    -ex 'x/7bx $rsi' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Los `7` bytes en memoria son `41 6c 6c 44 6f 63 00`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/longitud",
    "remember": "Fija un límite antes de buscar el terminador. En UTF-8, el número de bytes y el de puntos de código pueden diferir.",
    "note": "Cuando `EAX` llega a la capacidad, el bucle se detiene sin leer otro byte. Ese caso indica que el bloque no contenía el terminador esperado.",
    "examples": [
      {
        "id": "asm/cadenas/longitud/contar-bytes-ascii",
        "title": "Contar los bytes de AllDoc",
        "instructions": "Contar bytes hasta el cero, dentro del tamaño declarado.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    texto db 'AllDoc', 0\n    capacidad equ $ - texto\n\nsection .text\n_start:\n    lea rsi, [rel texto]\n    xor eax, eax\n.siguiente:\n    cmp eax, capacidad\n    jae observar\n    cmp byte [rsi + rax], 0\n    je observar\n    inc eax\n    jmp .siguiente\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'x/7bx $rsi' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`6 bytes` útiles y un byte cero adicional.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/cadenas/longitud/contar-bytes-utf8",
        "title": "Contar los bytes de é en UTF-8",
        "instructions": "Contar bytes hasta el cero, dentro del tamaño declarado.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    texto db 0xc3, 0xa9, 0\n    capacidad equ $ - texto\n\nsection .text\n_start:\n    lea rsi, [rel texto]\n    xor eax, eax\n.siguiente:\n    cmp eax, capacidad\n    jae observar\n    cmp byte [rsi + rax], 0\n    je observar\n    inc eax\n    jmp .siguiente\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'x/3bx $rsi' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`2 bytes` útiles para `1 punto de código` (`é`). El tercer byte es cero.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/df",
    "remember": "Con `DF = 0` los punteros avanzan. Con `DF = 1` retroceden, en ambos casos por el ancho del elemento.",
    "note": "La convención System V AMD64 exige `DF = 0` al entrar y salir de una función. Guarda los flags de interés antes de restaurar la dirección ascendente.",
    "examples": [
      {
        "id": "asm/cadenas/df/retroceder-y-restaurar",
        "title": "Leer hacia atrás y restaurar DF",
        "instructions": "Cargar el último byte y comprobar el puntero y el bit de dirección antes y después de CLD.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    bytes db 'AB'\n\nsection .text\n_start:\n    lea r9, [rel bytes]\n    lea rsi, [r9 + 1]\n    std\n    lodsb\n    pushfq\n    pop r8\n    cld\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $al' \\\n    -ex 'p/d ($rsi - $r9)' \\\n    -ex 'p/x ($r8 & 0x400)' \\\n    -ex 'p/x ($eflags & 0x400)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0x42`, el puntero vuelve a la base y `DF` pasa de `1` a `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/movs",
    "remember": "Selecciona el ancho con el sufijo. `MOVSB` mueve un byte y `MOVSQ` mueve ocho.",
    "note": "`REP MOVSB` mueve `RCX` bytes. Prepara el origen, el destino y la cuenta antes de la instrucción.",
    "examples": [
      {
        "id": "asm/cadenas/movs/copiar-tres-bytes",
        "title": "Copiar tres bytes a un bloque aparte",
        "instructions": "Inspeccionar el destino y el desplazamiento de los dos punteros.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    origen db 'ASM'\n\nsection .bss\n    destino resb 3\n\nsection .text\n_start:\n    lea r8, [rel origen]\n    lea r9, [rel destino]\n    mov rsi, r8\n    mov rdi, r9\n    mov ecx, 3\n    cld\n    rep movsb\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/3bx $r9' \\\n    -ex 'p/d ($rsi - $r8)' \\\n    -ex 'p/d ($rdi - $r9)' \\\n    -ex 'p/d $rcx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Bytes en destino `41 53 4d`. Ambos punteros avanzan `3` bytes y `RCX = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/lods",
    "remember": "Con `LODSB`, el byte llega a `AL` y `RSI` cambia una posición.",
    "note": "Si necesitas procesar cada elemento, coloca `LODS` en un bucle. Con `REP LODS`, cada carga reemplaza el valor anterior del acumulador.",
    "examples": [
      {
        "id": "asm/cadenas/lods/cargar-dos-bytes",
        "title": "Leer dos bytes sucesivos",
        "instructions": "Conservar el primer byte antes de que la segunda carga reemplace AL.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    texto db 'AB'\n\nsection .text\n_start:\n    lea r8, [rel texto]\n    mov rsi, r8\n    cld\n    lodsb\n    mov bl, al\n    lodsb\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $bl' \\\n    -ex 'p/x $al' \\\n    -ex 'p/d ($rsi - $r8)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`BL = 0x41`, `AL = 0x42` y `RSI` queda `2` bytes después de la base.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/stos",
    "remember": "Con `REP STOSB`, `AL` se escribe una vez por cada byte de la cuenta.",
    "note": "El espacio reservado en el destino debe cubrir todas las escrituras. Con `DF = 0`, `RDI` acaba justo después del bloque.",
    "examples": [
      {
        "id": "asm/cadenas/stos/rellenar-tres-bytes",
        "title": "Rellenar tres bytes con Z",
        "instructions": "Verificar el relleno y la posición final del puntero.",
        "code": "bits 64\nglobal _start, observar\n\nsection .bss\n    destino resb 3\n\nsection .text\n_start:\n    lea r8, [rel destino]\n    mov rdi, r8\n    mov al, 'Z'\n    mov ecx, 3\n    cld\n    rep stosb\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/3bx $r8' \\\n    -ex 'p/d ($rdi - $r8)' \\\n    -ex 'p/d $rcx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Bytes `5a 5a 5a`, puntero a `3` bytes de la base y `RCX = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/cmps",
    "remember": "`REPE CMPSB` termina al encontrar una diferencia o agotar la cuenta.",
    "note": "Los punteros ya avanzaron después de comparar el par que difiere. Cuando la cuenta inicial es cero no hay comparación y los flags se conservan.",
    "examples": [
      {
        "id": "asm/cadenas/cmps/diferencia-en-segundo-byte",
        "title": "Detectar el primer byte distinto",
        "instructions": "Comparar tres bytes y medir la posición de la diferencia y la cuenta restante.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    izquierda db 'ABC'\n    derecha db 'AXC'\n\nsection .text\n_start:\n    lea r8, [rel izquierda]\n    lea r9, [rel derecha]\n    mov rsi, r8\n    mov rdi, r9\n    mov ecx, 3\n    cld\n    repe cmpsb\n    setz al\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $al' \\\n    -ex 'p/d $rcx' \\\n    -ex 'p/d ($rsi - $r8 - 1)' \\\n    -ex 'p/d ($rdi - $r9 - 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Diferencia en el índice `1`, `ZF = 0` y queda `1` byte sin comparar.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/scas",
    "remember": "`REPNE SCASB` avanza hasta una coincidencia o hasta agotar la cuenta.",
    "note": "Con `DF = 0` y una cuenta inicial mayor que cero, `ZF = 1` indica coincidencia. Su dirección es `RDI - 1` al buscar bytes. Puede haber coincidencia en el último byte aunque `RCX` quede en cero.",
    "examples": [
      {
        "id": "asm/cadenas/scas/buscar-un-byte",
        "title": "Encontrar B en cuatro bytes",
        "instructions": "Leer la marca de igualdad, la cuenta restante y el índice donde se encontró B.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    texto db 'ABCD'\n\nsection .text\n_start:\n    lea r8, [rel texto]\n    mov rdi, r8\n    mov al, 'B'\n    mov ecx, 4\n    cld\n    repne scasb\n    setz dl\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $dl' \\\n    -ex 'p/d $rcx' \\\n    -ex 'p/d ($rdi - $r8 - 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`ZF = 1`, quedan `2` bytes sin buscar y `B` está en el índice `1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/rep",
    "remember": "En estos ejemplos x86-64 la cuenta es `RCX`. Con cero iteraciones se conservan los punteros y los flags.",
    "note": "`REP` acompaña a instrucciones como `MOVS` y `STOS`. `REPE` y `REPNE`, también llamadas `REPZ` y `REPNZ`, consultan `ZF` después de cada comparación. Comprueba la cuenta inicial antes de usar `ZF` como resultado de una búsqueda.",
    "examples": [
      {
        "id": "asm/cadenas/rep/conservar-bloque-con-cuenta-cero",
        "title": "Rellenar con una cuenta de cero",
        "instructions": "Comprobar que REP STOSB con RCX en cero deja el byte y el puntero en su estado inicial.",
        "code": "bits 64\nglobal _start, observar\n\nsection .data\n    destino db 'A'\n\nsection .text\n_start:\n    lea r8, [rel destino]\n    mov rdi, r8\n    mov al, 'Z'\n    xor ecx, ecx\n    cld\n    rep stosb\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/1bx $r8' \\\n    -ex 'p/d ($rdi - $r8)' \\\n    -ex 'p/d $rcx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El destino conserva `0x41`, `RDI` sigue en la base y `RCX = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/cadenas/solapamiento",
    "remember": "Copia hacia atrás cuando el destino empieza dentro del origen y en una dirección mayor. Restaura `DF = 0` al salir.",
    "note": "La receta usa rangos conocidos dentro del mismo arreglo. Con longitud cero termina antes de formar el puntero al último byte. Los tres casos se pueden editar manteniendo origen y destino dentro de los cinco bytes reservados.",
    "examples": [
      {
        "id": "asm/cadenas/solapamiento/destino-posterior",
        "title": "Copiar hacia un destino posterior",
        "instructions": "Copiar dentro de un arreglo de cinco bytes y observar el destino sin perder la dirección ascendente al terminar.",
        "code": "bits 64\nglobal _start, observar\n\nsection .data\n    bloque db 'ABCDE'\n\nsection .text\n_start:\n    lea r8, [rel bloque]\n    lea rsi, [r8 + 0]\n    lea rdi, [r8 + 1]\n    mov ecx, 4\n    cld\n    test rcx, rcx\n    jz observar\n    cmp rdi, rsi\n    jbe .adelante\n    lea rax, [rsi + rcx]\n    cmp rdi, rax\n    jae .adelante\n    lea rsi, [rsi + rcx - 1]\n    lea rdi, [rdi + rcx - 1]\n    std\n    rep movsb\n    cld\n    jmp observar\n.adelante:\n    rep movsb\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/5bx $r8' \\\n    -ex 'p/d $rcx' \\\n    -ex 'p/x ($eflags & 0x400)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AABCD`, bytes `41 41 42 43 44`. `RCX = 0` y `DF = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/cadenas/solapamiento/destino-anterior",
        "title": "Copiar hacia un destino anterior",
        "instructions": "Copiar dentro de un arreglo de cinco bytes y observar el destino sin perder la dirección ascendente al terminar.",
        "code": "bits 64\nglobal _start, observar\n\nsection .data\n    bloque db 'ABCDE'\n\nsection .text\n_start:\n    lea r8, [rel bloque]\n    lea rsi, [r8 + 1]\n    lea rdi, [r8 + 0]\n    mov ecx, 4\n    cld\n    test rcx, rcx\n    jz observar\n    cmp rdi, rsi\n    jbe .adelante\n    lea rax, [rsi + rcx]\n    cmp rdi, rax\n    jae .adelante\n    lea rsi, [rsi + rcx - 1]\n    lea rdi, [rdi + rcx - 1]\n    std\n    rep movsb\n    cld\n    jmp observar\n.adelante:\n    rep movsb\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/5bx $r8' \\\n    -ex 'p/d $rcx' \\\n    -ex 'p/x ($eflags & 0x400)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`BCDEE`, bytes `42 43 44 45 45`. `RCX = 0` y `DF = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/cadenas/solapamiento/copia-vacia",
        "title": "Conservar el bloque con longitud cero",
        "instructions": "Copiar dentro de un arreglo de cinco bytes y observar el destino sin perder la dirección ascendente al terminar.",
        "code": "bits 64\nglobal _start, observar\n\nsection .data\n    bloque db 'ABCDE'\n\nsection .text\n_start:\n    lea r8, [rel bloque]\n    lea rsi, [r8 + 0]\n    lea rdi, [r8 + 1]\n    mov ecx, 0\n    cld\n    test rcx, rcx\n    jz observar\n    cmp rdi, rsi\n    jbe .adelante\n    lea rax, [rsi + rcx]\n    cmp rdi, rax\n    jae .adelante\n    lea rsi, [rsi + rcx - 1]\n    lea rdi, [rdi + rcx - 1]\n    std\n    rep movsb\n    cld\n    jmp observar\n.adelante:\n    rep movsb\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/5bx $r8' \\\n    -ex 'p/d $rcx' \\\n    -ex 'p/x ($eflags & 0x400)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`ABCDE`, bytes `41 42 43 44 45`. `RCX = 0` y `DF = 0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
