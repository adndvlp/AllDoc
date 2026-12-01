// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/sistema/definicion",
    "remember": "Consulta el número de llamada y sus registros para la ABI que estás usando.",
    "examples": [
      {
        "id": "asm/sistema/definicion/consultar-el-proceso",
        "title": "Pedir el PID al kernel",
        "instructions": "Comprobar que la llamada getpid devuelve un entero positivo en Linux x86-64.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    mov eax, 39\n    syscall\n    test eax, eax\n    jle .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "GETPID devuelve un PID positivo. El valor depende del proceso. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sistema/excepciones",
    "remember": "Comprueba la señal del proceso y la posición de RIP según el tipo de excepción.",
    "examples": [
      {
        "id": "asm/sistema/excepciones/marcar-con-int3",
        "title": "Observar un trap con INT3",
        "instructions": "Detener el proceso de prueba en GDB al llegar a un punto de ruptura escrito en ASM.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    int3\n    xor edi, edi\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex run -ex 'x/i $pc - 1' -ex 'x/i $pc' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GDB",
        "resultKind": "error-ejecucion",
        "textOutput": "Linux produce SIGTRAP. GDB se detiene después del INT3 y la siguiente instrucción es XOR.",
        "resultLabel": "Ver error de ejecución esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sistema/int-iret",
    "remember": "IRETQ consume un marco con el contexto adecuado. Para estudiar la codificación, basta un objeto y un desensamblador.",
    "note": "Linux i386 usa INT 0x80 como entrada de su ABI de syscalls. En esta ficha solo se inspeccionan las instrucciones por separado.",
    "related": [
      "lenguajes/asm/entrada-salida/int-80"
    ],
    "examples": [
      {
        "id": "asm/sistema/int-iret/ver-dos-codificaciones",
        "title": "Inspeccionar INT e IRETQ en un objeto",
        "instructions": "Distinguir la instrucción que selecciona un vector de la que restaura el retorno.",
        "code": "bits 64\nglobal muestra_int, muestra_iret\nsection .text\nmuestra_int:\n    int 0x80\nmuestra_iret:\n    iretq",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o && objdump -d -M intel main.o",
        "language": "nasm",
        "profile": "nasm-x64-objetos",
        "requirements": "NASM · objetos x86-64. GNU objdump",
        "resultKind": "inspeccion",
        "textOutput": "objdump muestra INT 0x80 como cd 80 e IRETQ como 48 cf. El objeto se inspecciona sin enlazar.",
        "resultLabel": "Ver inspección esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sistema/in-out",
    "remember": "El acceso depende de los permisos del sistema. Para reconocer los operandos, inspecciona el objeto.",
    "note": "La receta no asigna una dirección de puerto ni ejecuta E/S. Linux ofrece interfaces de usuario a través de sus controladores.",
    "examples": [
      {
        "id": "asm/sistema/in-out/inspeccionar-puertos",
        "title": "Inspeccionar las instrucciones de puerto",
        "instructions": "Ver las direcciones del flujo de datos con AL y el puerto indicado por DX.",
        "code": "bits 64\nglobal muestra_in, muestra_out\nsection .text\nmuestra_in:\n    in al, dx\nmuestra_out:\n    out dx, al",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o && objdump -d -M intel main.o",
        "language": "nasm",
        "profile": "nasm-x64-objetos",
        "requirements": "NASM · objetos x86-64. GNU objdump",
        "resultKind": "inspeccion",
        "textOutput": "objdump muestra IN AL,DX con opcode ec y OUT DX,AL con opcode ee. Solo se inspecciona el objeto.",
        "resultLabel": "Ver inspección esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sistema/nop-ud2",
    "remember": "UD2 sirve como marca explícita de un camino inválido y detiene este programa de prueba.",
    "examples": [
      {
        "id": "asm/sistema/nop-ud2/detener-en-ud2",
        "title": "Detenerse en UD2 después de un NOP",
        "instructions": "Localizar en GDB la instrucción que produce SIGILL.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    nop\n    ud2\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex run -ex 'x/i $pc' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GDB",
        "resultKind": "error-ejecucion",
        "textOutput": "NOP se ejecuta y UD2 produce SIGILL en Linux. RIP señala la instrucción UD2.",
        "resultLabel": "Ver error de ejecución esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sistema/memoria-virtual",
    "remember": "Lee los encabezados de programa para conocer los permisos de carga solicitados por este ELF.",
    "note": "Cada sistema gestiona sus tablas de páginas. Los segmentos LOAD del ELF describen el mapeo inicial del programa.",
    "examples": [
      {
        "id": "asm/sistema/memoria-virtual/inspeccionar-segmentos",
        "title": "Cotejar segmentos de código y datos",
        "instructions": "Leer un dato propio e inspeccionar con readelf los permisos del ejecutable.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    cmp dword [rel dato], 42\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .data\ndato: dd 42\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  readelf -lW main &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GNU readelf",
        "resultKind": "estado",
        "textOutput": "readelf muestra un segmento ejecutable para el código y otro escribible para los datos. El programa termina con estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sistema/fallos",
    "remember": "Reproduce el fallo con un ejemplo pequeño y examina el puntero antes de corregir la carga.",
    "examples": [
      {
        "id": "asm/sistema/fallos/detectar-acceso-nulo",
        "title": "Localizar una carga desde un puntero nulo",
        "instructions": "Observar una lectura inválida deliberada en el proceso de prueba.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    xor eax, eax\n    mov edx, [rax]\n    xor edi, edi\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex run -ex 'x/i $pc' -ex 'info registers rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GDB, Linux con página cero sin mapear",
        "resultKind": "error-ejecucion",
        "textOutput": "En un Linux con la página cero sin mapear, GDB se detiene con SIGSEGV en MOV EDX,[RAX]. RAX vale 0.",
        "resultLabel": "Ver error de ejecución esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/sistema/optimizacion",
    "remember": "Comprueba primero que ambos recorridos devuelvan el mismo resultado. Registra máquina, comandos y repeticiones.",
    "examples": [
      {
        "id": "asm/sistema/optimizacion/comparar-recorridos",
        "title": "Comparar un recorrido escalar con otro por bloques",
        "instructions": "Sumar la misma matriz 512 veces por cada ruta y comprobar el resultado.",
        "code": "bits 64\nglobal _start\nsection .text\n_start:\n    mov r8d, 512\n    lea rsi, [rel datos]\n    cmp qword [rsp], 2\n    jb .escalar\n    mov rax, [rsp + 16]\n    cmp byte [rax], 'b'\n    je .bloques\n.escalar:\n    xor eax, eax\n    xor ecx, ecx\n.siguiente:\n    add eax, [rsi + 4*rcx]\n    inc ecx\n    cmp ecx, 1024\n    jb .siguiente\n    cmp eax, 2560\n    jne .fallo\n    dec r8d\n    jnz .escalar\n    jmp .listo\n.bloques:\n    xor eax, eax\n    xor ecx, ecx\n.siguiente_bloque:\n    add eax, [rsi + 4*rcx]\n    add eax, [rsi + 4*rcx + 4]\n    add eax, [rsi + 4*rcx + 8]\n    add eax, [rsi + 4*rcx + 12]\n    add ecx, 4\n    cmp ecx, 1024\n    jb .siguiente_bloque\n    cmp eax, 2560\n    jne .fallo\n    dec r8d\n    jnz .bloques\n.listo:\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\ndatos: times 256 dd 1, 2, 3, 4\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main escalar &&\n  ./main bloques\n# Medición opcional en Linux con perf habilitado:\nperf stat -r 5 -e cycles,instructions ./main escalar\nperf stat -r 5 -e cycles,instructions ./main bloques",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). perf opcional y permiso para leer los contadores elegidos",
        "resultKind": "estado",
        "textOutput": "Cada iteración suma 2560 en ambos recorridos. Los dos comandos terminan con estado 0. Las mediciones dependen de la máquina.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
