// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/aapcs64/definicion",
    "remember": "La ABI es el contrato entre quien llama y quien implementa una función.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/definicion/llamar-funcion-hoja",
        "title": "Llamar a una función hoja",
        "instructions": "Pasar dos enteros en X0 y X1 y devolver la suma en X0.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x0, #7\n    mov x1, #5\n    bl sumar\n.Lsalir:\n    mov x8, #93\n    svc #0\nsumar:\n    add x0, x0, x1\n    ret",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La función devuelve 12 en X0 y Linux observa el estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/cargas-a64",
    "remember": "El ancho de STR indica cuántos bytes cambian en memoria.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/cargas-a64/almacenar-palabra-w",
        "title": "Cambiar la mitad baja de una palabra de 64 bits",
        "instructions": "Almacenar 32 bits y verificar la palabra completa antes y después.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adrp x1, dato\n    add x1, x1, :lo12:dato\n    ldr x2, [x1]\n    ldr x3, =0x1122334455667788\n    cmp x2, x3\n    cset w0, ne\n    mov w2, #12\n    str w2, [x1]\n    ldr x2, [x1]\n    ldr x3, =0x112233440000000c\n    cmp x2, x3\n    cinc w0, w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0\n.ltorg\n.data\n.balign 8\ndato: .xword 0x1122334455667788",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "STR W2 cambia los cuatro bytes bajos. LDR de 64 bits recupera 0x112233440000000c. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/extension-a64",
    "remember": "El mismo patrón de 32 bits puede representar un negativo o un entero positivo.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/extension-a64/comparar-extension-de-signo",
        "title": "Leer −3 con signo y con extensión por cero",
        "instructions": "Comparar la carga desde memoria con la extensión explícita de un registro W.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adrp x1, dato\n    add x1, x1, :lo12:dato\n    ldrsw x2, [x1]\n    ldr w3, [x1]\n    sxtw x4, w3\n    uxtw x5, w3\n    cmn x2, #3\n    cset w0, ne\n    cmp x2, x4\n    cinc w0, w0, ne\n    ldr x6, =0x00000000fffffffd\n    cmp x5, x6\n    cinc w0, w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0\n.ltorg\n.section .rodata\n.balign 4\ndato: .word -3",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "X2 y X4 contienen −3. X5 contiene 4294967293. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/adrp",
    "remember": "ADRP aporta la página. ADD aporta el desplazamiento dentro de ella.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/adrp/enlazar-pagina-y-desplazamiento",
        "title": "Cargar una palabra en otra sección",
        "instructions": "Observar las reubicaciones de ADRP y ADD antes de ejecutar el ELF.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    adr x3, .Lsalir\n    adrp x1, dato\n    add x1, x1, :lo12:dato\n    ldr x0, [x1]\n.Lsalir:\n    mov x8, #93\n    svc #0\n.data\n.balign 4096\n.skip 16\ndato: .xword 12",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-readelf -rW main.o &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El objeto contiene reubicaciones de página y de los 12 bits bajos. La carga enlazada devuelve 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/pares",
    "remember": "Una pareja X ocupa 16 bytes y permite conservar la alineación de SP.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/pares/guardar-dos-registros",
        "title": "Guardar y recuperar una pareja en la pila",
        "instructions": "Observar el efecto de la actualización previa y posterior en SP.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x3, sp\n    mov x0, #7\n    mov x1, #5\n    stp x0, x1, [sp, #-16]!\n    mov x0, #0\n    mov x1, #0\n    ldp x0, x1, [sp], #16\n    add x0, x0, x1\n    cmp sp, x3\n    csel x0, x0, xzr, eq\n.Lsalir:\n    mov x8, #93\n    svc #0",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "LDP restaura los dos valores y deja SP en su posición anterior. El estado de salida es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/llamadas-a64",
    "remember": "Guarda X30 antes de una llamada anidada si después vas a usar RET.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/llamadas-a64/llamadas-anidadas-a64",
        "title": "Encadenar una llamada directa y una indirecta",
        "instructions": "Verificar el retorno al recuperar X30 de la pila.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x0, #7\n    mov x1, #5\n    bl envoltura\n.Lsalir:\n    mov x8, #93\n    svc #0\nenvoltura:\n    stp x29, x30, [sp, #-16]!\n    mov x29, sp\n    adr x3, sumar\n    blr x3\n    ldp x29, x30, [sp], #16\n    ret\nsumar:\n    add x0, x0, x1\n    ret",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La llamada indirecta devuelve 12 y ambas funciones regresan a sus destinos.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/argumentos-a64",
    "remember": "Para nueve enteros de 64 bits, el noveno empieza en SP en la entrada de la función.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/argumentos-a64/noveno-argumento-en-pila",
        "title": "Leer el noveno argumento desde SP",
        "instructions": "Sumar el primero, el octavo y el noveno argumento.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x0, #4\n    mov x1, #0\n    mov x2, #0\n    mov x3, #0\n    mov x4, #0\n    mov x5, #0\n    mov x6, #0\n    mov x7, #3\n    mov x9, #5\n    sub sp, sp, #16\n    str x9, [sp]\n    bl seleccionar\n    add sp, sp, #16\n.Lsalir:\n    mov x8, #93\n    svc #0\nseleccionar:\n    ldr x9, [sp]\n    add x0, x0, x7\n    add x0, x0, x9\n    ret",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El noveno argumento vale 5. La función devuelve 4 + 3 + 5 = 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/preservacion-a64",
    "remember": "Recupera X19 completo si lo modificas, aunque tu cálculo use W19.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/preservacion-a64/preservar-x19-completo",
        "title": "Preservar ambas mitades de X19",
        "instructions": "Detectar un error que conserve solo los 32 bits bajos.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    ldr x19, =0x1234567800000015\n    bl modificar\n    ldr x1, =0x1234567800000015\n    cmp x19, x1\n    cset w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0\nmodificar:\n    stp x19, x30, [sp, #-16]!\n    mov w19, #5\n    ldp x19, x30, [sp], #16\n    ret\n.ltorg",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El X19 del llamador conserva 0x1234567800000015 y el estado es 0. Si después de LDP se añade mov w19, w19, el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/pila-a64",
    "remember": "Conserva SP al regresar y verifica SP mod 16 en cada llamada.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/pila-a64/comprobar-marco-alineado",
        "title": "Comprobar SP antes y después de una llamada",
        "instructions": "Verificar la alineación y el balance sin leer memoria con un SP desalineado.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x10, sp\n    sub sp, sp, #16\n    bl comprobar\n    add sp, sp, #16\n    cmp sp, x10\n    mov sp, x10\n    cinc w0, w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0\ncomprobar:\n    mov x9, sp\n    tst x9, #15\n    cset w0, ne\n    ret",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&\n  aarch64-linux-gnu-ld -e _start -o main main.o &&\n  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GNU Binutils para Linux AArch64 y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "SP queda alineado dentro de la subrutina y el llamador recupera su valor inicial. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs64/c-a64",
    "remember": "Usa uint64_t en la declaración si la función recibe y devuelve un entero sin signo de 64 bits.",
    "examples": [
      {
        "id": "asm-arm/aapcs64/c-a64/maximo-uint64-exacto",
        "title": "Devolver y mostrar un entero mayor que 2^53",
        "instructions": "Elegir un uint64_t en ASM y formatear sus dígitos en C.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    bl main\n    mov x8, #93\n    svc #0\n\n.global escribir\n.type escribir, %function\nescribir:\n    uxtw x2, w1\n    mov x1, x0\n    mov w0, #1\n    mov x8, #64\n    svc #0\n    ret\n.size escribir, .-escribir\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "aarch64-linux-gnu-gcc -march=armv8-a -nostdlib -static -no-pie -ffreestanding -fno-builtin -fno-stack-protector -Wl,-e,_start -o main main.s maximo.s main.c &&\n  qemu-aarch64 -cpu cortex-a53 ./main",
        "language": "asm",
        "files": [
          {
            "filename": "maximo.s",
            "language": "asm",
            "code": ".arch armv8-a\n.text\n.global maximo_u64\n.type maximo_u64, %function\nmaximo_u64:\n    cmp x0, x1\n    csel x0, x0, x1, hs\n    ret\n.size maximo_u64, .-maximo_u64\n.section .note.GNU-stack,\"\",%progbits"
          },
          {
            "filename": "main.c",
            "language": "c",
            "code": "#include <stdint.h>\n\nextern uint64_t maximo_u64(uint64_t a, uint64_t b);\nextern int escribir(const char *s, uint32_t n);\n\nint main(void) {\n    const uint64_t esperado = UINT64_C(9007199254741005);\n    uint64_t valor = maximo_u64(UINT64_C(9007199254740999), esperado);\n    if (valor != esperado)\n        return 1;\n\n    char buffer[21];\n    uint32_t inicio = sizeof buffer - 1;\n    buffer[inicio] = '\\n';\n    do {\n        buffer[--inicio] = '0' + (valor % 10);\n        valor /= 10;\n    } while (valor);\n\n    uint32_t longitud = sizeof buffer - inicio;\n    return escribir(buffer + inicio, longitud) == longitud ? 0 : 2;\n}"
          }
        ],
        "profile": "armv8a-a64",
        "environment": "linux-aarch64",
        "requirements": "armv8a-a64 · linux-aarch64. GCC y GNU Binutils cruzados para Linux AArch64 y QEMU user-mode. La receta no enlaza libc",
        "expectedLinux": {
          "status": 0,
          "stdout": "9007199254741005\n"
        },
        "resultKind": "salida",
        "textOutput": "La salida es 9007199254741005 y el estado es 0. Los dígitos se calculan a partir de X0.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  }
];
