// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/aritmetica/definicion",
    "remember": "El ancho del registro determina cuándo se desborda el resultado.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/definicion/restar-una-unidad",
        "title": "Restar una unidad",
        "instructions": "Observar el resultado de restar 1 a 0 y distinguirlo del estado de salida que lee la terminal.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0\n    sub r0, r0, #1\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "resultKind": "estado",
        "textOutput": "La resta deja `0xffffffff` en `r0`. La terminal muestra `Estado: 255` porque lee los 8 bits bajos del estado.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado descrito es el resultado esperado del programa en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/add",
    "remember": "En `add r0, r0, #5`, el primer `r0` es el destino y `#5` es un inmediato.",
    "note": "`C` indica acarreo sin signo y `V` indica desbordamiento con signo. Cortex-M0 usa Thumb y admite otras formas de operandos.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/add/sumar-dos-enteros",
        "title": "Sumar dos enteros",
        "instructions": "Sumar 7 y 5. Cambia el inmediato por 9 y vuelve a ensamblar para observar el nuevo estado.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    add r0, r0, #5\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "resultKind": "estado",
        "textOutput": "El programa termina con estado 12 y deja stdout vacío. Al cambiar `#5` por `#9`, termina con estado 16.",
        "resultLabel": "Ver estado esperado",
        "hint": "La ficha muestra estados esperados. El paso `printf` de la receta los hace visibles en la terminal.",
        "external": true
      }
    ]
  }
];
