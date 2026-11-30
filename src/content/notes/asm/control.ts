// Generado desde specs/asm.md por scripts/prepare-asm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm/control/definicion",
    "remember": "Una comparación fija los flags y un salto condicional elige la siguiente ruta.",
    "examples": [
      {
        "id": "asm/control/definicion/saltar-segun-comparacion",
        "title": "Elegir una ruta después de comparar",
        "instructions": "Ver a qué asignación llega la CPU cuando los valores son iguales.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 9\n    cmp eax, 9\n    je .coincide\n    mov ebx, 7\n    jmp observar\n.coincide:\n    mov ebx, 42\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 42`. El salto tomado omite la asignación que deja `EBX = 7`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/cmp",
    "remember": "El orden de los operandos importa. Después de `cmp eax, ebx`, las condiciones comparan `EAX` frente a `EBX`.",
    "note": "`CMP` define los mismos flags de estado que `SUB`. Verifica `ZF` para igualdad, `CF` para orden sin signo y `SF` junto con `OF` para orden con signo.",
    "examples": [
      {
        "id": "asm/control/cmp/igualdad-sin-escribir",
        "title": "Comprobar igualdad y conservar el registro",
        "instructions": "Comparar 42 consigo mismo e inspeccionar `EAX`, `ZF` y `CF`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 42\n    cmp eax, 42\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/x ($eflags & 0x41)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 42`, `ZF=1` y `CF=0`. La máscara `0x41` queda en `0x40`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/test",
    "remember": "`test eax, eax` activa `ZF` si `EAX` es cero. Una máscara permite consultar solo ciertos bits.",
    "note": "`TEST` define `SF`, `ZF` y `PF`, limpia `CF` y `OF` y deja `AF` indefinido.",
    "examples": [
      {
        "id": "asm/control/test/probar-mascara-cero",
        "title": "Consultar un bit apagado",
        "instructions": "Seleccionar el bit 1 de `0x84` y observar el resultado en `ZF`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x84\n    test eax, 0x02\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x ($eflags & 0x40)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 0x84`. El AND con `0x02` da cero y deja `ZF=1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/jmp",
    "remember": "Con una etiqueta, el ensamblador codifica el desplazamiento al destino. `jmp rax` usa la dirección que contiene `RAX`.",
    "note": "`JMP` conserva los flags. El ejemplo usa un salto directo cercano.",
    "examples": [
      {
        "id": "asm/control/jmp/omitir-asignacion",
        "title": "Saltar por encima de una instrucción",
        "instructions": "Asignar 7 y saltar a la observación antes de que otra instrucción cambie `EAX`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 7\n    jmp observar\n    mov eax, 99\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 7`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/jcc-igualdad",
    "remember": "Usa los nombres de igualdad después de `CMP` y los nombres de cero cuando la condición se refiere a un resultado.",
    "examples": [
      {
        "id": "asm/control/jcc-igualdad/comparar-igual-y-distinto",
        "title": "Distinguir valores iguales y distintos",
        "instructions": "Usar `JNE` con dos valores iguales y `JE` con dos valores distintos.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 42\n    xor ebx, ebx\n    xor ecx, ecx\n    cmp eax, 42\n    jne .siguiente\n    mov ebx, 1\n.siguiente:\n    cmp eax, 41\n    je observar\n    mov ecx, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rcx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 1` y `ECX = 1`. Se recorrió la rama de igualdad en la primera comparación y la de desigualdad en la segunda.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/jcc-signo",
    "remember": "`JG` exige `ZF=0` y `SF=OF`. `JLE` salta con `ZF=1` o `SF≠OF`.",
    "note": "En este ejemplo las dos ramas reutilizan los flags del mismo `CMP`. `MOV` y los saltos los conservan.",
    "examples": [
      {
        "id": "asm/control/jcc-signo/mismos-bits-dos-ordenes",
        "title": "Leer los mismos bits con y sin signo",
        "instructions": "Comparar `0x80000000` y `0x7fffffff` y registrar qué interpretaciones toman los saltos.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x80000000\n    mov edx, 0x7fffffff\n    xor ebx, ebx\n    xor ecx, ecx\n    cmp eax, edx\n    jl .menor_con_signo\n    jmp .orden_sin_signo\n.menor_con_signo:\n    mov ebx, 1\n.orden_sin_signo:\n    ja .mayor_sin_signo\n    jmp observar\n.mayor_sin_signo:\n    mov ecx, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rcx' \\\n    -ex 'p/x ($eflags & 0x8c1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El primer valor es menor con signo y mayor sin signo. `EBX = 1` y `ECX = 1`. El `CMP` deja `SF=0` y `OF=1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/jcc-sin-signo",
    "remember": "Los nombres above y below corresponden al orden sin signo. `JB` y `JC` comparten condición.",
    "examples": [
      {
        "id": "asm/control/jcc-sin-signo/cero-contra-maximo",
        "title": "Comparar cero con el mayor dword sin signo",
        "instructions": "Saltar si cero está por debajo de `0xffffffff` en la interpretación sin signo.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    xor eax, eax\n    xor ebx, ebx\n    mov edx, 0xffffffff\n    cmp eax, edx\n    jb .por_debajo\n    jmp observar\n.por_debajo:\n    mov ebx, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x ($eflags & 1)' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 1` y `CF=1`. Cero es menor que 4294967295.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/jcc-flags",
    "remember": "Coloca el salto después de la instrucción que define el flag que quieres comprobar.",
    "note": "Las formas con `N` consultan el estado opuesto. Por ejemplo, `JNO` salta si `OF=0`.",
    "examples": [
      {
        "id": "asm/control/jcc-flags/detectar-of-con-jo",
        "title": "Saltar al desbordar un byte con signo",
        "instructions": "Consultar `OF` después de sumar a `0x7f`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 0x7f\n    xor ebx, ebx\n    add al, 1\n    jo .fuera_de_rango\n    jmp observar\n.fuera_de_rango:\n    mov ebx, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x $rbx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`AL = 0x80` y `EBX = 1`. `JO` tomó la rama de desbordamiento.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/setcc",
    "remember": "Con `setl bl` cambias `BL`. Usa `MOVZX` para obtener un booleano de ancho completo.",
    "note": "`SETcc` conserva los flags de la comparación.",
    "examples": [
      {
        "id": "asm/control/setcc/convertir-menor-en-uno",
        "title": "Guardar una comparación como booleano",
        "instructions": "Escribir el resultado con signo en `BL` y copiarlo como entero a `EDX`.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, -1\n    mov ecx, 1\n    mov ebx, 0x11223300\n    cmp eax, ecx\n    setl bl\n    movzx edx, bl\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rbx' \\\n    -ex 'p/x $rdx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 0x11223301` y `EDX = 1`. Se conserva la parte de `EBX` situada fuera de `BL`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/cmovcc",
    "remember": "`CMOVcc` conserva los flags. La fuente de memoria debe ser válida aun cuando la condición resulte falsa.",
    "examples": [
      {
        "id": "asm/control/cmovcc/seleccionar-maximo-con-signo",
        "title": "Elegir el mayor entero con signo",
        "instructions": "Mover `EBX` a `EAX` si el primer valor es menor.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, -5\n    mov ebx, 4\n    cmp eax, ebx\n    cmovl eax, ebx\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 4`. El `CMP` detecta que -5 es menor que 4 y `CMOVL` copia el segundo valor.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/loop",
    "remember": "Comprueba con `JRCXZ` si el contador ya es cero antes de entrar a un bucle con `LOOP`.",
    "note": "`JRCXZ` comprueba `RCX` y `JECXZ` comprueba `ECX`. Estas comprobaciones y `LOOP` conservan los flags.",
    "examples": [
      {
        "id": "asm/control/loop/contar-sin-rebasar-cero",
        "title": "Contar con un límite y distinguir RCX de ECX",
        "instructions": "Detectar un contador cero, sumar 3, 2 y 1, y probar un valor cuyo ECX es cero.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    xor eax, eax\n    xor ecx, ecx\n    jrcxz .carga\n    mov eax, 99\n.carga:\n    mov ecx, 3\n.repite:\n    add eax, ecx\n    loop .repite\n    xor edx, edx\n    mov rcx, 0x100000000\n    jecxz .ecx_es_cero\n    jmp observar\n.ecx_es_cero:\n    mov edx, 1\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/x $rax' \\\n    -ex 'p/x $rdx' \\\n    -ex 'p/x $rcx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 6`, `EDX = 1` y `RCX = 0x100000000`. `JECXZ` toma la rama porque `ECX` es cero.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/if-else",
    "remember": "La primera rama necesita un salto al final para que la ejecución omita la segunda.",
    "examples": [
      {
        "id": "asm/control/if-else/rama-si",
        "title": "Ejecutar la rama si el valor supera 5",
        "instructions": "Elegir un valor según la comparación con 5 y continuar en el mismo punto.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 7\n    cmp eax, 5\n    jle .sino\n    mov ebx, 1\n    jmp observar\n.sino:\n    mov ebx, 0\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 1`. Se tomó la rama que representa la condición verdadera.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/control/if-else/rama-sino",
        "title": "Ejecutar la rama alternativa al llegar al límite",
        "instructions": "Elegir un valor según la comparación con 5 y continuar en el mismo punto.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov eax, 5\n    cmp eax, 5\n    jle .sino\n    mov ebx, 1\n    jmp observar\n.sino:\n    mov ebx, 0\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EBX = 0`. La comparación con 5 elige la rama alternativa cuando hay igualdad.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/while",
    "remember": "Actualiza en cada iteración el valor de cuya comparación depende la salida.",
    "examples": [
      {
        "id": "asm/control/while/limite-cero",
        "title": "Probar ambos bucles con un límite inicial de cero",
        "instructions": "Comparar una prueba previa y otra posterior con el mismo límite.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov ecx, 0\n    xor eax, eax\n    xor ebx, ebx\n.antes:\n    cmp eax, ecx\n    jae .despues\n    inc eax\n    jmp .antes\n.despues:\n    inc ebx\n    cmp ebx, ecx\n    jb .despues\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "El `while` se ejecutó cero veces (`EAX = 0`). El `do-while` se ejecutó una vez (`EBX = 1`).",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/control/while/limite-tres",
        "title": "Probar ambos bucles con límite tres",
        "instructions": "Comparar una prueba previa y otra posterior con el mismo límite.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov ecx, 3\n    xor eax, eax\n    xor ebx, ebx\n.antes:\n    cmp eax, ecx\n    jae .despues\n    inc eax\n    jmp .antes\n.despues:\n    inc ebx\n    cmp ebx, ecx\n    jb .despues\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $ebx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "Ambos cuerpos se ejecutaron tres veces. `EAX = 3` y `EBX = 3`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/for",
    "remember": "Con el intervalo `[0, límite)`, termina cuando el índice es mayor o igual que el límite.",
    "examples": [
      {
        "id": "asm/control/for/sumar-indices",
        "title": "Sumar los índices del cero al tres",
        "instructions": "Acumular los índices de un recorrido que termina antes de cuatro.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    xor eax, eax\n    xor ecx, ecx\n    mov edx, 4\n.bucle:\n    cmp ecx, edx\n    jae observar\n    add eax, ecx\n    inc ecx\n    jmp .bucle\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' \\\n    -ex 'p/d $ecx' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 6` y el contador `ECX = 4` al salir.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm/control/switch",
    "remember": "Valida el índice antes del acceso. La comparación sin signo `ja` también envía los índices negativos al caso por defecto.",
    "note": "La tabla utiliza desplazamientos de 32 bits con signo respecto de un símbolo base. `MOVSXD` restaura el desplazamiento de 64 bits antes de sumar la base.",
    "examples": [
      {
        "id": "asm/control/switch/caso-en-rango",
        "title": "Elegir el caso con índice 1",
        "instructions": "Comprobar el índice antes de leer la tabla y calcular el destino a partir de su desplazamiento.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov edi, 1\n    cmp edi, 2\n    ja por_defecto\n    lea rbx, [rel tabla]\n    movsxd rax, dword [rbx + rdi*4]\n    add rax, rbx\n    jmp rax\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\ncaso0:\n    mov eax, 10\n    jmp observar\ncaso1:\n    mov eax, 20\n    jmp observar\ncaso2:\n    mov eax, 30\n    jmp observar\npor_defecto:\n    mov eax, 99\n    jmp observar\nalign 4\ntabla:\n    dd caso0 - tabla, caso1 - tabla, caso2 - tabla",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 20`. La comprobación valida el índice y la segunda entrada conduce a `caso1`.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      },
      {
        "id": "asm/control/switch/indice-negativo",
        "title": "Redirigir un índice negativo al caso por defecto",
        "instructions": "Comprobar el índice antes de leer la tabla y calcular el destino a partir de su desplazamiento.",
        "code": "bits 64\nglobal _start, observar\n\nsection .text\n_start:\n    mov edi, -1\n    cmp edi, 2\n    ja por_defecto\n    lea rbx, [rel tabla]\n    movsxd rax, dword [rbx + rdi*4]\n    add rax, rbx\n    jmp rax\nobservar:\n    mov eax, 60\n    xor edi, edi\n    syscall\n\ncaso0:\n    mov eax, 10\n    jmp observar\ncaso1:\n    mov eax, 20\n    jmp observar\ncaso2:\n    mov eax, 30\n    jmp observar\npor_defecto:\n    mov eax, 99\n    jmp observar\nalign 4\ntabla:\n    dd caso0 - tabla, caso1 - tabla, caso2 - tabla",
        "filename": "main.asm",
        "commands": "nasm -f elf64 -g -F dwarf main.asm -o main.o &&\n  ld -m elf_x86_64 -o main main.o &&\n  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \\\n    -ex 'p/d $eax' ./main",
        "language": "nasm",
        "profile": "nasm-linux-x64",
        "requirements": "NASM · GNU ld · Linux x86-64 (ELF64)",
        "resultKind": "salida",
        "textOutput": "`EAX = 99`. La comparación sin signo toma `por_defecto` antes de leer la tabla.",
        "resultLabel": "Ver salida esperada",
        "hint": "",
        "external": true
      }
    ]
  }
];
