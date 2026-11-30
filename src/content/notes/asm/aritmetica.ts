// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/aritmetica/definicion",
    "remember": "El ancho fija el patrón de salida. La interpretación con o sin signo determina qué flag interesa.",
    "examples": [
      {
        "id": "asm/aritmetica/definicion/limite-del-byte",
        "title": "Sumar en un byte",
        "instructions": "Sumar 250 y 10 en ocho bits y comprobar qué cabe en el destino.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 250\n    add al, 10\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0x04` y `CF=1`. El resultado sin signo completo es 260 y el byte conserva `260 mod 256`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/add",
    "remember": "`CF` indica acarreo sin signo y `OF` desbordamiento con signo. Pueden tomar valores distintos.",
    "note": "`ADD` define `CF`, `OF`, `SF`, `ZF`, `AF` y `PF`. La fuente admite un inmediato o un registro, y una de las posiciones puede ser memoria en las formas que lo permiten.",
    "examples": [
      {
        "id": "asm/aritmetica/add/sumar-en-ocho-bits",
        "title": "Comparar el acarreo y el desbordamiento en ocho bits",
        "instructions": "Guardar el byte y los flags de dos sumas antes de inspeccionarlos.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x7f\n    add al, 1\n    mov ebx, eax\n    pushfq\n    pop r8\n    mov eax, 0xff\n    add al, 1\n    mov ecx, eax\n    pushfq\n    pop r9\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x ($r8 & 0x801)' \\\n    -ex 'p/x $rcx' \\\n    -ex 'p/x ($r9 & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`0x7f + 1` da `0x80` con `CF=0, OF=1` y máscara `0x800`. `0xff + 1` da `0x00` con `CF=1, OF=0` y máscara `0x1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/adc",
    "remember": "Coloca `ADC` después de la suma de la parte baja. Las instrucciones intermedias deben conservar `CF`.",
    "note": "`MOV` conserva el acarreo entre ambas instrucciones. Al terminar, `ADC` actualiza los mismos flags de estado que `ADD`.",
    "examples": [
      {
        "id": "asm/aritmetica/adc/sumar-acarreo-anterior",
        "title": "Usar el acarreo de una suma previa",
        "instructions": "Hacer que una suma de 32 bits acarree y añadir ese 1 a 10.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0xffffffff\n    add eax, 1\n    mov ebx, 10\n    adc ebx, 0\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/d $ebx' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0`, `EBX = 11` y el nuevo `CF=0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/sub",
    "remember": "En `SUB`, `CF=1` señala que el minuendo sin signo era menor que el sustraendo.",
    "note": "`SUB` define `CF`, `OF`, `SF`, `ZF`, `AF` y `PF`. Una resta con signo fuera de rango se señala con `OF`.",
    "examples": [
      {
        "id": "asm/aritmetica/sub/resta-con-prestamo",
        "title": "Restar 5 a 2 en ocho bits",
        "instructions": "Observar el byte obtenido y los flags de acarreo y desbordamiento.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 2\n    sub al, 5\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0xfd`, cuyo valor con signo es -3. La máscara `0x801` deja `0x1`, con `CF=1` y `OF=0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/sbb",
    "remember": "En una resta por partes, usa `SUB` en la parte baja y `SBB` en la siguiente parte.",
    "note": "`SBB` actualiza los mismos flags que `SUB`. El `CF` resultante es el préstamo de salida.",
    "examples": [
      {
        "id": "asm/aritmetica/sbb/resta-de-dos-dwords",
        "title": "Propagar un préstamo a la parte alta",
        "instructions": "Restar 1 a `0x0000000200000000` con dos registros de 32 bits.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0\n    mov edx, 2\n    sub eax, 1\n    sbb edx, 0\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rdx' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EDX = 0x1` y `EAX = 0xffffffff`, con `CF=0` al finalizar.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/inc-dec",
    "remember": "`INC` y `DEC` conservan `CF`. Para actualizar el acarreo usa `ADD` o `SUB` con 1.",
    "note": "Aunque conservan `CF`, estas instrucciones definen `OF`, `SF`, `ZF`, `AF` y `PF`.",
    "examples": [
      {
        "id": "asm/aritmetica/inc-dec/cruzar-limite-del-byte",
        "title": "Cruzar los extremos con signo y conservar CF",
        "instructions": "Incrementar `0x7f` y decrementar el resultado después de fijar el acarreo inicial.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x7f\n    stc\n    inc al\n    mov ebx, eax\n    pushfq\n    pop r8\n    dec al\n    pushfq\n    pop r9\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x ($r8 & 0x801)' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($r9 & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Tras `INC`, el byte es `0x80`. Tras `DEC`, vuelve a `0x7f`. Ambos resultados dejan `CF=1` y `OF=1` (máscara `0x801`).",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/neg",
    "remember": "Para un operando distinto de cero, `NEG` deja `CF=1`. Negar el mínimo con signo conserva su patrón y activa `OF`.",
    "note": "`NEG` define `OF`, `SF`, `ZF`, `AF` y `PF` además de `CF`. Aquí se observan solo `CF` y `OF`.",
    "examples": [
      {
        "id": "asm/aritmetica/neg/negar-minimo-y-cero",
        "title": "Negar el mínimo con signo y el cero",
        "instructions": "Contrastar ambos casos con operandos de ocho bits.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x80\n    neg al\n    mov ebx, eax\n    pushfq\n    pop r8\n    xor eax, eax\n    neg al\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x ($r8 & 0x801)' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Negar `0x80` produce `0x80` con `CF=1` y `OF=1`. Negar cero produce cero con `CF=0` y `OF=0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/mul",
    "remember": "Para un operando dword, el producto completo queda en `EDX:EAX`. `CF` y `OF` señalan si la mitad alta es distinta de cero.",
    "note": "Para byte, el producto queda en `AX`. Para word o qword queda en `DX:AX` o `RDX:RAX`. Los flags `SF`, `ZF`, `AF` y `PF` quedan indefinidos.",
    "examples": [
      {
        "id": "asm/aritmetica/mul/producto-sin-signo-en-dos-partes",
        "title": "Leer un producto que ocupa dos dwords",
        "instructions": "Multiplicar `0xffffffff` por dos y observar las dos mitades.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0xffffffff\n    mov ecx, 2\n    mul ecx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rdx' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EDX:EAX = 0x00000001:0xfffffffe`. `CF=1` y `OF=1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/imul",
    "remember": "En la forma truncada, `CF` y `OF` señalan que el producto completo con signo no cabe en el destino.",
    "note": "`SF`, `ZF`, `AF` y `PF` quedan indefinidos. En la forma de tres operandos el último es un inmediato.",
    "examples": [
      {
        "id": "asm/aritmetica/imul/producto-truncado-a-dword",
        "title": "Detectar un producto con signo fuera del rango de EAX",
        "instructions": "Multiplicar `0x40000000` por dos con tres operandos y observar los flags definidos.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x40000000\n    imul eax, eax, 2\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x801)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0x80000000` y `CF=1` y `OF=1`. El producto positivo 2147483648 excede el máximo con signo de 32 bits.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/div",
    "remember": "Con `div ecx` el dividendo está en `EDX:EAX`, el cociente queda en `EAX` y el resto en `EDX`.",
    "note": "Para dividir un valor sin signo que cabe en `EAX`, pon `EDX` a cero. Un divisor cero o un cociente fuera de rango genera `#DE`. Los flags de estado de `DIV` quedan indefinidos.",
    "examples": [
      {
        "id": "asm/aritmetica/div/dividir-diecisiete",
        "title": "Dividir diecisiete entre cinco sin signo",
        "instructions": "Preparar `EDX:EAX` para el valor 17 y leer cociente y resto después de la división.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 17\n    xor edx, edx\n    mov ecx, 5\n    div ecx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $edx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 3` y `EDX = 2`. Se cumple `17 = 5 × 3 + 2`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/idiv",
    "remember": "Usa `CDQ` para preparar `EDX:EAX` a partir de un entero con signo de 32 bits. Con `idiv ecx`, el cociente queda en `EAX` y el resto en `EDX`.",
    "note": "La CPU genera `#DE` si el divisor es cero o si el cociente no cabe en el destino con signo. `IDIV` deja indefinidos los flags de estado.",
    "examples": [
      {
        "id": "asm/aritmetica/idiv/dividir-menos-diecisiete",
        "title": "Dividir -17 entre 5",
        "instructions": "Extender -17 con `CDQ` y leer los dos resultados con signo.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, -17\n    cdq\n    mov ecx, 5\n    idiv ecx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d (int) $eax' \\\n    -ex 'p/d (int) $edx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Cociente -3 y resto -2. Se cumple `-17 = 5 × (-3) + (-2)`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/aritmetica/idiv/divisor-cero",
        "title": "Observar la excepción de divisor cero",
        "instructions": "Detener en GDB un programa de ejemplo que divide por cero.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov eax, 17\n    cdq\n    xor ecx, ecx\n    idiv ecx\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' \\\n    -ex 'handle SIGFPE stop print nopass' \\\n    -ex 'run' \\\n    -ex 'x/i $pc' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "error-ejecucion",
        "textOutput": "La instrucción `idiv ecx` produce `#DE`. Linux entrega `SIGFPE` al proceso y GDB muestra la instrucción que falló.",
        "resultLabel": "Ver error de ejecución esperado",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/aritmetica/idiv/cociente-fuera-de-rango",
        "title": "Observar la excepción de cociente fuera de rango",
        "instructions": "Dividir el mínimo con signo de 32 bits entre -1 y detenerse en la instrucción que lo intenta.",
        "code": "bits 64\nglobal _start\n\nsection .text\n_start:\n    mov eax, 0x80000000\n    cdq\n    mov ecx, -1\n    idiv ecx\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' \\\n    -ex 'handle SIGFPE stop print nopass' \\\n    -ex 'run' \\\n    -ex 'x/i $pc' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "error-ejecucion",
        "textOutput": "El cociente matemático 2147483648 excede el rango de `EAX` con signo. `IDIV` produce `#DE` y GDB se detiene por `SIGFPE`.",
        "resultLabel": "Ver error de ejecución esperado",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/extension-acumulador",
    "remember": "La anchura crece dentro del acumulador. Para preparar la mitad alta del dividendo usa `CWD`, `CDQ` o `CQO`.",
    "note": "Las tres instrucciones conservan los flags de estado. En modo de 64 bits, `CWDE` escribe `EAX` y limpia la parte alta de `RAX`.",
    "examples": [
      {
        "id": "asm/aritmetica/extension-acumulador/ampliar-al-a-rax",
        "title": "Ampliar el mismo número tres veces",
        "instructions": "Guardar las representaciones intermedias de -128 en 16 y 32 bits y observar la final de 64.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x80\n    cbw\n    movzx ebx, ax\n    cwde\n    mov ecx, eax\n    cdqe\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rcx' \\\n    -ex 'p/x $rax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 0xff80` guarda la vista de 16 bits y `ECX = 0xffffff80` la de 32. `RAX = 0xffffffffffffff80`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/extension-dividendo",
    "remember": "Elige la extensión del mismo ancho que el divisor. La parte baja conserva su valor.",
    "note": "Cada instrucción conserva los flags de estado. En el ejemplo `0x8000` es negativo en 16 bits y positivo en 32.",
    "examples": [
      {
        "id": "asm/aritmetica/extension-dividendo/replicar-signo-del-dividendo",
        "title": "Comparar qué bit de signo se replica",
        "instructions": "Inspeccionar una extensión desde AX, otra desde EAX y otra desde RAX.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x8000\n    xor edx, edx\n    cwd\n    movzx ebx, dx\n    cdq\n    mov ecx, edx\n    mov rax, -1\n    cqo\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rcx' \\\n    -ex 'p/x $rdx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`CWD` produce `DX = 0xffff` (copia en `EBX`), `CDQ` produce `EDX = 0` (copia en `ECX`) y `CQO` produce `RDX = 0xffffffffffffffff`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/aritmetica/multiprecision",
    "remember": "Para sumar, usa `ADD` en la parte baja y `ADC` en las partes siguientes. Para restar usa `SUB` y `SBB`.",
    "note": "En el ejemplo, cada operando tiene dos qwords. `CF` después de la última instrucción indica un acarreo fuera de los 128 bits.",
    "examples": [
      {
        "id": "asm/aritmetica/multiprecision/suma-de-128-bits",
        "title": "Sumar dos enteros de 128 bits",
        "instructions": "Forzar un acarreo en el qword bajo y sumarlo al qword alto.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov rax, -1\n    mov edx, 1\n    mov ebx, 1\n    mov ecx, 2\n    add rax, rbx\n    adc rdx, rcx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rdx' \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`RDX:RAX = 0x0000000000000004:0x0000000000000000`, con `CF=0` al terminar.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
