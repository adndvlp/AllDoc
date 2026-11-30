// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/estructuras/definicion",
    "remember": "Conoce la base, el tamaño de los elementos o campos y la longitud antes de formar una dirección.",
    "note": "Aquí cada campo ocupa un dword de 4 bytes. El desplazamiento del segundo campo es 4 bytes desde la base del registro.",
    "examples": [
      {
        "id": "asm/estructuras/definicion/leer-dos-campos",
        "title": "Leer dos campos de un registro",
        "instructions": "Inspeccionar un identificador y una cantidad desde la misma dirección base.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    registro dd 7, 42\n\nsection .text\n_start:\n    lea rsi, [rel registro]\n    mov eax, [rsi]\n    mov edx, [rsi + 4]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $edx' \\\n    -ex 'x/8bx $rsi' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Identificador `7`, cantidad `42`. Bytes `07 00 00 00 2a 00 00 00`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/punteros",
    "remember": "Usa `LEA` para obtener una dirección y los corchetes de `MOV` para leer en ella.",
    "note": "El registro `RSI` conserva la dirección del dword. Leerlo hacia `EAX` carga 4 bytes.",
    "examples": [
      {
        "id": "asm/estructuras/punteros/pasar-direccion",
        "title": "Calcular una dirección y leer el dato",
        "instructions": "Medir la distancia entre dos dwords y leer el segundo por su dirección.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    datos dd 7, 42\n\nsection .text\n_start:\n    lea rsi, [rel datos]\n    lea rdi, [rsi + 4]\n    mov eax, [rdi]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d ($rdi - $rsi)' \\\n    -ex 'p/d $eax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El puntero avanza `4 bytes` y `EAX = 42`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/arreglos",
    "remember": "Un índice de elementos y un desplazamiento en bytes tienen unidades distintas.",
    "note": "Cada `dd` reserva 4 bytes. El contador `cantidad` se calcula al ensamblar. Con seis elementos, los índices válidos van de 0 a 5.",
    "examples": [
      {
        "id": "asm/estructuras/arreglos/indice-escalado",
        "title": "Leer el elemento de índice dos",
        "instructions": "Consultar un dword mediante índice escalado y verificar la cantidad de elementos.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    valores dd -7, 0, 12, -3, 12, 5\n    cantidad equ ($ - valores) / 4\n\nsection .text\n_start:\n    lea rsi, [rel valores]\n    mov ecx, 2\n    mov eax, [rsi + rcx*4]\n    mov edx, cantidad\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $edx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`valores[2] = 12` y hay `6` elementos.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/recorrido",
    "remember": "Comprueba si hay elementos antes de leer el primero. Extiende cada dword con signo antes de sumarlo en 64 bits.",
    "note": "La suma del vacío es 0. `EBX` indica si existen extremos. Con `EBX = 0`, los registros de mínimo y máximo quedan fuera del resultado.",
    "examples": [
      {
        "id": "asm/estructuras/recorrido/vector-base",
        "title": "Reducir un vector de seis enteros",
        "instructions": "Acumular con signo y obtener extremos aunque haya valores repetidos.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    valores dd -7, 0, 12, -3, 12, 5\n    cantidad equ ($ - valores) / 4\n\nsection .text\n_start:\n    lea rsi, [rel valores]\n    mov ecx, cantidad\n    xor eax, eax\n    xor ebx, ebx\n    test ecx, ecx\n    jz observar\n    mov ebx, 1\n    mov r8d, [rsi]\n    mov r9d, r8d\n.siguiente:\n    movsxd rdx, dword [rsi]\n    add rax, rdx\n    cmp edx, r8d\n    cmovl r8d, edx\n    cmp edx, r9d\n    cmovg r9d, edx\n    add rsi, 4\n    dec ecx\n    jnz .siguiente\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d $r8d' \\\n    -ex 'p/d $r9d' \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Con `EBX = 1` el vector tiene suma 19, mínimo -7 y máximo 12.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/estructuras/recorrido/vector-vacio",
        "title": "Reducir un vector vacío",
        "instructions": "Pasar longitud cero y verificar que la rama vacía evita la lectura del puntero.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    xor esi, esi\n    xor ecx, ecx\n    xor eax, eax\n    xor ebx, ebx\n    test ecx, ecx\n    jz observar\n    mov ebx, 1\n    mov r8d, [rsi]\n    mov r9d, r8d\n.siguiente:\n    movsxd rdx, dword [rsi]\n    add rax, rdx\n    cmp edx, r8d\n    cmovl r8d, edx\n    cmp edx, r9d\n    cmovg r9d, edx\n    add rsi, 4\n    dec ecx\n    jnz .siguiente\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Con `EBX = 0` hay suma 0 y mínimo y máximo ausentes.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/estructuras/recorrido/vector-extremos",
        "title": "Reducir los extremos de un dword",
        "instructions": "Verificar la suma y las comparaciones con los límites del entero de 32 bits.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    valores dd -2147483648, 2147483647, 2147483647\n    cantidad equ ($ - valores) / 4\n\nsection .text\n_start:\n    lea rsi, [rel valores]\n    mov ecx, cantidad\n    xor eax, eax\n    xor ebx, ebx\n    test ecx, ecx\n    jz observar\n    mov ebx, 1\n    mov r8d, [rsi]\n    mov r9d, r8d\n.siguiente:\n    movsxd rdx, dword [rsi]\n    add rax, rdx\n    cmp edx, r8d\n    cmovl r8d, edx\n    cmp edx, r9d\n    cmovg r9d, edx\n    add rsi, 4\n    dec ecx\n    jnz .siguiente\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d $r8d' \\\n    -ex 'p/d $r9d' \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Con `EBX = 1` hay suma 2147483646, mínimo -2147483648 y máximo 2147483647.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/estructuras/recorrido/suma-de-64-bits",
        "title": "Sumar por encima del máximo de 32 bits",
        "instructions": "Observar una suma positiva que excede un entero con signo de 32 bits.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    valores dd 2147483647, 1\n    cantidad equ ($ - valores) / 4\n\nsection .text\n_start:\n    lea rsi, [rel valores]\n    mov ecx, cantidad\n    xor eax, eax\n    xor ebx, ebx\n    test ecx, ecx\n    jz observar\n    mov ebx, 1\n    mov r8d, [rsi]\n    mov r9d, r8d\n.siguiente:\n    movsxd rdx, dword [rsi]\n    add rax, rdx\n    cmp edx, r8d\n    cmovl r8d, edx\n    cmp edx, r9d\n    cmovg r9d, edx\n    add rsi, 4\n    dec ecx\n    jnz .siguiente\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d $r8d' \\\n    -ex 'p/d $r9d' \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Con `EBX = 1` hay suma 2147483648, mínimo 1 y máximo 2147483647.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/matrices",
    "remember": "En orden por filas, el desplazamiento es `(fila × columnas + columna) × tamaño`.",
    "note": "La matriz tiene 2 filas y 3 columnas de dwords. El ejemplo fija ambos índices dentro de rango. Si son variables, valida cada uno antes de calcular el desplazamiento.",
    "examples": [
      {
        "id": "asm/estructuras/matrices/fila-uno-columna-dos",
        "title": "Leer fila uno, columna dos",
        "instructions": "Calcular el desplazamiento desde el inicio y leer el último elemento de la matriz.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    matriz dd 1, 2, 3, 4, 5, 6\n\nsection .text\n_start:\n    lea rsi, [rel matriz]\n    mov eax, 1\n    imul eax, 3\n    add eax, 2\n    shl eax, 2\n    mov edx, [rsi + rax]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $rax' \\\n    -ex 'p/d $edx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El desplazamiento es `20 bytes` y `matriz[1][2] = 6`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/struc",
    "remember": "Define el tipo una vez y referencia sus campos por símbolo. Reserva o inicializa memoria para cada instancia.",
    "note": "En este diseño la cantidad ocupa 4 bytes y el código ocupa 1. El bloque `STRUC` genera constantes. La instancia se materializa en `.rodata`.",
    "examples": [
      {
        "id": "asm/estructuras/struc/instanciar-registro",
        "title": "Definir e inicializar un registro",
        "instructions": "Leer los offsets simbólicos y los valores materializados por ISTRUC.",
        "code": "bits 64\nglobal _start, observar\n\nstruc registro\n    .cantidad: resd 1\n    .codigo: resb 1\nendstruc\n\nsection .rodata\n    pieza:\n        istruc registro\n            at registro.cantidad, dd 42\n            at registro.codigo, db 7\n        iend\n\nsection .text\n_start:\n    lea rsi, [rel pieza]\n    mov eax, [rsi + registro.cantidad]\n    movzx edx, byte [rsi + registro.codigo]\n    mov r8d, registro.cantidad\n    mov r9d, registro.codigo\n    mov r10d, registro_size\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $r8d' \\\n    -ex 'p/d $r9d' \\\n    -ex 'p/d $r10d' \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $edx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Offsets `0 y 4`, tamaño `5 bytes`, cantidad `42` y código `7`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/padding",
    "remember": "El paso entre registros incluye los bytes de relleno, aunque ningún campo los use.",
    "note": "El ejemplo alinea la base a 4 bytes y reserva 3 bytes tras cada etiqueta. Para compartir una estructura con C, comprueba sus offsets, alineación y tamaño con el ABI y las herramientas del compilador.",
    "examples": [
      {
        "id": "asm/estructuras/padding/dos-registros-con-relleno",
        "title": "Leer el segundo registro con relleno",
        "instructions": "Comprobar offsets y paso de un registro con una etiqueta de un byte y una cantidad de cuatro.",
        "code": "bits 64\nglobal _start, observar\n\nstruc registro\n    .etiqueta: resb 1\n    .relleno: resb 3\n    .cantidad: resd 1\nendstruc\n\nsection .rodata\n    align 4\n    piezas:\n        istruc registro\n            at registro.etiqueta, db 7\n            at registro.relleno, db 0, 0, 0\n            at registro.cantidad, dd 42\n        iend\n        istruc registro\n            at registro.etiqueta, db 8\n            at registro.relleno, db 0, 0, 0\n            at registro.cantidad, dd 99\n        iend\n\nsection .text\n_start:\n    lea rsi, [rel piezas]\n    lea rdi, [rsi + registro_size]\n    movzx eax, byte [rdi + registro.etiqueta]\n    mov edx, [rdi + registro.cantidad]\n    mov r8d, registro.etiqueta\n    mov r9d, registro.cantidad\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $r8d' \\\n    -ex 'p/d $r9d' \\\n    -ex 'p/d ($rdi - $rsi)' \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $edx' \\\n    -ex 'x/8bx $rdi' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El desplazamiento de la etiqueta, el de la cantidad y el paso son `0, 4 y 8` bytes. El segundo registro tiene etiqueta `8`, cantidad `99` y bytes `08 00 00 00 63 00 00 00`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/busqueda-ordenacion",
    "remember": "Comprueba el límite antes de leer. Para ordenar enteros con signo, usa condiciones de comparación con signo.",
    "note": "La búsqueda devuelve el primer índice que coincide o `−1` si no encuentra el valor. La ordenación modifica el vector y conserva los duplicados.",
    "examples": [
      {
        "id": "asm/estructuras/busqueda-ordenacion/buscar-primera-coincidencia",
        "title": "Buscar la primera coincidencia",
        "instructions": "Buscar el primer 12 y comprobar que 99 no aparece.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    valores dd -7, 0, 12, -3, 12, 5\n    cantidad equ ($ - valores) / 4\n\nsection .text\n_start:\n    lea rsi, [rel valores]\n    mov ecx, cantidad\n    mov edx, 12\n    call buscar\n    mov r8d, eax\n    mov edx, 99\n    call buscar\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nbuscar:\n    xor eax, eax\n.siguiente:\n    cmp eax, ecx\n    jae .ausente\n    cmp dword [rsi + rax*4], edx\n    je .fin\n    inc eax\n    jmp .siguiente\n.ausente:\n    mov eax, -1\n.fin:\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $r8d' \\\n    -ex 'p/d $eax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "La primera coincidencia de `12` está en el índice `2`. Para `99`, el índice es `-1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/estructuras/busqueda-ordenacion/ordenar-vector",
        "title": "Ordenar los enteros por inserción",
        "instructions": "Ordenar el vector base, manteniendo los dos valores 12.",
        "code": "bits 64\nglobal _start, observar\n\nsection .data\n    valores dd -7, 0, 12, -3, 12, 5\n    cantidad equ ($ - valores) / 4\n\nsection .text\n_start:\n    lea rsi, [rel valores]\n    mov ecx, 1\n.siguiente:\n    cmp ecx, cantidad\n    jae observar\n    mov eax, [rsi + rcx*4]\n    mov edx, ecx\n.desplazar:\n    test edx, edx\n    jz .insertar\n    mov r8d, [rsi + rdx*4 - 4]\n    cmp r8d, eax\n    jle .insertar\n    mov [rsi + rdx*4], r8d\n    dec edx\n    jmp .desplazar\n.insertar:\n    mov [rsi + rdx*4], eax\n    inc ecx\n    jmp .siguiente\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/6dw $rsi' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "En memoria quedan `-7, -3, 0, 5, 12, 12`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/estructuras/limites",
    "remember": "Compara el índice con la cantidad antes de leer. Un índice negativo de 32 bits queda fuera de rango al compararlo sin signo.",
    "note": "El índice llega en `EDI`. `JAE` rechaza tanto el índice 6 como el patrón de bits de −1. En la rama de error, `EDX = 0` marca la lectura rechazada y `EAX` se pone a cero.",
    "examples": [
      {
        "id": "asm/estructuras/limites/validar-antes-de-leer",
        "title": "Aceptar el último índice y rechazar dos índices inválidos",
        "instructions": "Probar los índices 5, 6 y −1 y medir qué lecturas fueron válidas.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\n    valores dd -7, 0, 12, -3, 12, 5\n\nsection .text\n_start:\n    lea rsi, [rel valores]\n    mov edi, 5\n    call leer\n    mov r8d, eax\n    mov r9d, edx\n    mov edi, 6\n    call leer\n    mov r10d, edx\n    mov edi, -1\n    call leer\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\nleer:\n    cmp edi, 6\n    jae .fuera\n    mov eax, [rsi + rdi*4]\n    mov edx, 1\n    ret\n.fuera:\n    xor eax, eax\n    xor edx, edx\n    ret",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $r8d' \\\n    -ex 'p/d $r9d' \\\n    -ex 'p/d $r10d' \\\n    -ex 'p/d $edx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El índice `5` devuelve el valor `5` y el indicador `1`. Los índices `6` y `-1` devuelven el indicador `0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
