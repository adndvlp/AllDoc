// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/entrada-salida/definicion",
    "remember": "Los descriptores iniciales suelen ser 0 para entrada, 1 para salida y 2 para diagnósticos. La redirección de la terminal cambia a qué recurso apunta cada uno.",
    "note": "La escritura usa una dirección y una cantidad de bytes. Este programa escribe cinco letras y un salto de línea en el descriptor 2.",
    "examples": [
      {
        "id": "asm/entrada-salida/definicion/escribir-en-stderr",
        "title": "Enviar un aviso a stderr",
        "instructions": "Separar un diagnóstico de la salida normal.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\n    aviso db 'Aviso', 10\n    longitud equ $ - aviso\n\nsection .text\n_start:\n    mov eax, 1\n    mov edi, 2\n    lea rsi, [rel aviso]\n    mov edx, longitud\n    syscall\n    cmp rax, longitud\n    jne .error\n    xor edi, edi\n    jmp .salir\n.error:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`stderr` contiene `Aviso\\n`. `stdout` queda vacío y el estado de salida es `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/syscall",
    "remember": "Los seis argumentos usan `RDI`, `RSI`, `RDX`, `R10`, `R8` y `R9`. El retorno va en `RAX`. Reserva `RCX` y `R11` como registros que la instrucción sobrescribe.",
    "note": "Esta ABI es la de las peticiones al kernel en ELF64. La llamada `write` usa el número 1 y la llamada `exit` usa el 60. Pasa cada dirección completa de 64 bits en su registro.",
    "examples": [
      {
        "id": "asm/entrada-salida/syscall/hola-elf64",
        "title": "Imprimir Hola, ASM con SYSCALL en ELF64",
        "instructions": "Escribir el saludo y observar el resultado de la convención x86-64.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\n    mensaje db 'Hola, ASM', 10\n    longitud equ $ - mensaje\n\nsection .text\n_start:\n    mov eax, 1\n    mov edi, 1\n    lea rsi, [rel mensaje]\n    mov edx, longitud\n    syscall\n    cmp rax, longitud\n    jne .error\n    xor edi, edi\n    jmp .salir\n.error:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "La salida estándar contiene `Hola, ASM\\n` y el estado de salida es `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/write",
    "remember": "La longitud está en `RDX`. `write` lee esa cantidad desde `RSI` y `RAX` indica cuántos bytes transfirió.",
    "note": "Este programa pide cuatro bytes de un bloque de siete. Si la llamada completa menos de cuatro, el programa sale con estado 1. La ficha «Retornos y errores» muestra cómo terminar una escritura parcial.",
    "related": [
      "lenguajes/asm/entrada-salida/errores"
    ],
    "examples": [
      {
        "id": "asm/entrada-salida/write/limitar-longitud",
        "title": "Escribir cuatro bytes de un bloque",
        "instructions": "Ver que la longitud de la petición decide cuántos bytes salen.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\n    datos db 'ABCDxyz'\n\nsection .text\n_start:\n    mov eax, 1\n    mov edi, 1\n    lea rsi, [rel datos]\n    mov edx, 4\n    syscall\n    cmp rax, 4\n    jne .error\n    xor edi, edi\n    jmp .salir\n.error:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Se escribe `ABCD`, exactamente `4 bytes`, con estado de salida `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": false
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/read",
    "remember": "Usa la cantidad devuelta para procesar el búfer. Con un pedido positivo sobre este archivo o pipe, cero indica EOF. Una lectura con longitud cero no sirve para detectar EOF.",
    "note": "El programa pide ocho bytes. Con `ABC` procesa solo los tres bytes que llegaron. Una lectura cruda no añade un terminador nulo ni quita el salto de línea.",
    "examples": [
      {
        "id": "asm/entrada-salida/read/leer-datos-y-eof",
        "title": "Leer datos y detectar EOF",
        "instructions": "Distinguir una lectura de tres bytes, el fin de archivo y un retorno negativo.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\n    mensaje_eof db 'EOF', 10\n    longitud_eof equ $ - mensaje_eof\n\nsection .bss\n    buffer resb 8\n\nsection .text\n_start:\n    xor eax, eax\n    xor edi, edi\n    lea rsi, [rel buffer]\n    mov edx, 8\n    syscall\n    test rax, rax\n    js .error\n    jz .eof\n    mov edx, eax\n    jmp .mostrar\n.eof:\n    lea rsi, [rel mensaje_eof]\n    mov edx, longitud_eof\n.mostrar:\n    mov eax, 1\n    mov edi, 1\n    syscall\n    cmp rax, rdx\n    jne .error\n    xor edi, edi\n    jmp .salir\n.error:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  (\n    printf 'ABC' | ./main &&\n    printf '\\n' &&\n    ./main < /dev/null\n  )",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Con `ABC` como entrada, la salida del programa es `ABC` y se escriben `3` bytes. Con `/dev/null` imprime `EOF\\n`. Ambos casos terminan con estado `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/exit",
    "remember": "Pon el número 60 en `EAX` y el estado en `EDI`. El proceso padre recibe los ocho bits bajos del estado de una terminación normal.",
    "note": "Con varios hilos, `exit_group` es la llamada de Linux que termina todo el proceso. Aquí la terminal puede leer el estado inmediatamente con `$?`.",
    "examples": [
      {
        "id": "asm/entrada-salida/exit/estado-de-42",
        "title": "Devolver el estado 42 a la terminal",
        "instructions": "Leer el estado de salida tras una llamada que termina el proceso.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov eax, 60\n    mov edi, 42\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  (./main; printf '%s\\n' \"$?\")",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "El programa no imprime texto. La terminal muestra el estado de salida 42.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/int-80",
    "remember": "El número va en `EAX` y los seis argumentos usan `EBX`, `ECX`, `EDX`, `ESI`, `EDI` y `EBP`. El retorno va en `EAX`.",
    "note": "Usa un Linux i386 o un kernel Linux x86-64 con ejecución IA-32 habilitada. Comprueba `ELF32` e `Intel 80386` con `readelf`. Un fallo de formato al iniciar impide probar el programa en ese entorno.",
    "examples": [
      {
        "id": "asm/entrada-salida/int-80/hola-elf32",
        "title": "Imprimir Hola, ASM con INT 0x80 en ELF32",
        "instructions": "Repetir el saludo con las llamadas i386 y verificar la clase del ejecutable.",
        "code": "bits 32\nglobal _start\n\nsection .rodata\n    mensaje db 'Hola, ASM', 10\n    longitud equ $ - mensaje\n\nsection .text\n_start:\n    mov eax, 4\n    mov ebx, 1\n    mov ecx, mensaje\n    mov edx, longitud\n    int 0x80\n    cmp eax, longitud\n    jne .error\n    xor ebx, ebx\n    jmp .salir\n.error:\n    mov ebx, 1\n.salir:\n    mov eax, 1\n    int 0x80",
        "filename": "main.asm",
        "commands": "nasm -f elf32 main.asm -o main.o &&\n  ld -m elf_i386 -o main main.o &&\n  readelf -h ./main && ./main",
        "language": "nasm",
        "profile": "nasm-linux-i386",
        "requirements": "NASM · GNU ld · Linux i386 (ELF32)",
        "resultKind": "salida",
        "textOutput": "La salida estándar contiene `Hola, ASM\\n` y el estado de salida es `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/errores",
    "remember": "Comprueba el retorno antes de usarlo como longitud o descriptor. Tras una escritura parcial, avanza por los bytes escritos y pide solo los que faltan.",
    "note": "En `write`, `-EINTR` permite repetir la petición porque se interrumpió sin transferir datos. Si la llamada entrega un número positivo, ese avance ya cuenta. El ejemplo considera fallo una escritura sin progreso con bytes pendientes y devuelve otros errores al llamador como estado 1.",
    "examples": [
      {
        "id": "asm/entrada-salida/errores/descriptor-invalido",
        "title": "Observar EBADF con un descriptor inválido",
        "instructions": "Llamar a write con el descriptor −1 e inspeccionar el retorno antes de terminar.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    dato db 'A'\n\nsection .text\n_start:\n    mov eax, 1\n    mov edi, -1\n    lea rsi, [rel dato]\n    mov edx, 1\n    syscall\nobservar:\n    test rax, rax\n    sets dil\n    movzx edi, dil\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RAX = -9` representa `EBADF`. El programa sale con estado `1` sin escribir el byte.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/entrada-salida/errores/escribir-todo",
        "title": "Completar una escritura parcial",
        "instructions": "Mantener el cursor y la cuenta pendientes y reintentar EINTR sin perder avance.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\n    datos db 'AllDoc', 10\n    longitud equ $ - datos\n\nsection .text\n_start:\n    lea rsi, [rel datos]\n    mov edx, longitud\n    mov edi, 1\n    test rdx, rdx\n    jz .completo\n.escribir:\n    mov eax, 1\n    syscall\n    cmp rax, -4\n    je .escribir\n    test rax, rax\n    jle .error\n    add rsi, rax\n    sub rdx, rax\n    jnz .escribir\n.completo:\n    xor edi, edi\n    jmp .salir\n.error:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Al completar la transferencia se escribe `AllDoc\\n` una sola vez y el estado de salida es `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/entero-texto",
    "remember": "Forma el texto desde el final del búfer. Convierte el resto a su byte ASCII sumando el código de `0`.",
    "note": "El búfer admite el signo, 19 cifras y el salto de línea. El mínimo con signo tiene magnitud 2⁶³. Tras `NEG`, sus bits se pueden dividir sin signo con `DIV`. El bucle procesa también el cero.",
    "examples": [
      {
        "id": "asm/entrada-salida/entero-texto/formatear-entero-con-signo",
        "title": "Imprimir el mínimo de 64 bits, cero y 42",
        "instructions": "Construir tres líneas decimales con los bytes que consume write.",
        "code": "bits 64\nglobal _start\n\nsection .bss\n    buffer resb 21\n    fin_buffer:\n\nsection .text\n_start:\n    mov rax, 0x8000000000000000\n    call imprimir_entero\n    xor eax, eax\n    call imprimir_entero\n    mov eax, 42\n    call imprimir_entero\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nimprimir_entero:\n    lea rsi, [rel fin_buffer]\n    dec rsi\n    mov byte [rsi], 10\n    mov r9d, 10\n    test rax, rax\n    sets r8b\n    jns .digito\n    neg rax\n.digito:\n    xor edx, edx\n    div r9\n    add dl, '0'\n    dec rsi\n    mov [rsi], dl\n    test rax, rax\n    jnz .digito\n    test r8b, r8b\n    jz .mostrar\n    dec rsi\n    mov byte [rsi], '-'\n.mostrar:\n    lea rdx, [rel fin_buffer]\n    sub rdx, rsi\n    mov eax, 1\n    mov edi, 1\n    syscall\n    cmp rax, rdx\n    jne .error\n    ret\n.error:\n    mov eax, 60\n    mov edi, 1\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Se imprimen tres líneas con `-9223372036854775808`, `0` y `42`, con estado de salida `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/texto-entero",
    "remember": "Antes de multiplicar, compara la magnitud con el cociente límite entre diez. Si coinciden, comprueba también la cifra final.",
    "note": "La entrada consta de bytes ASCII y una longitud explícita. Acepta un signo inicial opcional y exige al menos una cifra. Devuelve `EDX = 0` en éxito, `1` para formato inválido y `2` para desbordamiento. Solo usa `RAX` como valor cuando `EDX = 0`.",
    "examples": [
      {
        "id": "asm/entrada-salida/texto-entero/parsear-con-limites",
        "title": "Convertir decimales y distinguir errores",
        "instructions": "Verificar los dos extremos de 64 bits, un desbordamiento, una letra y un signo sin cifras.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    minimo db '-9223372036854775808'\n    longitud_minimo equ $ - minimo\n    maximo db '+9223372036854775807'\n    longitud_maximo equ $ - maximo\n    grande db '9223372036854775808'\n    longitud_grande equ $ - grande\n    invalido db '12x'\n    longitud_invalido equ $ - invalido\n    signo db '-'\n\nsection .text\n_start:\n    lea rsi, [rel minimo]\n    mov ecx, longitud_minimo\n    call parsear\n    mov r12, rax\n    mov ebx, edx\n\n    lea rsi, [rel maximo]\n    mov ecx, longitud_maximo\n    call parsear\n    mov r13, rax\n    or ebx, edx\n\n    lea rsi, [rel grande]\n    mov ecx, longitud_grande\n    call parsear\n    mov r14d, edx\n\n    lea rsi, [rel invalido]\n    mov ecx, longitud_invalido\n    call parsear\n    mov r15d, edx\n\n    lea rsi, [rel signo]\n    mov ecx, 1\n    call parsear\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nparsear:\n    xor eax, eax\n    xor edx, edx\n    xor r8d, r8d\n    test rcx, rcx\n    jz .invalido\n    cmp byte [rsi], '+'\n    je .saltar_signo\n    cmp byte [rsi], '-'\n    jne .preparar\n    mov r8d, 1\n.saltar_signo:\n    inc rsi\n    dec rcx\n    jz .invalido\n.preparar:\n    mov r9, 922337203685477580\n    lea r10d, [r8 + 7]\n.siguiente:\n    movzx r11d, byte [rsi]\n    sub r11d, '0'\n    cmp r11d, 9\n    ja .invalido\n    cmp rax, r9\n    ja .desborde\n    jb .acumular\n    cmp r11d, r10d\n    ja .desborde\n.acumular:\n    imul rax, rax, 10\n    add rax, r11\n    inc rsi\n    dec rcx\n    jnz .siguiente\n    test r8d, r8d\n    jz .fin\n    neg rax\n.fin:\n    ret\n.invalido:\n    mov edx, 1\n    ret\n.desborde:\n    mov edx, 2\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d (long long)$r12' -ex 'p/d (long long)$r13' -ex 'p/d $ebx' \\\n    -ex 'p/d $r14d' -ex 'p/d $r15d' -ex 'p/d $edx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`-9223372036854775808` y `9223372036854775807` se convierten con estado `0`. `12x` y `-` son formatos inválidos (`1`). `9223372036854775808` produce desbordamiento (`2`).",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/archivos",
    "remember": "Guarda el descriptor que devuelve la apertura. Comprueba cada retorno antes de tratarlo como descriptor o cantidad.",
    "note": "`AT_FDCWD` resuelve `entrada.txt` desde el directorio actual y `O_RDONLY` lo abre para lectura. El programa lee hasta 16 bytes, cierra el descriptor aunque falle la lectura y escribe solo la cantidad recibida.",
    "examples": [
      {
        "id": "asm/entrada-salida/archivos/abrir-leer-cerrar",
        "title": "Abrir un archivo local, leerlo y cerrarlo",
        "instructions": "Preparar un archivo de prueba aislado y manejar los retornos de apertura, lectura y cierre.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\n    ruta db 'entrada.txt', 0\n\nsection .bss\n    buffer resb 16\n\nsection .text\n_start:\n    mov eax, 257\n    mov edi, -100\n    lea rsi, [rel ruta]\n    xor edx, edx\n    xor r10d, r10d\n    syscall\n    test rax, rax\n    js .error\n    mov ebx, eax\n\n    xor eax, eax\n    mov edi, ebx\n    lea rsi, [rel buffer]\n    mov edx, 16\n    syscall\n    mov r12, rax\n\n    mov eax, 3\n    mov edi, ebx\n    syscall\n    test rax, rax\n    js .error\n    test r12, r12\n    js .error\n    jz .listo\n\n    mov eax, 1\n    mov edi, 1\n    lea rsi, [rel buffer]\n    mov rdx, r12\n    syscall\n    cmp rax, rdx\n    jne .error\n.listo:\n    xor edi, edi\n    jmp .salir\n.error:\n    mov edi, 1\n.salir:\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  programa=\"$PWD/main\" &&\n  dir=$(mktemp -d) &&\n  (cd \"$dir\" && printf 'archivo\\n' > entrada.txt && \"$programa\")",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Con el archivo de prueba se imprime `archivo\\n` y la salida es `0`. Sin el archivo en el directorio actual, la apertura falla y el estado es `1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/entrada-salida/consola",
    "remember": "Envía `ESC [ 32 m` para seleccionar verde y `ESC [ 0 m` para restablecer los atributos. El byte de escape es `0x1b`.",
    "note": "Cuando se redirige la salida, el destino recibe los bytes originales. Inspecciónalos con `od` para verificar la secuencia con independencia de cómo pinte la terminal.",
    "examples": [
      {
        "id": "asm/entrada-salida/consola/mostrar-color-y-restaurar",
        "title": "Escribir OK en verde y restablecer atributos",
        "instructions": "Emitir una secuencia de color completa y ver el orden exacto de sus bytes.",
        "code": "bits 64\nglobal _start\n\nsection .rodata\n    datos db 27, '[32mOK', 27, '[0m', 10\n    longitud equ $ - datos\n\nsection .text\n_start:\n    mov eax, 1\n    mov edi, 1\n    lea rsi, [rel datos]\n    mov edx, longitud\n    syscall\n    cmp rax, longitud\n    setne dil\n    movzx edi, dil\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  ./main &&\n  ./main | od -An -tx1 -v",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "En una terminal compatible aparece `OK` en verde y el color se restablece. Los bytes son `1b 5b 33 32 6d 4f 4b 1b 5b 30 6d 0a`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
