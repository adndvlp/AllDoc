// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/ejercicios/definicion",
    "remember": "Fija primero los resultados para las entradas normales y de frontera.",
    "examples": [
      {
        "id": "asm/ejercicios/definicion/comprobar-contrato",
        "title": "Probar conteo normal y vacío en un programa",
        "instructions": "Comprobar tres positivos, luego invocar la rutina con longitud cero y puntero nulo.",
        "code": "bits 64\ndefault rel\nglobal _start\n\nsection .text\n_start:\n    lea rdi, [rel datos]\n    mov esi, 6\n    call contar_positivos\n    cmp eax, 3\n    jne .fallo\n    xor edi, edi\n    xor esi, esi\n    call contar_positivos\n    test eax, eax\n    jne .fallo\n    xor edi, edi\n    jmp .salir\n.fallo:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall\n\ncontar_positivos:\n    xor eax, eax\n    test rsi, rsi\n    jz .fin\n.siguiente:\n    xor ecx, ecx\n    cmp dword [rdi], 0\n    setg cl\n    add eax, ecx\n    add rdi, 4\n    dec rsi\n    jnz .siguiente\n.fin:\n    ret\n\nsection .rodata\ndatos: dd -7, 0, 12, -3, 12, 5\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El primer llamado devuelve 3 y el segundo devuelve 0 sin leer el puntero nulo. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/ejercicios/estadisticas",
    "remember": "Comprueba la longitud antes de cargar el primer elemento. Usa 64 bits para acumular la suma.",
    "note": "La rutina requiere que la suma matemática quepa en int64. Un conteo de cero hace que mínimo y máximo estén ausentes del informe.",
    "related": [
      "lenguajes/asm/estructuras/recorrido",
      "lenguajes/asm/entrada-salida/write",
      "lenguajes/asm/ejercicios/comparacion"
    ],
    "examples": [
      {
        "id": "asm/ejercicios/estadisticas/informe-elf64",
        "title": "Generar el informe en Linux x86-64",
        "instructions": "Recorrer el vector, formatear sus estadísticas en decimal y escribir una línea completa.",
        "code": "bits 64\ndefault rel\nglobal _start\n\n%macro copiar 2\n    lea rsi, [rel %1]\n    mov ecx, %2\n    rep movsb\n%endmacro\n\n%ifndef CASO\n%define CASO 0\n%endif\n\nsection .rodata align=8\ndatos:\n%if CASO = 0\n    dd -7, 0, 12, -3, 12, 5\n%elif CASO = 1\n    ; Vector vacío.\n%elif CASO = 2\n    dd -3\n%elif CASO = 3\n    dd 4, 4, 4\n%elif CASO = 4\n    dd -2147483648, 2147483647, 2147483647\n%elif CASO = 5\n    dd 2147483647, 1\n%else\n    %error CASO debe estar entre 0 y 5\n%endif\ncantidad equ ($ - datos) / 4\ntexto_n:     db 'n='\ntexto_suma:  db ' sum='\ntexto_min:   db ' min='\ntexto_max:   db ' max='\ntexto_na:    db 'NA'\ntexto_fin:   db 10\n\nsection .bss align=8\nresultado: resb 24\ninforme: resb 96\ndigitos: resb 20\n\nsection .text\n_start:\n    cld\n%if CASO = 1\n    xor edi, edi\n%else\n    lea rdi, [rel datos]\n%endif\n    mov esi, cantidad\n    lea rdx, [rel resultado]\n    call obtener_estadisticas\n    lea rdi, [rel informe]\n    copiar texto_n, 2\n    mov rax, [rel resultado]\n    call decimal\n    copiar texto_suma, 5\n    mov rax, [rel resultado + 8]\n    call decimal\n    copiar texto_min, 5\n    cmp qword [rel resultado], 0\n    je .ausentes\n    movsxd rax, dword [rel resultado + 16]\n    call decimal\n    copiar texto_max, 5\n    movsxd rax, dword [rel resultado + 20]\n    call decimal\n    jmp .escribir\n.ausentes:\n    copiar texto_na, 2\n    copiar texto_max, 5\n    copiar texto_na, 2\n.escribir:\n    copiar texto_fin, 1\n    lea rsi, [rel informe]\n    mov rdx, rdi\n    sub rdx, rsi\n    mov edi, 1\n    call escribir_todo\n    mov edi, eax\n    mov eax, 60\n    syscall\n\n; SysV x64: RDI=datos, RSI=cantidad, RDX=resultado.\n; Estructura: n en 0, suma en 8, mínimo en 16 y máximo en 20.\nobtener_estadisticas:\n    mov [rdx], rsi\n    xor eax, eax\n    test rsi, rsi\n    jz .vacio\n    mov r9d, [rdi]\n    mov r10d, r9d\n.siguiente:\n    movsxd r8, dword [rdi]\n    add rax, r8\n    cmp r8d, r9d\n    cmovl r9d, r8d\n    cmp r8d, r10d\n    cmovg r10d, r8d\n    add rdi, 4\n    dec rsi\n    jnz .siguiente\n    mov [rdx + 8], rax\n    mov [rdx + 16], r9d\n    mov [rdx + 20], r10d\n    ret\n.vacio:\n    mov [rdx + 8], rax\n    mov [rdx + 16], rax\n    ret\n\n; RAX=valor con signo, RDI=cursor del informe. Avanza RDI.\ndecimal:\n    test rax, rax\n    jns .magnitud\n    mov byte [rdi], '-'\n    inc rdi\n    neg rax                     ; La magnitud se interpreta sin signo.\n.magnitud:\n    lea rsi, [rel digitos + 20]\n    mov r8d, 10\n.dividir:\n    xor edx, edx\n    div r8\n    add dl, '0'\n    dec rsi\n    mov [rsi], dl\n    test rax, rax\n    jnz .dividir\n    lea rcx, [rel digitos + 20]\n    sub rcx, rsi\n    rep movsb\n    ret\n\n; EDI=descriptor, RSI=datos, RDX=longitud. EAX devuelve 0 o 1.\nescribir_todo:\n.reintentar:\n    mov eax, 1\n    syscall\n    cmp rax, -4\n    je .reintentar\n    test rax, rax\n    jle .error\n    add rsi, rax\n    sub rdx, rax\n    jne .reintentar\n    xor eax, eax\n    ret\n.error:\n    mov eax, 1\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o && ./main\nnasm -DCASO=1 -f elf64 main.asm -o vacio.o &&\n  ld -m elf_x86_64 -o vacio vacio.o && ./vacio\n# Para probar los otros datos, sustituye -DCASO=1 por -DCASO=2, 3, 4 o 5.",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "En el caso 0 se imprime `n=6 sum=19 min=-7 max=12`. En el caso 1 se imprime `n=0 sum=0 min=NA max=NA`. Cada informe termina con un salto de línea y el estado es 0. CASO=2 usa un solo negativo. CASO=3 usa duplicados. CASO=4 usa los extremos de int32. CASO=5 comprueba la suma de 2147483648.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": false
      },
      {
        "id": "asm/ejercicios/estadisticas/estadisticas-desde-c",
        "title": "Validar la estructura de estadísticas desde C",
        "instructions": "Llamar a la misma rutina con SysV y comprobar que escribe la estructura C en los offsets esperados.",
        "code": "bits 64\ndefault rel\nextern main\nglobal _start, obtener_estadisticas\n\nsection .text\n_start:\n    call main\n    mov edi, eax\n    mov eax, 60\n    syscall\n\n; SysV x64: RDI=datos, RSI=cantidad, RDX=resultado.\n; Estructura: n en 0, suma en 8, mínimo en 16 y máximo en 20.\nobtener_estadisticas:\n    mov [rdx], rsi\n    xor eax, eax\n    test rsi, rsi\n    jz .vacio\n    mov r9d, [rdi]\n    mov r10d, r9d\n.siguiente:\n    movsxd r8, dword [rdi]\n    add rax, r8\n    cmp r8d, r9d\n    cmovl r9d, r8d\n    cmp r8d, r10d\n    cmovg r10d, r8d\n    add rdi, 4\n    dec rsi\n    jnz .siguiente\n    mov [rdx + 8], rax\n    mov [rdx + 16], r9d\n    mov [rdx + 20], r10d\n    ret\n.vacio:\n    mov [rdx + 8], rax\n    mov [rdx + 16], rax\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  gcc -O2 -Wall -Wextra -ffreestanding -fno-builtin -fno-pie -fno-stack-protector -c main.c -o c.o &&\n  ld -m elf_x86_64 -o main main.o c.o &&\n  ./main",
        "language": "nasm",
        "files": [
          {
            "filename": "main.c",
            "language": "c",
            "code": "#include <stddef.h>\n#include <stdint.h>\n\nstruct estadisticas {\n    size_t n;\n    int64_t suma;\n    int32_t minimo;\n    int32_t maximo;\n};\n\n_Static_assert(sizeof(struct estadisticas) == 24, \"tamano\");\n_Static_assert(offsetof(struct estadisticas, suma) == 8, \"suma\");\n_Static_assert(offsetof(struct estadisticas, minimo) == 16, \"minimo\");\n_Static_assert(offsetof(struct estadisticas, maximo) == 20, \"maximo\");\n\nextern void obtener_estadisticas(const int32_t *datos, size_t n,\n                                 struct estadisticas *resultado);\n\nstatic int verificar(const int32_t *datos, size_t n, int64_t suma,\n                     int32_t minimo, int32_t maximo) {\n    struct estadisticas resultado = {99, 99, 99, 99};\n    obtener_estadisticas(datos, n, &resultado);\n    return resultado.n == n && resultado.suma == suma &&\n           resultado.minimo == minimo && resultado.maximo == maximo;\n}\n\nint main(void) {\n    static const int32_t datos[] = {-7, 0, 12, -3, 12, 5};\n    static const int32_t uno[] = {-3};\n    static const int32_t duplicados[] = {4, 4, 4};\n    static const int32_t extremos[] = {INT32_MIN, INT32_MAX, INT32_MAX};\n    static const int32_t suma_ancha[] = {INT32_MAX, 1};\n    return verificar(datos, 6, 19, -7, 12) &&\n           verificar(NULL, 0, 0, 0, 0) &&\n           verificar(uno, 1, -3, -3, -3) &&\n           verificar(duplicados, 3, 12, 4, 4) &&\n           verificar(extremos, 3, 2147483646, INT32_MIN, INT32_MAX) &&\n           verificar(suma_ancha, 2, 2147483648, 1, INT32_MAX) ? 0 : 1;\n}"
          }
        ],
        "archive": "estadisticas-c-asm.zip",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC x86-64. El ejemplo aporta su propio punto de entrada ELF",
        "resultKind": "estado",
        "textOutput": "El comprobador C verifica seis casos, incluido el puntero nulo con longitud cero y la suma 2147483648. El conteo indica que los extremos están ausentes si vale cero. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/ejercicios/conversor",
    "remember": "Valida cada carácter y acota el acumulador antes de convertir. La entrada de esta receta es decimal sin signo.",
    "examples": [
      {
        "id": "asm/ejercicios/conversor/convertir-uint32",
        "title": "Convertir un decimal de 32 bits a hexadecimal y binario",
        "instructions": "Comprobar el rango, convertir por divisiones y escribir ambos formatos.",
        "code": "bits 64\ndefault rel\nglobal _start\n\nsection .text\n_start:\n    cld\n    cmp qword [rsp], 2\n    jne .invalido\n    mov rsi, [rsp + 16]\n    cmp byte [rsi], 0\n    je .invalido\n    xor r8d, r8d\n    mov r10d, 0xffffffff\n.leer:\n    movzx edx, byte [rsi]\n    test edx, edx\n    jz .mostrar\n    sub edx, '0'\n    cmp edx, 9\n    ja .invalido\n    imul r8, r8, 10\n    add r8, rdx\n    cmp r8, r10\n    ja .invalido\n    inc rsi\n    jmp .leer\n.mostrar:\n    mov ebx, r8d\n    lea rdi, [rel informe]\n    lea rsi, [rel hexadecimal]\n    mov ecx, 6\n    rep movsb\n    mov eax, ebx\n    mov r9d, 16\n    call convertir\n    lea rsi, [rel binario]\n    mov ecx, 7\n    rep movsb\n    mov eax, ebx\n    mov r9d, 2\n    call convertir\n    mov byte [rdi], 10\n    inc rdi\n    lea rsi, [rel informe]\n    mov rdx, rdi\n    sub rdx, rsi\n    mov edi, 1\n    call escribir_todo\n    mov edi, eax\n    jmp .salir\n.invalido:\n    lea rsi, [rel uso]\n    mov edx, longitud_uso\n    mov edi, 2\n    call escribir_todo\n    mov edi, 2\n.salir:\n    mov eax, 60\n    syscall\n\n; EAX=uint32, R9D=base y RDI=cursor de salida.\nconvertir:\n    lea rsi, [rel digitos + 32]\n    lea r11, [rel tabla]\n.dividir:\n    xor edx, edx\n    div r9d\n    dec rsi\n    mov dl, [r11 + rdx]\n    mov [rsi], dl\n    test eax, eax\n    jnz .dividir\n    lea rcx, [rel digitos + 32]\n    sub rcx, rsi\n    rep movsb\n    ret\n\n; EDI=descriptor, RSI=datos, RDX=longitud. EAX devuelve 0 o 1.\nescribir_todo:\n.reintentar:\n    mov eax, 1\n    syscall\n    cmp rax, -4\n    je .reintentar\n    test rax, rax\n    jle .error\n    add rsi, rax\n    sub rdx, rax\n    jne .reintentar\n    xor eax, eax\n    ret\n.error:\n    mov eax, 1\n    ret\n\nsection .rodata\ntabla:       db '0123456789abcdef'\nhexadecimal: db 'hex=0x'\nbinario:     db ' bin=0b'\nuso:         db 'Uso: ./main entero_decimal_0_a_4294967295', 10\nlongitud_uso equ $ - uso\n\nsection .bss\ninforme: resb 64\ndigitos: resb 32\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main 42 && ./main 0 && ./main 4294967295\n./main 4294967296",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Con 42 imprime `hex=0x2a bin=0b101010` y termina con estado 0. Con 0 imprime `hex=0x0 bin=0b0`. Una entrada vacía, inválida o mayor que 4294967295 produce un mensaje en stderr y estado 2.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/ejercicios/ordenacion",
    "remember": "Sal del caso de cero o un elemento antes de leer el vector. Comprueba los límites antes de acceder al elemento anterior.",
    "examples": [
      {
        "id": "asm/ejercicios/ordenacion/ordenar-desde-c",
        "title": "Ordenar desde C y comprobar los límites",
        "instructions": "Probar el orden con negativos y duplicados, los marcadores de frontera y las longitudes 0 y 1.",
        "code": "bits 64\ndefault rel\nextern main\nglobal _start, ordenar_i32\n\nsection .text\n_start:\n    call main\n    mov edi, eax\n    mov eax, 60\n    syscall\n\n; RDI=vector, RSI=n. Solo se escriben elementos del vector.\nordenar_i32:\n    cmp rsi, 1\n    jbe .fin\n    mov ecx, 1\n.siguiente:\n    mov r8d, [rdi + rcx*4]\n    mov rdx, rcx\n.buscar:\n    test rdx, rdx\n    jz .colocar\n    mov r9d, [rdi + rdx*4 - 4]\n    cmp r9d, r8d\n    jle .colocar\n    mov [rdi + rdx*4], r9d\n    dec rdx\n    jmp .buscar\n.colocar:\n    mov [rdi + rdx*4], r8d\n    inc rcx\n    cmp rcx, rsi\n    jb .siguiente\n.fin:\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  gcc -O2 -Wall -Wextra -ffreestanding -fno-builtin -fno-pie -fno-stack-protector -c main.c -o c.o &&\n  ld -m elf_x86_64 -o main main.o c.o &&\n  ./main",
        "language": "nasm",
        "files": [
          {
            "filename": "main.c",
            "language": "c",
            "code": "#include <stddef.h>\n#include <stdint.h>\n\nextern void ordenar_i32(int32_t *datos, size_t n);\n\nint main(void) {\n    static struct {\n        int32_t antes;\n        int32_t datos[6];\n        int32_t despues;\n    } bloque = {123, {-7, 0, 12, -3, 12, 5}, 456};\n    static const int32_t esperado[] = {-7, -3, 0, 5, 12, 12};\n    int32_t uno = -3;\n\n    ordenar_i32(NULL, 0);\n    ordenar_i32(&uno, 1);\n    ordenar_i32(bloque.datos, 6);\n\n    if (bloque.antes != 123 || bloque.despues != 456 || uno != -3)\n        return 1;\n    for (size_t i = 0; i < 6; ++i)\n        if (bloque.datos[i] != esperado[i])\n            return 1;\n    return 0;\n}"
          }
        ],
        "archive": "ordenacion-c-asm.zip",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC x86-64. El ejemplo aporta su propio punto de entrada ELF",
        "resultKind": "estado",
        "textOutput": "El vector queda [-7, -3, 0, 5, 12, 12]. Los marcadores conservan su valor. La llamada vacía con puntero nulo y el vector unitario terminan correctamente. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/ejercicios/comparacion",
    "remember": "Extiende el signo del sumando con CDQ antes de ADD y ADC. El formato de informe coincide con el de la ficha Estadísticas de un vector.",
    "note": "En Linux x86-64, ejecutar el ELF32 requiere compatibilidad IA-32. Esta variante usa INT 0x80 y conserva la misma selección de datos que la versión de 64 bits.",
    "related": [
      "lenguajes/asm/ejercicios/estadisticas",
      "lenguajes/asm/abi/sysv-i386",
      "lenguajes/asm/entrada-salida/int-80"
    ],
    "examples": [
      {
        "id": "asm/ejercicios/comparacion/informe-elf32",
        "title": "Generar el mismo informe con un acumulador i386",
        "instructions": "Reproducir la salida de x64 conservando la suma en dos dwords y convirtiendo la pareja a decimal.",
        "code": "bits 32\nglobal _start\n\n%macro copiar 2\n    mov esi, %1\n    mov ecx, %2\n    rep movsb\n%endmacro\n\n%ifndef CASO\n%define CASO 0\n%endif\n\nsection .rodata align=8\ndatos:\n%if CASO = 0\n    dd -7, 0, 12, -3, 12, 5\n%elif CASO = 1\n    ; Vector vacío.\n%elif CASO = 2\n    dd -3\n%elif CASO = 3\n    dd 4, 4, 4\n%elif CASO = 4\n    dd -2147483648, 2147483647, 2147483647\n%elif CASO = 5\n    dd 2147483647, 1\n%else\n    %error CASO debe estar entre 0 y 5\n%endif\ncantidad equ ($ - datos) / 4\ntexto_n:     db 'n='\ntexto_suma:  db ' sum='\ntexto_min:   db ' min='\ntexto_max:   db ' max='\ntexto_na:    db 'NA'\ntexto_fin:   db 10\n\nsection .bss align=8\nresultado: resb 24\ninforme: resb 96\ndigitos: resb 20\n\nsection .text\n_start:\n    cld\n%if CASO = 1\n    xor esi, esi\n%else\n    mov esi, datos\n%endif\n    mov ecx, cantidad\n    mov [resultado], ecx\n    test ecx, ecx\n    jz .formato\n    mov eax, [esi]\n    mov [resultado + 16], eax\n    mov [resultado + 20], eax\n.siguiente:\n    mov eax, [esi]\n    cdq\n    add [resultado + 8], eax\n    adc [resultado + 12], edx\n    cmp eax, [resultado + 16]\n    jge .maximo\n    mov [resultado + 16], eax\n.maximo:\n    cmp eax, [resultado + 20]\n    jle .avanzar\n    mov [resultado + 20], eax\n.avanzar:\n    add esi, 4\n    dec ecx\n    jnz .siguiente\n.formato:\n    mov edi, informe\n    copiar texto_n, 2\n    xor edx, edx\n    mov eax, [resultado]\n    call decimal\n    copiar texto_suma, 5\n    mov eax, [resultado + 8]\n    mov edx, [resultado + 12]\n    call decimal\n    copiar texto_min, 5\n    cmp dword [resultado], 0\n    je .ausentes\n    mov eax, [resultado + 16]\n    cdq\n    call decimal\n    copiar texto_max, 5\n    mov eax, [resultado + 20]\n    cdq\n    call decimal\n    jmp .escribir\n.ausentes:\n    copiar texto_na, 2\n    copiar texto_max, 5\n    copiar texto_na, 2\n.escribir:\n    copiar texto_fin, 1\n    mov edx, edi\n    sub edx, informe\n    mov ecx, informe\n    mov ebx, 1\n.escribir_pendiente:\n    mov eax, 4\n    int 0x80\n    cmp eax, -4\n    je .escribir_pendiente\n    test eax, eax\n    jle .error\n    add ecx, eax\n    sub edx, eax\n    jne .escribir_pendiente\n    xor ebx, ebx\n    jmp .salir\n.error:\n    mov ebx, 1\n.salir:\n    mov eax, 1\n    int 0x80\n\n; EDX:EAX=entero con signo, EDI=cursor del informe. Avanza EDI.\ndecimal:\n    push ebx\n    test edx, edx\n    jns .magnitud\n    mov byte [edi], '-'\n    inc edi\n    neg eax\n    adc edx, 0\n    neg edx\n.magnitud:\n    mov esi, digitos + 20\n    mov ecx, 10\n.dividir:\n    ; Divide la mitad alta y lleva su resto a la división de la baja.\n    mov ebx, eax\n    mov eax, edx\n    xor edx, edx\n    div ecx\n    xchg eax, ebx\n    div ecx\n    add dl, '0'\n    dec esi\n    mov [esi], dl\n    mov edx, ebx\n    or ebx, eax\n    jnz .dividir\n    mov ecx, digitos + 20\n    sub ecx, esi\n    rep movsb\n    pop ebx\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf32 main.asm -o main.o &&\n  ld -m elf_i386 -o main main.o && ./main\nnasm -DCASO=1 -f elf32 main.asm -o vacio.o &&\n  ld -m elf_i386 -o vacio vacio.o && ./vacio\n# Para probar los otros datos, sustituye -DCASO=1 por -DCASO=2, 3, 4 o 5.",
        "language": "nasm",
        "profile": "nasm-linux-i386",
        "requirements": "NASM · GNU ld · Linux i386 (ELF32). Linux con soporte IA-32 o un emulador que cargue ELF32",
        "resultKind": "salida",
        "textOutput": "En el caso 0 se imprime `n=6 sum=19 min=-7 max=12`. En el caso 1 se imprime `n=0 sum=0 min=NA max=NA`. Cada informe termina con un salto de línea y el estado es 0. CASO=2 usa un solo negativo. CASO=3 usa duplicados. CASO=4 usa los extremos de int32. CASO=5 comprueba la suma de 2147483648.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
