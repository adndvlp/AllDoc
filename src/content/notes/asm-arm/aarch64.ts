// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/aarch64/definicion",
    "remember": "AArch64 es el estado. A64 es el juego de instrucciones.",
    "examples": [
      {
        "id": "asm-arm/aarch64/definicion/sumar-en-a64",
        "title": "Sumar dos enteros en A64",
        "instructions": "Relacionar una operación en X0 con el estado que devuelve un programa pequeño.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x0, #7\n    add x0, x0, #5\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "El estado de salida es 12. Con el inmediato 9 es 16.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/registros-a64",
    "remember": "Una escritura a W cambia las dos mitades del registro X.",
    "examples": [
      {
        "id": "asm-arm/aarch64/registros-a64/limpiar-mitad-alta",
        "title": "Limpiar los 32 bits altos al escribir W1",
        "instructions": "Comparar X1 completo después de escribir W1.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    movz x1, #0xffff, lsl #48\n    mov w1, #5\n    mov xzr, x1\n    add x1, x1, xzr\n    cmp x1, #5\n    cset w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "X1 queda en 0x0000000000000005 y el estado es 0. Con movk x1, #5, X1 conserva 0xffff en los bits altos y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/nzcv-a64",
    "remember": "Un mismo resultado puede tener C y V distintos.",
    "examples": [
      {
        "id": "asm-arm/aarch64/nzcv-a64/c-v-y-nzcv",
        "title": "Comparar acarreos y desbordamientos",
        "instructions": "Leer las cuatro banderas con MRS y verificar dos casos de 64 bits.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x1, #-1\n    adds x2, x1, #1\n    mrs x3, nzcv\n    lsr x3, x3, #28\n    cmp x3, #6\n    cset w0, ne\n\n    movz x1, #0x7fff, lsl #48\n    movk x1, #0xffff, lsl #32\n    movk x1, #0xffff, lsl #16\n    movk x1, #0xffff\n    adds x2, x1, #1\n    mrs x3, nzcv\n    lsr x3, x3, #28\n    cmp x3, #9\n    cinc w0, w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "La primera suma da Z y C, con NZCV = 0110. La segunda da N y V, con NZCV = 1001. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/inmediatos-a64",
    "remember": "MOVK conserva los bloques de 16 bits que no seleccionas.",
    "examples": [
      {
        "id": "asm-arm/aarch64/inmediatos-a64/armar-constante",
        "title": "Construir una constante de 64 bits por partes",
        "instructions": "Comparar el resultado de MOVZ y MOVK con una constante completa en memoria.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    movz x1, #0x1234, lsl #48\n    movk x1, #0x5678\n    ldr x2, =0x1234000000005678\n    cmp x1, x2\n    cset w0, ne\n    movn x3, #0\n    cmn x3, #1\n    cinc w0, w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0\n.ltorg",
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
        "textOutput": "X1 contiene 0x1234000000005678 y X3 contiene 0xffffffffffffffff. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/aritmetica-a64",
    "remember": "En la resta, C = 1 significa que no hubo préstamo.",
    "examples": [
      {
        "id": "asm-arm/aarch64/aritmetica-a64/propagar-carry",
        "title": "Propagar acarreo y préstamo entre palabras",
        "instructions": "Observar el bit que sale de la palabra baja usando dos operaciones de 64 bits.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x1, #-1\n    adds x2, x1, #1\n    adc x3, xzr, xzr\n    cmp x3, #1\n    cset w0, ne\n\n    mov x1, #1\n    subs x2, xzr, x1\n    sbc x4, xzr, xzr\n    cmn x4, #1\n    cinc w0, w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "ADC produce 1 en X3. Al restar 1 de 0, SBC produce −1 en X4. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/multiplicacion-a64",
    "remember": "MSUB calcula acumulador menos producto.",
    "examples": [
      {
        "id": "asm-arm/aarch64/multiplicacion-a64/madd-msub",
        "title": "Multiplicar y ajustar un acumulador",
        "instructions": "Usar los tres mnemónicos con un resultado comprobable.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x1, #7\n    mov x2, #3\n    mul x3, x1, x2\n    mov x4, #12\n    madd x4, x1, x2, x4\n    msub x0, x1, x2, x4\n    cmp x3, #21\n    csel x0, x0, xzr, eq\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "MUL obtiene 21, MADD obtiene 33 y MSUB devuelve 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/division-a64",
    "remember": "Comprueba el divisor en el programa si el cero debe ser un error.",
    "examples": [
      {
        "id": "asm-arm/aarch64/division-a64/division-y-resto",
        "title": "Dividir un negativo y comprobar el divisor cero",
        "instructions": "Verificar cociente y resto con signo, además del resultado de UDIV entre cero.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x1, #-37\n    mov x2, #3\n    sdiv x3, x1, x2\n    msub x4, x3, x2, x1\n    cmn x3, #12\n    cset w0, ne\n    cmn x4, #1\n    cinc w0, w0, ne\n    udiv x5, x2, xzr\n    cmp x5, #0\n    cinc w0, w0, ne\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "−37 entre 3 da cociente −12 y resto −1. UDIV entre cero deja X5 en 0. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/logica-a64",
    "remember": "Si solo importa comprobar una máscara, usa TST.",
    "examples": [
      {
        "id": "asm-arm/aarch64/logica-a64/componer-mascara",
        "title": "Componer y probar una máscara",
        "instructions": "Seleccionar, activar y alternar bits antes de comprobar el resultado.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x1, #0x33\n    and x2, x1, #0xf\n    orr x2, x2, #0x8\n    eor x2, x2, #0x7\n    ands xzr, x2, #0x4\n    csel x0, x2, xzr, ne\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "La máscara toma los valores 3, 11 y 12. ANDS detecta activo el bit 2 y la salida es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/desplazamientos-a64",
    "remember": "La diferencia entre LSR y ASR se ve con un número negativo.",
    "examples": [
      {
        "id": "asm-arm/aarch64/desplazamientos-a64/distinguir-lsr-asr",
        "title": "Desplazar el mismo patrón con y sin signo",
        "instructions": "Comparar el desplazamiento de −8 y recuperar 12 después de una rotación.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x1, #-8\n    lsr x2, x1, #1\n    asr x3, x1, #1\n    tbnz x2, #63, .Lerror\n    cmn x3, #4\n    b.ne .Lerror\n    mov x1, #3\n    lsl x2, x1, #3\n    ror x0, x2, #1\n    b .Lsalir\n.Lerror:\n    mov w0, #1\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "LSR deja a cero el bit 63. ASR conserva el signo y da −4. La rotación produce 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/csel",
    "remember": "CSEL selecciona valores. No cambia el flujo como un salto.",
    "examples": [
      {
        "id": "asm-arm/aarch64/csel/seleccionar-maximo",
        "title": "Elegir el máximo sin saltar",
        "instructions": "Seleccionar entre 7 y 12 mediante una comparación con signo.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov x1, #7\n    mov x2, #12\n    cmp x1, x2\n    csel x0, x2, x1, lt\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "La comparación activa LT y CSEL elige 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aarch64/saltos-a64",
    "remember": "B.EQ depende de Z. CBZ examina directamente el registro.",
    "examples": [
      {
        "id": "asm-arm/aarch64/saltos-a64/saltar-con-beq",
        "title": "Elegir una ruta comprobando cero y bits",
        "instructions": "Aplicar las tres formas de salto en un recorrido con una única salida válida.",
        "code": ".arch armv8-a\n.text\n.global _start\n_start:\n    mov w1, #0\n    cmp w1, #0\n    b.eq .Ldatos\n    b .Lerror\n.Ldatos:\n    mov w0, #12\n    cbz w0, .Lerror\n    tbz w0, #2, .Lerror\n    tbnz w0, #3, .Lsalir\n.Lerror:\n    mov w0, #1\n.Lsalir:\n    mov x8, #93\n    svc #0",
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
        "textOutput": "B.EQ toma la ruta de datos. Los bits 2 y 3 están activos en 12 y se conserva ese valor al salir.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.",
        "external": true
      }
    ]
  }
];
