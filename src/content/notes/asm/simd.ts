// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/simd/definicion",
    "remember": "Cuenta los elementos por registro y la cantidad válida en memoria.",
    "examples": [
      {
        "id": "asm/simd/definicion/sumar-cuatro-carriles",
        "title": "Sumar cuatro carriles con SSE2",
        "instructions": "Comparar cuatro resultados enteros de una operación empaquetada.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    movdqa xmm0, [rel a]\n    paddd xmm0, [rel b]\n    pcmpeqd xmm0, [rel esperado]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\na: dd 1, 2, 3, 4\nb: dd 10, 20, 30, 40\nesperado: dd 11, 22, 33, 44\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Los cuatro resultados son [11, 22, 33, 44]. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/escalar-vector",
    "remember": "Comprueba cómo queda el resto del destino si combinas formas escalares con empaquetadas.",
    "examples": [
      {
        "id": "asm/simd/escalar-vector/sumar-uno-o-dos-carriles",
        "title": "Comparar ADDSD con ADDPD",
        "instructions": "Sumar el carril bajo y luego sumar los dos carriles en una copia del registro inicial.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    movapd xmm0, [rel a]\n    movapd xmm1, xmm0\n    addsd xmm0, [rel b]\n    pcmpeqd xmm0, [rel escalar]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    addpd xmm1, [rel b]\n    pcmpeqd xmm1, [rel empaquetado]\n    pmovmskb eax, xmm1\n    cmp eax, 0xffff\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\na: dq 1.5, 10.0\nb: dq 2.25, 5.0\nescalar: dq 3.75, 10.0\nempaquetado: dq 3.75, 15.0\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "ADDSD produce [3.75, 10.0]. ADDPD produce [3.75, 15.0]. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/cpuid",
    "remember": "Consulta primero la hoja 0 para conocer la hoja básica máxima. CPUID escribe EAX, EBX, ECX y EDX.",
    "examples": [
      {
        "id": "asm/simd/cpuid/consultar-sse2",
        "title": "Consultar el bit de SSE2",
        "instructions": "Leer CPUID.1:EDX[26] tras comprobar que existe la hoja 1.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    xor eax, eax\n    cpuid\n    cmp eax, 1\n    jb .ausente\n    mov eax, 1\n    cpuid\n    bt edx, 26\n    jnc .ausente\n    xor edi, edi\n    jmp .salir\n.ausente:\n    mov edi, 77\n.salir:\n    mov eax, 60\n    syscall\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El estado es 0 cuando CPUID anuncia SSE2, habitual en Linux x86-64. El estado 77 señala que la hoja o el bit faltan.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/movdqu-movdqa",
    "remember": "La dirección debe apuntar a 16 bytes accesibles con cualquiera de las dos instrucciones.",
    "examples": [
      {
        "id": "asm/simd/movdqu-movdqa/cargar-dos-bloques",
        "title": "Leer un bloque alineado y otro desalineado",
        "instructions": "Cargar el mismo contenido en dos direcciones con distinto alineamiento.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    lea rax, [rel alineado]\n    test rax, 15\n    jnz .fallo\n    lea rdx, [rel desalineado]\n    test rdx, 15\n    jz .fallo\n    movdqa xmm0, [rax]\n    movdqu xmm1, [rdx]\n    pcmpeqd xmm0, xmm1\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\nalineado: dd 1, 2, 3, 4\nrelleno: db 0\ndesalineado: dd 1, 2, 3, 4\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Las dos cargas producen [1, 2, 3, 4]. El primer puntero es múltiplo de 16 y el segundo queda a 17 bytes del primero. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/paddd",
    "remember": "Para comprobar un desbordamiento por carril, revisa los datos resultantes.",
    "examples": [
      {
        "id": "asm/simd/paddd/sumar-con-desbordamiento",
        "title": "Observar el desbordamiento en un solo carril",
        "instructions": "Comprobar negativos, wraparound y ausencia de acarreo entre carriles.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    movdqa xmm0, [rel a]\n    paddd xmm0, [rel b]\n    pcmpeqd xmm0, [rel esperado]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\na: dd 1, -7, 2147483647, -1\nb: dd 8, 10, 1, 1\nesperado: dd 9, 3, 0x80000000, 0\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El resultado interpretado como int32 es [9, 3, −2147483648, 0]. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/logica-simd",
    "remember": "Construye una máscara con los bits que quieres conservar, activar o invertir.",
    "examples": [
      {
        "id": "asm/simd/logica-simd/aplicar-mascaras",
        "title": "Aplicar tres máscaras a cuatro dwords",
        "instructions": "Conservar el byte bajo, activar el bit 8 e invertir el bit 4.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    movdqa xmm0, [rel dato]\n    pand xmm0, [rel conservar]\n    por xmm0, [rel activar]\n    pxor xmm0, [rel invertir]\n    pcmpeqd xmm0, [rel esperado]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\ndato: dd 0x12345678, 0x11, 0xff, 0\nconservar: times 4 dd 0xff\nactivar: times 4 dd 0x100\ninvertir: times 4 dd 0x10\nesperado: dd 0x168, 0x101, 0x1ef, 0x110\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El resultado empaquetado es [0x168, 0x101, 0x1ef, 0x110]. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/avx-avx2",
    "remember": "Comprueba AVX y XCR0 antes de consultar el bit AVX2 de la hoja 7. Mantén una ruta compatible.",
    "note": "La rama SSE2 calcula los mismos ocho dwords en dos bloques. VZEROUPPER se ejecuta tras usar YMM y antes de volver al código SSE.",
    "examples": [
      {
        "id": "asm/simd/avx-avx2/despachar-avx2-o-sse2",
        "title": "Despachar la misma suma a AVX2 o SSE2",
        "instructions": "Sumar ocho enteros y comprobar el mismo vector aun cuando AVX2 no esté disponible.",
        "code": "bits 64\nAVX_REQUISITOS equ (1 << 27) | (1 << 28)\n\nglobal _start\nsection .text\n_start:\n    xor eax, eax\n    cpuid\n    mov r8d, eax\n    cmp r8d, 1\n    jb .alternativa\n    mov eax, 1\n    cpuid\n    and ecx, AVX_REQUISITOS\n    cmp ecx, AVX_REQUISITOS\n    jne .alternativa\n    xor ecx, ecx\n    xgetbv\n    and eax, 6\n    cmp eax, 6\n    jne .alternativa\n    cmp r8d, 7\n    jb .alternativa\n    mov eax, 7\n    xor ecx, ecx\n    cpuid\n    bt ebx, 5\n    jnc .alternativa\n    vmovdqu ymm0, [rel a]\n    vpaddd ymm0, ymm0, [rel b]\n    vmovdqu [rel resultado], ymm0\n    vzeroupper\n    xor edi, edi\n    jmp .verificar\n.alternativa:\n    movdqa xmm0, [rel a]\n    paddd xmm0, [rel b]\n    movdqa [rel resultado], xmm0\n    movdqa xmm0, [rel a + 16]\n    paddd xmm0, [rel b + 16]\n    movdqa [rel resultado + 16], xmm0\n    mov edi, 77\n.verificar:\n    movdqu xmm0, [rel resultado]\n    pcmpeqd xmm0, [rel esperado]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    movdqu xmm0, [rel resultado + 16]\n    pcmpeqd xmm0, [rel esperado + 16]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\na: dd 1, 2, 3, 4, 5, 6, 7, 8\nb: dd 10, 20, 30, 40, 50, 60, 70, 80\nesperado: dd 11, 22, 33, 44, 55, 66, 77, 88\n\nsection .bss align=16\nresultado: resd 8\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Los resultados son [11, 22, 33, 44, 55, 66, 77, 88]. AVX2 verificado da estado 0. La alternativa SSE2 verificada da estado 77. Un resultado incorrecto da estado 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/xgetbv",
    "remember": "Comprueba OSXSAVE antes de ejecutar XGETBV y ambos bits de XCR0 antes de ejecutar una instrucción AVX.",
    "note": "La comprobación de AVX2 añade una consulta a CPUID.7.0:EBX[5]. La receta de esta ficha usa solo AVX.",
    "related": [
      "lenguajes/asm/simd/cpuid",
      "lenguajes/asm/simd/avx-avx2"
    ],
    "examples": [
      {
        "id": "asm/simd/xgetbv/verificar-xcr0",
        "title": "Duplicar ocho floats cuando AVX está disponible",
        "instructions": "Comprobar CPU y sistema operativo antes de duplicar un vector de floats con AVX.",
        "code": "bits 64\nAVX_REQUISITOS equ (1 << 27) | (1 << 28)\n\nglobal _start\nsection .text\n_start:\n    xor eax, eax\n    cpuid\n    cmp eax, 1\n    jb .alternativa\n    mov eax, 1\n    cpuid\n    and ecx, AVX_REQUISITOS\n    cmp ecx, AVX_REQUISITOS\n    jne .alternativa\n    xor ecx, ecx\n    xgetbv\n    and eax, 6\n    cmp eax, 6\n    jne .alternativa\n    vmovups ymm0, [rel datos]\n    vaddps ymm0, ymm0, ymm0\n    vmovups [rel resultado], ymm0\n    vzeroupper\n    movdqu xmm0, [rel resultado]\n    pcmpeqd xmm0, [rel esperado]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    movdqu xmm0, [rel resultado + 16]\n    pcmpeqd xmm0, [rel esperado + 16]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.alternativa:\n    mov edi, 77\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=16\ndatos: dd 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0\nesperado: dd 2.0, 4.0, 6.0, 8.0, 10.0, 12.0, 14.0, 16.0\n\nsection .bss align=16\nresultado: resd 8\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Cuando la ruta AVX está habilitada se obtienen [2.0, 4.0, 6.0, 8.0, 10.0, 12.0, 14.0, 16.0] y el estado es 0. Si faltan capacidades, estado 77. Un resultado incorrecto da 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/simd/colas",
    "remember": "Comprueba el número de elementos restantes antes de cada carga de bloque.",
    "note": "La rutina suma int32 módulo 2³². Para n>0 las tres regiones deben ser válidas y el destino debe estar separado de las entradas.",
    "examples": [
      {
        "id": "asm/simd/colas/bloques-y-cola",
        "title": "Sumar seis elementos y proteger los límites",
        "instructions": "Procesar cuatro carriles empaquetados y dos elementos de la cola. Verificar también n=0 con punteros nulos.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    lea rdi, [rel salida]\n    lea rsi, [rel a]\n    lea rdx, [rel b]\n    mov ecx, 6\n    call sumar\n    movdqu xmm0, [rel salida]\n    pcmpeqd xmm0, [rel esperado]\n    pmovmskb eax, xmm0\n    cmp eax, 0xffff\n    jne .fallo\n    cmp dword [rel salida + 16], 55\n    jne .fallo\n    cmp dword [rel salida + 20], 66\n    jne .fallo\n    cmp dword [rel antes], 0xc0febabe\n    jne .fallo\n    cmp dword [rel despues], 0xc0febabe\n    jne .fallo\n    xor edi, edi\n    xor esi, esi\n    xor edx, edx\n    xor ecx, ecx\n    call sumar\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\n; SysV AMD64: rdi=destino, rsi=a, rdx=b, ecx=n.\nsumar:\n    cmp ecx, 4\n    jb .cola\n    movdqu xmm0, [rsi]\n    movdqu xmm1, [rdx]\n    paddd xmm0, xmm1\n    movdqu [rdi], xmm0\n    add rsi, 16\n    add rdx, 16\n    add rdi, 16\n    sub ecx, 4\n    jmp sumar\n.cola:\n    test ecx, ecx\n    jz .fin\n    mov eax, [rsi]\n    add eax, [rdx]\n    mov [rdi], eax\n    add rsi, 4\n    add rdx, 4\n    add rdi, 4\n    dec ecx\n    jmp .cola\n.fin:\n    ret\n\nsection .rodata align=16\nesperado: dd 11, 22, 33, 44\na: dd 1, 2, 3, 4, 5, 6\nb: dd 10, 20, 30, 40, 50, 60\n\nsection .data align=16\nantes: dd 0xc0febabe\nsalida: times 6 dd 0\ndespues: dd 0xc0febabe\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "La salida es [11, 22, 33, 44, 55, 66]. Los marcadores contiguos conservan su valor y la llamada de longitud cero retorna sin acceder a memoria. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
