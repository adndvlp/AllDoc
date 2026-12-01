// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/abi/definicion",
    "remember": "El código que llama y la función llamada deben seguir el mismo contrato binario.",
    "note": "Este programa usa una función con un argumento entero en `EDI` y un resultado en `EAX`. Después, el punto de entrada usa la ABI de llamadas al kernel para publicar ese resultado como estado.",
    "examples": [
      {
        "id": "asm/abi/definicion/pasar-y-devolver-entero",
        "title": "Pasar 7 y devolver 42",
        "instructions": "Separar la llamada a una función del paso posterior al kernel.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov edi, 7\n    call calcular\n    mov edi, eax\n    mov eax, 60\n    syscall\n\ncalcular:\n    lea eax, [rdi + 35]\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  (./main; printf '%s\\n' \"$?\")",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El programa termina con estado de salida 42.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/sysv-amd64",
    "remember": "Los primeros seis argumentos enteros ordinarios van en `RDI`, `RSI`, `RDX`, `RCX`, `R8` y `R9`. Los enteros de hasta 64 bits se devuelven en `RAX` con el ancho declarado.",
    "note": "El prototipo de C determina los anchos y el orden. Los valores escalares de punto flotante usan registros XMM según su clasificación y las estructuras pueden seguir reglas adicionales.",
    "examples": [
      {
        "id": "asm/abi/sysv-amd64/sumar-dos-desde-c",
        "title": "Llamar a una suma de 64 bits desde C",
        "instructions": "Enlazar una función NASM que recibe los dos primeros argumentos enteros.",
        "code": "bits 64\nglobal suma_dos\n\nsection .text\nsuma_dos:\n    lea rax, [rdi + rsi]\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  gcc -Wall -Wextra -Werror -O2 main.c main.o -o main &&\n  ./main",
        "language": "nasm",
        "cSource": {
          "filename": "main.c",
          "code": "#include <inttypes.h>\n#include <stdint.h>\n#include <stdio.h>\n\nextern int64_t suma_dos(int64_t a, int64_t b);\n\nint main(void) {\n    const int64_t resultado = suma_dos(-7, 26);\n    printf(\"%\" PRId64 \"\\n\", resultado);\n    return resultado != 19;\n}"
        },
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC y los archivos de desarrollo de libc",
        "resultKind": "salida",
        "textOutput": "El programa imprime `19` y termina con estado `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/registros-abi",
    "remember": "En System V AMD64 se preservan `RBX`, `RBP` y `R12`–`R15`. `RSP` recupera su posición de entrada antes de `RET`.",
    "note": "La función de prueba carga valores conocidos, llama a `calcular` y comprueba los seis registros, la pila y el resultado 42. Al salir también restaura los registros que recibió de C.",
    "examples": [
      {
        "id": "asm/abi/registros-abi/preservar-callee-saved",
        "title": "Comprobar los registros preservados y la pila",
        "instructions": "Guardar valores conocidos antes de una llamada y comprobarlos al volver.",
        "code": "bits 64\nglobal verificar_preservacion\n\nsection .text\nverificar_preservacion:\n    push rbx\n    push rbp\n    push r12\n    push r13\n    push r14\n    push r15\n    sub rsp, 8\n    mov [rsp], rsp\n    mov ebx, 11\n    mov ebp, 12\n    mov r12d, 13\n    mov r13d, 14\n    mov r14d, 15\n    mov r15d, 16\n\n    call calcular\n    cmp eax, 42\n    jne .error\n    cmp rsp, [rsp]\n    jne .error\n    cmp rbx, 11\n    jne .error\n    cmp rbp, 12\n    jne .error\n    cmp r12, 13\n    jne .error\n    cmp r13, 14\n    jne .error\n    cmp r14, 15\n    jne .error\n    cmp r15, 16\n    jne .error\n    xor eax, eax\n    jmp .restaurar\n.error:\n    mov eax, 1\n.restaurar:\n    add rsp, 8\n    pop r15\n    pop r14\n    pop r13\n    pop r12\n    pop rbp\n    pop rbx\n    ret\n\ncalcular:\n    push rbx\n    push r12\n    mov ebx, 20\n    mov r12d, 22\n    lea eax, [rbx + r12]\n    pop r12\n    pop rbx\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  gcc -Wall -Wextra -Werror -O2 main.c main.o -o main &&\n  ./main",
        "language": "nasm",
        "cSource": {
          "filename": "main.c",
          "code": "#include <stdio.h>\n\nextern int verificar_preservacion(void);\n\nint main(void) {\n    const int estado = verificar_preservacion();\n    printf(\"registros=%d\\n\", estado);\n    return estado;\n}"
        },
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC y los archivos de desarrollo de libc",
        "resultKind": "salida",
        "textOutput": "El arnés imprime `registros=0` y el estado de salida es `0`. Los seis registros preservados, la posición de la pila y el resultado coinciden.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/argumentos",
    "remember": "Sin prólogo, el séptimo entero de ocho bytes empieza en `[RSP + 8]` y el octavo en `[RSP + 16]`. El llamante retira ese espacio al volver.",
    "note": "Este ejemplo pasa ocho enteros de 64 bits. Los dos argumentos de pila ocupan 16 bytes y conservan la alineación de la llamada.",
    "examples": [
      {
        "id": "asm/abi/argumentos/ocho-enteros",
        "title": "Pasar seis enteros por registros y dos por pila",
        "instructions": "Leer el séptimo y el octavo argumento y verificar el resultado en RAX.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    mov edi, 1\n    mov esi, 2\n    mov edx, 3\n    mov ecx, 4\n    mov r8d, 5\n    mov r9d, 6\n    push 8\n    push 7\n    call sumar_ocho\n    add rsp, 16\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nsumar_ocho:\n    lea rax, [rdi + rsi]\n    add rax, rdx\n    add rax, rcx\n    add rax, r8\n    add rax, r9\n    mov r10, [rsp + 8]\n    mov r11, [rsp + 16]\n    add rax, r10\n    add rax, r11\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d $r10' \\\n    -ex 'p/d $r11' \\\n    -ex 'p/d ($rsp - $r12)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "La suma es `36`. `R10 = 7`, `R11 = 8` y `RSP - R12 = 0` al volver.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/stack-abi",
    "remember": "Mide la alineación en el punto de llamada. Una función hoja puede usar los 128 bytes justo debajo de `RSP` como espacio temporal.",
    "note": "La red zone corresponde al ABI de espacio de usuario. Su contenido puede quedar sobrescrito al llamar a otra función. Reserva espacio en la pila si un dato debe sobrevivir a una llamada.",
    "examples": [
      {
        "id": "asm/abi/stack-abi/alinear-y-usar-red-zone",
        "title": "Medir la pila y usar la red zone en una hoja",
        "instructions": "Observar la alineación antes y después de CALL y verificar el retorno de la pila.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov r12, rsp\n    call medir\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nmedir:\n    sub rsp, 8\n    mov r8, rsp\n    and r8d, 15\n    call hoja\n    add rsp, 8\n    ret\n\nhoja:\n    mov r9, rsp\n    and r9d, 15\n    mov dword [rsp - 8], 42\n    mov eax, [rsp - 8]\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $r8' \\\n    -ex 'p/d $r9' \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d ($rsp - $r12)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RSP módulo 16` vale 0 antes de CALL y 8 al entrar en la hoja. Devuelve `42` y `RSP - R12 = 0` al llegar a `observar`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/sysv-i386",
    "remember": "Al entrar sin prólogo, la dirección de retorno está en `[ESP]` y los dos primeros argumentos de 4 bytes están en `[ESP + 4]` y `[ESP + 8]`. El llamante limpia sus argumentos.",
    "note": "GCC para Linux i386 moderno alinea la pila a 16 bytes antes de llamar. Usa las bibliotecas de desarrollo de 32 bits para enlazar y un kernel con soporte IA-32 para ejecutar ELF32.",
    "examples": [
      {
        "id": "asm/abi/sysv-i386/restar-cdecl",
        "title": "Restar dos enteros desde C con cdecl",
        "instructions": "Enlazar C de 32 bits con NASM y comprobar el resultado en los dos órdenes.",
        "code": "bits 32\nglobal restar_i386\n\nsection .text\nrestar_i386:\n    mov eax, [esp + 4]\n    sub eax, [esp + 8]\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf32 -g -F dwarf main.asm -o main.o &&\n  gcc -m32 -Wall -Wextra -Werror -O2 main.c main.o -o main &&\n  readelf -h ./main && ./main",
        "language": "nasm",
        "cSource": {
          "filename": "main.c",
          "code": "#include <stdio.h>\n\nextern int restar_i386(int a, int b);\n\nint main(void) {\n    const int uno = restar_i386(10, 3);\n    const int dos = restar_i386(3, 10);\n    printf(\"%d %d\\n\", uno, dos);\n    return uno != 7 || dos != -7;\n}"
        },
        "profile": "nasm-linux-i386",
        "requirements": "NASM · GNU ld · Linux i386 (ELF32). GCC con multilib y libc de desarrollo de 32 bits en Linux x86-64. Usa un kernel con soporte IA-32",
        "resultKind": "salida",
        "textOutput": "El ejecutable ELF32 imprime `7 -7` y termina con estado `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/asm-desde-c",
    "remember": "Declara el prototipo en C y exporta el mismo símbolo en NASM. En este perfil el puntero entra en `RDI` y `size_t n` en `RSI`.",
    "note": "Con `n = 0` retorna cero sin acceder al puntero. Para `n > 0`, el puntero apunta a `n` enteros de 32 bits y la suma debe caber en `int64_t`. `MOVSXD` extiende cada elemento con signo.",
    "examples": [
      {
        "id": "asm/abi/asm-desde-c/sumar-vector-desde-c",
        "title": "Llamar a sum_i32 desde un programa C",
        "instructions": "Ejecutar el vector base, el caso vacío y dos casos que ejercitan los límites del acumulador.",
        "code": "bits 64\nglobal sum_i32\n\nsection .text\nsum_i32:\n    xor eax, eax\n    test rsi, rsi\n    jz .fin\n.siguiente:\n    movsxd rdx, dword [rdi]\n    add rax, rdx\n    add rdi, 4\n    dec rsi\n    jnz .siguiente\n.fin:\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "sum.asm",
        "commands": "nasm -f elf64 -g -F dwarf sum.asm -o sum.o &&\n  gcc -Wall -Wextra -Werror -O2 main.c sum.o -o main &&\n  ./main",
        "language": "nasm",
        "cSource": {
          "filename": "main.c",
          "code": "#include <inttypes.h>\n#include <stddef.h>\n#include <stdint.h>\n#include <stdio.h>\n\nextern int64_t sum_i32(const int32_t *valores, size_t n);\n\nint main(void) {\n    const int32_t base[] = {-7, 0, 12, -3, 12, 5};\n    const int64_t suma = sum_i32(base, 6);\n    const int64_t vacio = sum_i32(NULL, 0);\n\n    const int32_t extremos[] = {INT32_MIN, INT32_MAX, INT32_MAX};\n    const int32_t ancho[] = {INT32_MAX, 1};\n    const int64_t suma_extremos = sum_i32(extremos, 3);\n    const int64_t suma_ancha = sum_i32(ancho, 2);\n\n    printf(\"base=%\" PRId64 \" vacio=%\" PRId64\n           \" extremos=%\" PRId64 \" ancho=%\" PRId64 \"\\n\",\n           suma, vacio, suma_extremos, suma_ancha);\n    return suma != 19 || vacio != 0\n        || suma_extremos != INT64_C(2147483646)\n        || suma_ancha != INT64_C(2147483648);\n}"
        },
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC y los archivos de desarrollo de libc",
        "resultKind": "salida",
        "textOutput": "El arnés imprime `base=19 vacio=0 extremos=2147483646 ancho=2147483648` y termina con estado `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/c-desde-asm",
    "remember": "Declara el símbolo con `extern`, alinea la pila antes de `CALL` y lee el retorno con el ancho del prototipo.",
    "note": "El archivo NASM exporta `main`. El arranque que enlaza GCC invoca ese símbolo siguiendo System V AMD64, con `RSP` igual a 8 módulo 16 al entrar. El ejemplo compensa esos 8 bytes antes de llamar a C.",
    "examples": [
      {
        "id": "asm/abi/c-desde-asm/llamar-funcion-c",
        "title": "Llamar a una función C desde main en NASM",
        "instructions": "Pasar 6 a una función de C, comprobar que devuelve 42 y devolver el estado a libc.",
        "code": "bits 64\nglobal main\nextern transformar\n\nsection .text\nmain:\n    sub rsp, 8\n    mov edi, 6\n    call transformar wrt ..plt\n    add rsp, 8\n    cmp eax, 42\n    setne al\n    movzx eax, al\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  gcc -Wall -Wextra -Werror -O2 calculo.c main.o -o main &&\n  (./main; printf '%s\\n' \"$?\")",
        "language": "nasm",
        "cSource": {
          "filename": "calculo.c",
          "code": "unsigned int transformar(unsigned int valor) {\n    return valor * 7u;\n}"
        },
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC y los archivos de desarrollo de libc",
        "resultKind": "estado",
        "textOutput": "La función C devuelve `42` en `EAX`. El estado de salida es `0` y el programa deja la salida estándar vacía.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/variadicas",
    "remember": "Usa `AL = 0` si todos los argumentos van por registros enteros o por la pila. Para el ejemplo con un `double` en `XMM0`, usa `AL = 1`.",
    "note": "`printf` toma el formato en `RDI`. `%d` consume el entero pasado en `ESI` y `%.2f` consume un `double` pasado en `XMM0`. La pila está alineada a 16 bytes en ambas llamadas.",
    "examples": [
      {
        "id": "asm/abi/variadicas/printf-entero-y-double",
        "title": "Llamar a printf con un entero y con un double",
        "instructions": "Comparar los dos valores correctos de AL y ver el texto que genera libc.",
        "code": "bits 64\nglobal main, llamada_entera, llamada_mixta\nextern printf\n\nsection .rodata\n    formato_entero db 'solo=%d', 10, 0\n    formato_mixto db 'mixto=%d %.2f', 10, 0\n    align 8\n    valor dq 1.25\n\nsection .text\nmain:\n    sub rsp, 8\n    lea rdi, [rel formato_entero]\n    mov esi, 7\n    xor eax, eax\nllamada_entera:\n    call printf wrt ..plt\n    test eax, eax\n    js error_printf\n\n    lea rdi, [rel formato_mixto]\n    mov esi, 7\n    movsd xmm0, [rel valor]\n    mov eax, 1\nllamada_mixta:\n    call printf wrt ..plt\n    test eax, eax\n    js error_printf\n\n    add rsp, 8\n    xor eax, eax\n    ret\n\nerror_printf:\n    add rsp, 8\n    mov eax, 1\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  gcc -Wall -Wextra -Werror -O2 main.o -o main &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC y los archivos de desarrollo de libc",
        "resultKind": "salida",
        "textOutput": "Se imprimen dos líneas, `solo=7` y `mixto=7 1.25`. El estado de salida es `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/gcc-s",
    "remember": "En Linux x86, `-masm=intel` selecciona la sintaxis Intel de GNU as. Usa los símbolos y registros para encontrar el punto de llamada generado.",
    "note": "La compilación a `.s` permite leer el llamador de C. El archivo NASM proporciona la función externa que se enlaza después.",
    "examples": [
      {
        "id": "asm/abi/gcc-s/inspeccionar-llamada",
        "title": "Leer la llamada a resta_asm que genera GCC",
        "instructions": "Localizar el símbolo externo en el ensamblado generado y comprobar el vínculo al ejecutar.",
        "code": "bits 64\nglobal resta_asm\n\nsection .text\nresta_asm:\n    mov eax, edi\n    sub eax, esi\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "gcc -S -O0 -masm=intel main.c -o main.s &&\n  grep -F 'resta_asm' main.s &&\n  nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  gcc -Wall -Wextra -Werror -O2 main.c main.o -o main &&\n  (./main; printf '%s\\n' \"$?\")",
        "language": "nasm",
        "cSource": {
          "filename": "main.c",
          "code": "extern int resta_asm(int a, int b);\n\nint main(void) {\n    return resta_asm(9, 4) != 5;\n}"
        },
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). GCC y los archivos de desarrollo de libc",
        "resultKind": "salida",
        "textOutput": "El archivo `main.s` muestra la llamada a `resta_asm`. El programa verifica que `9 - 4 = 5` y termina con estado `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/ms-x64",
    "remember": "Para esta firma, el quinto entero está en RSP+40 a la entrada. Cuenta 8 bytes de retorno y los 32 bytes reservados.",
    "note": "La pila debe alinearse antes de CALL. En Windows x64 no existe la red zone de SysV. La función hoja de la ficha solo modifica EAX y los flags.",
    "examples": [
      {
        "id": "asm/abi/ms-x64/usar-argumentos-win64",
        "title": "Recibir cinco enteros desde C en Windows",
        "instructions": "Verificar el quinto argumento con un llamador C compilado para Windows x64.",
        "code": "OPTION CASEMAP:NONE\n.code\nPUBLIC sumar_cinco\nsumar_cinco PROC\n    mov eax, ecx\n    add eax, edx\n    add eax, r8d\n    add eax, r9d\n    add eax, DWORD PTR [rsp + 40]\n    ret\nsumar_cinco ENDP\nEND",
        "filename": "main.asm",
        "commands": "ml64 /nologo /c /Fo modulo.obj main.asm && cl /nologo /W4 /O2 /Fe:main.exe main.c modulo.obj && main.exe",
        "language": "asm",
        "commandsLanguage": "batch",
        "cSource": {
          "filename": "main.c",
          "code": "extern int sumar_cinco(int a, int b, int c, int d, int e);\n\nint main(void) {\n    return sumar_cinco(1, 2, 3, 4, 5) == 15 ? 0 : 1;\n}"
        },
        "profile": "masm-windows-x64",
        "requirements": "MASM (ml64) · Developer Command Prompt x64 · Windows (COFF/PE32+)",
        "resultKind": "estado",
        "textOutput": "Sumar 1, 2, 3, 4 y 5 devuelve 15 al llamador en EAX. El comprobador C termina con estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/abi/cpp",
    "remember": "Haz coincidir símbolo, firma y ABI. El enlace C por sí solo no fija la disposición de una clase C++.",
    "examples": [
      {
        "id": "asm/abi/cpp/enlazar-con-cpp",
        "title": "Llamar a C++ y volver a una función ASM",
        "instructions": "Exportar dos símbolos C para resolver las llamadas en ambos sentidos.",
        "code": "bits 64\nextern comprobar_cpp\nglobal sumar:function\nglobal _start\nsection .text\n_start:\n    call comprobar_cpp\n    mov edi, eax\n    mov eax, 60\n    syscall\n\nsumar:\n    lea eax, [rdi + rsi]\n    ret\n\nsection .note.GNU-stack noalloc noexec nowrite progbits",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  g++ -O2 -ffreestanding -fno-pie -fno-exceptions -fno-rtti -fno-stack-protector -c main.cpp -o cpp.o &&\n  nm main.o cpp.o &&\n  ld -m elf_x86_64 -o main main.o cpp.o &&\n  { ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "nasm",
        "files": [
          {
            "filename": "main.cpp",
            "language": "cpp",
            "code": "extern \"C\" int sumar(int a, int b);\n\nextern \"C\" int comprobar_cpp() {\n    return sumar(7, 5);\n}"
          }
        ],
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64). G++",
        "resultKind": "estado",
        "textOutput": "comprobar_cpp llama a sumar(7, 5). El ELF termina con estado 12. Si se elimina el enlace C de sumar, el enlazador señala el símbolo C++ sin resolver.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  }
];
