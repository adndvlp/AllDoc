// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/flotante/definicion",
    "remember": "Identifica el formato de memoria y la unidad que ejecuta la operación.",
    "examples": [
      {
        "id": "asm/flotante/definicion/sumar-uno-y-dos",
        "title": "Sumar dos valores exactos en binary64",
        "instructions": "Comprobar que 1.5 + 2.25 da 3.75 exactamente.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    movsd xmm0, [rel a]\n    addsd xmm0, [rel b]\n    movq rax, xmm0\n    mov rdx, 0x400e000000000000\n    cmp rax, rdx\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\na: dq 1.5\nb: dq 2.25\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "XMM0 contiene 3.75 en su parte baja. Estado 0. Si el valor difiere, estado 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/ieee-754",
    "remember": "Dos valores pueden ser iguales en una comparación aunque sus bits difieran.",
    "note": "En binary64 el signo ocupa 1 bit, el exponente 11 y la fracción 52. Los normales tienen un bit inicial implícito en el significando.",
    "examples": [
      {
        "id": "asm/flotante/ieee-754/ceros-con-signo",
        "title": "Comparar los dos ceros",
        "instructions": "Distinguir igualdad numérica de igualdad de bits.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    movsd xmm0, [rel positivo]\n    ucomisd xmm0, [rel negativo]\n    jp .fallo\n    jne .fallo\n    mov rax, [rel positivo]\n    xor rax, [rel negativo]\n    mov rdx, 0x8000000000000000\n    cmp rax, rdx\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\npositivo: dq 0x0000000000000000\nnegativo: dq 0x8000000000000000\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Los dos ceros son iguales para UCOMISD y sus bits difieren solo en el signo. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/redondeo",
    "remember": "Distingue los resultados especiales del modo de redondeo. En SSE el modo de las instrucciones que lo consultan está en MXCSR.",
    "examples": [
      {
        "id": "asm/flotante/redondeo/infinito-y-redondeo",
        "title": "Ordenar infinito y desempatar 2.5",
        "instructions": "Comprobar el orden de +∞ y dos empates con redondeo al más cercano par.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    ldmxcsr [rel mxcsr]\n    movsd xmm0, [rel infinito]\n    ucomisd xmm0, [rel finito]\n    jbe .fallo             ; También excluye unordered.\n    cvtsd2si eax, [rel dos_y_medio]\n    cmp eax, 2\n    jne .fallo\n    cvtsd2si eax, [rel tres_y_medio]\n    cmp eax, 4\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\ninfinito: dq 0x7ff0000000000000\nfinito: dq 1.5\ndos_y_medio: dq 2.5\ntres_y_medio: dq 3.5\nmxcsr: dd 0x1f80\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El infinito es mayor que 1.5. Los empates producen 2 y 4. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/x87",
    "remember": "Cuenta entradas y salidas en cada camino de la rutina. TOP gira y, por sí solo, no indica cuántos valores están ocupados.",
    "note": "El programa inicializa x87 al arrancar y examina el TOP y los indicadores de operación inválida o fallo de pila después de cada llamada.",
    "examples": [
      {
        "id": "asm/flotante/x87/comprobar-pila-equilibrada",
        "title": "Comprobar el equilibrio en dieciséis llamadas",
        "instructions": "Verificar la suma almacenada y detectar una fuga de pila en la primera llamada que la produzca.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    fninit\n    mov ecx, 16\n.repetir:\n    call sumar\n    fnstsw ax\n    test ax, 0x3841\n    jnz .fallo\n    mov rax, 0x400e000000000000\n    cmp [rel almacenado], rax\n    jne .fallo\n    dec ecx\n    jnz .repetir\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsumar:\n    fld qword [rel a]\n    fld qword [rel b]\n    faddp\n    fstp qword [rel almacenado]\n    ret\n\nsection .rodata align=8\na: dq 1.5\nb: dq 2.25\n\nsection .bss align=8\nalmacenado: resq 1\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "En las dieciséis llamadas TOP vuelve a 0, se almacena 3.75 y no se activa el indicador de fallo de pila. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/fld-fstp",
    "remember": "Especifica dword o qword para distinguir una carga o un almacenamiento de memoria.",
    "examples": [
      {
        "id": "asm/flotante/fld-fstp/ampliar-float",
        "title": "Copiar un float de 32 bits a un double",
        "instructions": "Cargar 1.5 desde binary32 y guardarlo en binary64.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    fninit\n    fld dword [rel dato]\n    fstp qword [rel almacenado]\n    mov rax, 0x3ff8000000000000\n    cmp [rel almacenado], rax\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=4\ndato: dd 1.5\n\nsection .bss align=8\nalmacenado: resq 1\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El destino contiene 1.5 como binary64 y FSTP retira el valor de ST0. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/aritmetica-x87",
    "remember": "Verifica el orden de los operandos antes de restar o dividir.",
    "examples": [
      {
        "id": "asm/flotante/aritmetica-x87/operar-st0",
        "title": "Encadenar suma, resta, multiplicación y división",
        "instructions": "Observar 3.75 después de sumar y 2.25 después de toda la secuencia.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    fninit\n    fld qword [rel a]\n    fadd qword [rel b]\n    fst qword [rel almacenado]\n    mov rax, 0x400e000000000000\n    cmp [rel almacenado], rax\n    jne .fallo\n    fsub qword [rel a]\n    fmul qword [rel dos]\n    fdiv qword [rel dos]\n    fstp qword [rel almacenado]\n    mov rax, 0x4002000000000000\n    cmp [rel almacenado], rax\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\na: dq 1.5\nb: dq 2.25\ndos: dq 2.0\n\nsection .bss align=8\nalmacenado: resq 1\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "FST conserva ST0 con 3.75. FSTP guarda el resultado final 2.25 y lo retira. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/comparar-x87",
    "remember": "Consulta primero PF para reconocer unordered. Las formas con P retiran un operando de la pila.",
    "examples": [
      {
        "id": "asm/flotante/comparar-x87/fucomip-nan",
        "title": "Clasificar un NaN en x87",
        "instructions": "Comprobar la comparación desordenada y retirar los dos operandos.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    fninit\n    fld qword [rel finito]\n    fld qword [rel nan]\n    fucomip st1\n    fstp st0\n    jnp .fallo\n    jnz .fallo\n    jnc .fallo\n    fnstsw ax\n    test ax, 0x3841\n    jnz .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\nfinito: dq 2.25\nnan: dq 0x7ff8000000000000\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "FUCOMIP fija PF=ZF=CF=1 para el NaN silencioso. Tras el segundo pop, TOP vuelve a 0. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/xmm",
    "remember": "Distingue el ancho del valor del ancho del registro y consulta el efecto sobre los bits altos según la forma.",
    "note": "En las formas SSE con fuente de memoria de esta ficha, MOVSS y MOVSD ponen a cero lo que queda por encima del escalar.",
    "examples": [
      {
        "id": "asm/flotante/xmm/cargas-escalares",
        "title": "Cargar un float y un double en XMM",
        "instructions": "Comprobar los bits bajos de dos cargas de ancho diferente.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    movsd xmm0, [rel doble]\n    movq rax, xmm0\n    mov rdx, 0x4002000000000000\n    cmp rax, rdx\n    jne .fallo\n    movss xmm1, [rel simple]\n    movd eax, xmm1\n    cmp eax, 0x3fc00000\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\ndoble: dq 2.25\nsimple: dd 1.5\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "MOVSD carga 2.25 como binary64 y MOVSS carga 1.5 como binary32. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/aritmetica-sse",
    "remember": "El sufijo indica el tipo de valor. Las operaciones escalares SSE de esta ficha actualizan la parte baja del destino.",
    "examples": [
      {
        "id": "asm/flotante/aritmetica-sse/operar-xmm",
        "title": "Sumar en simple y encadenar operaciones en doble",
        "instructions": "Comprobar una suma SS y otra SD, y continuar con multiplicación, resta y división.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    ldmxcsr [rel mxcsr]\n    movss xmm0, [rel simple_a]\n    addss xmm0, [rel simple_b]\n    movd eax, xmm0\n    cmp eax, 0x40700000\n    jne .fallo\n    movsd xmm0, [rel a]\n    addsd xmm0, [rel b]\n    movq rax, xmm0\n    mov rdx, 0x400e000000000000\n    cmp rax, rdx\n    jne .fallo\n    mulsd xmm0, [rel dos]\n    subsd xmm0, [rel a]\n    divsd xmm0, [rel dos]\n    movq rax, xmm0\n    mov rdx, 0x4008000000000000\n    cmp rax, rdx\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\na: dq 1.5\nb: dq 2.25\ndos: dq 2.0\nsimple_a: dd 1.5\nsimple_b: dd 2.25\nmxcsr: dd 0x1f80\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Ambas sumas dan 3.75. La secuencia en doble termina en 3.0. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/comparar-sse",
    "remember": "Evalúa PF antes de usar JE o un salto que asuma que los operandos están ordenados.",
    "note": "Con una excepción de punto flotante sin enmascarar, los flags podrían conservarse. La receta carga el MXCSR predeterminado para este proceso.",
    "examples": [
      {
        "id": "asm/flotante/comparar-sse/nan-desordenado",
        "title": "Detectar NaN antes de interpretar ZF",
        "instructions": "Comprobar unordered en las dos precisiones.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    ldmxcsr [rel mxcsr]\n    movsd xmm0, [rel nan64]\n    ucomisd xmm0, [rel finito64]\n    jnp .fallo\n    jnz .fallo\n    jnc .fallo\n    movss xmm0, [rel nan32]\n    ucomiss xmm0, [rel finito32]\n    jnp .fallo\n    jnz .fallo\n    jnc .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\nnan64: dq 0x7ff8000000000000\nfinito64: dq 2.25\nnan32: dd 0x7fc00000\nfinito32: dd 1.5\nmxcsr: dd 0x1f80\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Las dos comparaciones producen PF=ZF=CF=1. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/cvt",
    "remember": "Distingue el modo de redondeo y el rango del entero de destino antes de convertir.",
    "examples": [
      {
        "id": "asm/flotante/cvt/redondear-y-truncar",
        "title": "Distinguir el redondeo de la truncación",
        "instructions": "Convertir −1.5 por dos caminos y volver a binary64.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    ldmxcsr [rel mxcsr]\n    movsd xmm0, [rel dato]\n    cvtsd2si eax, xmm0\n    cvttsd2si edx, xmm0\n    cmp eax, -2\n    jne .fallo\n    cmp edx, -1\n    jne .fallo\n    cvtsi2sd xmm1, edx\n    movq rax, xmm1\n    mov rdx, 0xbff0000000000000\n    cmp rax, rdx\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\ndato: dq -1.5\nmxcsr: dd 0x1f80\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El redondeo al par produce −2, la truncación produce −1 y la conversión de vuelta obtiene −1.0. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/flotante/tolerancia",
    "remember": "Mantén separado el caso NaN. Comprueba la política de tolerancias contra la escala de tus datos.",
    "examples": [
      {
        "id": "asm/flotante/tolerancia/comparar-con-epsilon",
        "title": "Aceptar la suma 0.1 + 0.2 dentro de un margen",
        "instructions": "Comprobar que el error absoluto respecto a 0.3 es menor o igual a 1e-12.",
        "code": "bits 64\n\nglobal _start\nsection .text\n_start:\n    ldmxcsr [rel mxcsr]\n    movsd xmm0, [rel decimo]\n    addsd xmm0, [rel dos_decimos]\n    subsd xmm0, [rel referencia]\n    movq rax, xmm0\n    btr rax, 63\n    movq xmm0, rax\n    ucomisd xmm0, [rel epsilon]\n    jp .fallo\n    ja .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\nsection .rodata align=8\ndecimo: dq 0.1\ndos_decimos: dq 0.2\nreferencia: dq 0.3\nepsilon: dq 1.0e-12\nmxcsr: dd 0x1f80\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "La diferencia absoluta cabe en 1e-12 y el estado es 0. Un error mayor que el margen o una comparación desordenada da estado 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
