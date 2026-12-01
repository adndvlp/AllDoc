// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/transferencia/definicion",
    "remember": "`[dato]` designa el contenido de memoria en la dirección de `dato`. La etiqueta identifica la dirección.",
    "examples": [
      {
        "id": "asm/transferencia/definicion/leer-memoria",
        "title": "Leer un valor de memoria",
        "instructions": "Leer los cuatro bytes de `dato` en `EDI` y usar el valor como estado de salida.",
        "code": "bits 64\ndefault rel\nglobal _start\n\nsection .rodata\ndato: dd 7\n\nsection .text\n_start:\n    mov edi, [dato]\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado de salida: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 7. El propio programa no escribe en stdout.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/mov",
    "remember": "En x86-64, escribir en `EAX` pone a cero los 32 bits altos de `RAX`.",
    "note": "El `MOV` general admite un registro o memoria como destino y un registro, memoria o un inmediato como fuente, según la forma. Una copia entre dos ubicaciones de memoria requiere un registro intermedio. Especifica el tamaño con `byte`, `word`, `dword` o `qword` si no se deduce del otro operando.",
    "examples": [
      {
        "id": "asm/transferencia/mov/escritura-eax-64",
        "title": "Escritura de EAX en modo de 64 bits",
        "instructions": "Observar qué ocurre con la parte alta de `RAX` al escribir `EAX`.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov rax, -1\n    mov eax, 42\n    mov rdi, rax\n    mov eax, 60\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  { ./main; printf 'Estado de salida: %s\\n' \"$?\"; }",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "estado",
        "textOutput": "Estado de salida 42. Para observar `RAX = 0x000000000000002a` antes de que cambie, abre `gdb ./main` y usa `break _start`, `run`, dos veces `si` y `p/x $rax`.",
        "resultLabel": "Ver estado esperado",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/transferencia/mov/dos-operandos-en-memoria",
        "title": "Intentar una copia directa entre dos ubicaciones de memoria",
        "instructions": "Aislar la restricción de operandos indicando de forma explícita un ancho de 32 bits.",
        "code": "bits 64\nsection .text\n    mov dword [rax], [rbx]",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "error-ensamblado",
        "textOutput": "NASM rechaza la combinación de dos operandos explícitos de memoria. El diagnóstico señala la línea 3 y el ensamblador termina con estado distinto de cero.",
        "resultLabel": "Ver diagnóstico de ensamblado esperado",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/transferencia/mov/copia-con-registro",
        "title": "Copiar el dword mediante un registro",
        "instructions": "Leer desde `RBX` a `ECX` y usar `ECX` para escribir en la dirección que contiene `RAX`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\norigen: dd 0x12345678\n\nsection .data\ndestino: dd 0\n\nsection .text\n_start:\n    lea rbx, [rel origen]\n    lea rax, [rel destino]\n    mov ecx, [rbx]\n    mov [rax], ecx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $ecx' \\\n    -ex 'x/4bx $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`ECX = 0x12345678` y los bytes escritos en el destino son `78 56 34 12`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/movzx",
    "remember": "Con `movzx eax, byte [dato]` se amplía a 32 bits y la escritura de `EAX` limpia la mitad alta de `RAX`.",
    "note": "`MOVZX` conserva los flags de estado. Para pasar de 32 a 64 bits con extensión por ceros, basta usar `MOV` con un destino de 32 bits en modo de 64 bits.",
    "examples": [
      {
        "id": "asm/transferencia/movzx/byte-sin-signo",
        "title": "Leer 0x80 como byte sin signo",
        "instructions": "Partir de todos los bits de `RAX` en uno y observar qué bits quedan tras `MOVZX`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\ndato: db 0x80\n\nsection .text\n_start:\n    mov rax, -1\n    movzx eax, byte [rel dato]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RAX = 0x0000000000000080`, que representa 128.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/movsx-movsxd",
    "remember": "El ancho del destino fija dónde termina la extensión. Una escritura de 32 bits limpia la mitad alta del registro de 64 bits.",
    "note": "`MOVSX` y `MOVSXD` conservan los flags de estado.",
    "examples": [
      {
        "id": "asm/transferencia/movsx-movsxd/byte-y-dword-con-signo",
        "title": "Comparar la extensión con destino de 32 y de 64 bits",
        "instructions": "Extender `0x80` a 64 y 32 bits, y ampliar el dword `0x80000000` a 64 bits.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\nsigno8: db 0x80\nsigno32: dd 0x80000000\n\nsection .text\n_start:\n    movsx rax, byte [rel signo8]\n    movsxd rbx, dword [rel signo32]\n    movsx ecx, byte [rel signo8]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rcx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RAX = 0xffffffffffffff80`, `RBX = 0xffffffff80000000` y `RCX = 0x00000000ffffff80`. GDB puede omitir los ceros a la izquierda.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/lea",
    "remember": "`lea rax, [rbx + 4]` deja una dirección. `mov ecx, [rax]` lee los cuatro bytes que empiezan en esa dirección.",
    "note": "La fuente se escribe como un operando de memoria y `LEA` conserva los flags de estado.",
    "related": [
      "lenguajes/asm/transferencia/base-indice",
      "lenguajes/asm/transferencia/mov"
    ],
    "examples": [
      {
        "id": "asm/transferencia/lea/direccion-y-lectura",
        "title": "Separar el cálculo de dirección de la lectura",
        "instructions": "Calcular la dirección del segundo dword, cargar su valor y observar los ocho bytes originales.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\nvalores: dd 7, 42\n\nsection .text\n_start:\n    lea rbx, [rel valores]\n    lea rax, [rbx + 4]\n    mov ecx, [rax]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x ($rax - $rbx)' \\\n    -ex 'p/x $ecx' \\\n    -ex 'x/8bx $rbx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RAX - RBX = 0x4` y `ECX = 0x2a`. Desde `RBX` aparecen los bytes `07 00 00 00 2a 00 00 00`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/xchg",
    "remember": "Cada operando recibe el valor que el otro tenía antes del intercambio.",
    "note": "`XCHG` conserva los flags de estado. La forma con memoria activa el protocolo de bloqueo implícito de la CPU. El ejemplo usa dos registros.",
    "examples": [
      {
        "id": "asm/transferencia/xchg/intercambiar-dos-registros",
        "title": "Intercambiar EAX y EBX",
        "instructions": "Asignar valores distintos a los dos registros y observarlos después de `XCHG`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 7\n    mov ebx, 42\n    xchg eax, ebx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $eax' \\\n    -ex 'p/x $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0x2a` y `EBX = 0x7`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/inmediato-registro",
    "remember": "Después de copiar un registro, una escritura posterior al origen deja intacta la copia.",
    "examples": [
      {
        "id": "asm/transferencia/inmediato-registro/copiar-sin-vincular",
        "title": "Copiar un inmediato y después un registro",
        "instructions": "Guardar 42 en `EAX`, copiarlo a `EBX` y después cambiar solo `EAX`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 42\n    mov ebx, eax\n    mov eax, 7\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $eax' \\\n    -ex 'p/x $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0x7` y `EBX = 0x2a`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/indirecto",
    "remember": "`RBX` contiene la dirección. El valor obtenido por `mov eax, [rbx]` sale de cuatro bytes en esa dirección.",
    "examples": [
      {
        "id": "asm/transferencia/indirecto/cargar-desde-registro",
        "title": "Leer un dato a través de un puntero",
        "instructions": "Cargar en `RBX` la dirección del dato y comparar la lectura en `EAX` con los bytes de memoria.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\nvalor: dd 0x12345678\n\nsection .text\n_start:\n    lea rbx, [rel valor]\n    mov eax, [rbx]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $eax' \\\n    -ex 'x/4bx $rbx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0x12345678`. `x/4bx $rbx` muestra `78 56 34 12`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/base-indice",
    "remember": "En un arreglo de dwords, una escala 4 convierte el índice de elemento en un desplazamiento en bytes.",
    "note": "En esta forma de 64 bits, `RSP` puede actuar como base. El campo de índice no permite `RSP`.",
    "examples": [
      {
        "id": "asm/transferencia/base-indice/elegir-dword-indexado",
        "title": "Sumar un índice escalado y un desplazamiento",
        "instructions": "Con un índice de 1 y desplazamiento adicional de 4, leer el dword situado ocho bytes después de la base.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\nvalores: dd 8, 21, 42, 47\n\nsection .text\n_start:\n    lea rbx, [rel valores]\n    mov ecx, 1\n    mov eax, [rbx + rcx*4 + 4]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rcx' \\\n    -ex 'p/x $eax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RCX = 0x1` y `EAX = 0x2a`. La suma `1 × 4 + 4` elige el tercer elemento.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/rip-relativo",
    "remember": "`[rel dato]` solicita la forma relativa a `RIP`. El enlace resuelve el desplazamiento cuando el símbolo está en otra sección.",
    "note": "En esta forma se usa un desplazamiento constante codificado junto a la instrucción.",
    "examples": [
      {
        "id": "asm/transferencia/rip-relativo/relocacion-rip",
        "title": "Relacionar el desplazamiento, la relocación y el dato",
        "instructions": "Inspeccionar el objeto y después leer el dato mediante una instrucción relativa a `RIP` en el ejecutable.",
        "code": "bits 64\nglobal _start, observar\n\nsection .rodata\ndato: dd 0x12345678\n\nsection .text\n_start:\n    mov ebx, [rel dato]\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  objdump -d -M intel main.o && readelf -r main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`objdump` muestra una referencia con base `rip`, `readelf` muestra una relocación `R_X86_64_PC32` hacia `.rodata` y, tras enlazar, `RBX = 0x12345678`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/transferencia/tamano-operando",
    "remember": "`mov byte [destino], 7` escribe un byte. `mov dword [destino], 7` escribe cuatro.",
    "examples": [
      {
        "id": "asm/transferencia/tamano-operando/inmediato-sin-ancho",
        "title": "Ensamblar una escritura de ancho ambiguo",
        "instructions": "Observar por qué el valor inmediato por sí solo permite más de un ancho.",
        "code": "bits 64\nsection .data\ndestino: db 0, 0xaa\n\nsection .text\n    mov [rel destino], 7",
        "filename": "main.asm",
        "commands": "nasm -f elf64 main.asm -o main.o",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "error-ensamblado",
        "textOutput": "NASM informa que falta especificar el tamaño de la operación en la línea 6.",
        "resultLabel": "Ver diagnóstico de ensamblado esperado",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/transferencia/tamano-operando/escribir-solo-un-byte",
        "title": "Escribir un byte explícito y conservar el vecino",
        "instructions": "Especificar `byte` y comprobar los dos bytes contiguos después de la escritura.",
        "code": "bits 64\nglobal _start, observar\n\nsection .data\ndestino: db 0, 0xaa\n\nsection .text\n_start:\n    lea rax, [rel destino]\n    mov byte [rax], 7\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'x/2bx $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Los bytes en el destino son `07 aa`. El segundo byte conserva `0xaa`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
