// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/datos/definicion",
    "remember": "Una etiqueta nombra una dirección. La interpretación depende del ancho de acceso.",
    "examples": [
      {
        "id": "asm-arm/datos/definicion/interpretar-dos-bytes",
        "title": "Interpretar bytes como media palabra",
        "instructions": "Cargar juntos dos bytes contiguos.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldrh r2, [r1]\n    and r0, r2, #255\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 2\ndatos: .byte 12, 34",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Los bytes 12 y 34 forman `0x220c` en una media palabra little-endian. El estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/datos-numericos",
    "remember": "Comprueba el orden en direcciones crecientes con cargas de byte.",
    "examples": [
      {
        "id": "asm-arm/datos/datos-numericos/verificar-orden-de-bytes",
        "title": "Verificar cuatro bytes en memoria",
        "instructions": "Leer cada byte de 0x12345678 y comparar su posición.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    mov r0, #1\n    ldrb r2, [r1]\n    cmp r2, #0x78\n    bne .Lsalir\n    ldrb r2, [r1, #1]\n    cmp r2, #0x56\n    bne .Lsalir\n    ldrb r2, [r1, #2]\n    cmp r2, #0x34\n    bne .Lsalir\n    ldrb r2, [r1, #3]\n    cmp r2, #0x12\n    bne .Lsalir\n    mov r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 0x12345678\nmedio: .hword 0x5678\nuno: .byte 0x78",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Los bytes son `78 56 34 12`. El estado 0 confirma las cuatro posiciones.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/cadenas",
    "remember": "La cadena ARM seguida de salto ocupa cuatro bytes o cinco con el terminador.",
    "examples": [
      {
        "id": "asm-arm/datos/cadenas/medir-cadenas",
        "title": "Medir dos cadenas",
        "instructions": "Comparar tamaños con y sin el terminador.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #(fin-ascii)\n    mov r1, #(fin-asciz)\n    sub r0, r0, r1\n.Lsalir:\n    mov r7, #1\n    svc #0\nascii: .ascii \"ARM\\n\"\nasciz: .asciz \"ARM\\n\"\nfin:",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 4,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El tamaño conjunto es 9 y la cadena terminada ocupa 5. El estado es 4, los bytes de la primera.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/reserva",
    "remember": "Usa símbolos y alineación para identificar cada campo reservado.",
    "examples": [
      {
        "id": "asm-arm/datos/reserva/leer-espacio-reservado",
        "title": "Leer dos reservas",
        "instructions": "Sumar el contenido inicial de dos palabras en .bss.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r1, =reserva\n    ldr r0, [r1]\n    ldr r2, [r1, #4]\n    add r0, r0, r2\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n.bss\n.balign 4\nreserva: .space 4\ncero: .zero 4",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El cargador inicia las dos palabras a cero. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/alinear-datos",
    "remember": "Para alinear a ocho bytes, usa .balign 8 o .p2align 3.",
    "examples": [
      {
        "id": "asm-arm/datos/alinear-datos/medir-relleno",
        "title": "Medir el relleno entre etiquetas",
        "instructions": "Dejar dos bytes en tres direcciones alineadas.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, inicio\n    adr r2, destino\n    sub r0, r2, r1\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 8\ninicio: .byte 1\n    .balign 4\nintermedio: .byte 2\n    .p2align 3\ndestino: .word 0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 8,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Las tres etiquetas quedan en los offsets 0, 4 y 8. La distancia observada es 8.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/variables",
    "remember": "Mantén las escrituras en .data y carga el valor constante desde su dirección.",
    "examples": [
      {
        "id": "asm-arm/datos/variables/actualizar-variable",
        "title": "Actualizar con una constante",
        "instructions": "Sumar el valor de .rodata a una variable de .data.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r1, =saldo\n    ldr r0, [r1]\n    ldr r2, =incremento\n    ldr r3, [r2]\n    add r0, r0, r3\n    str r0, [r1]\n    ldr r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n.data\n.balign 4\nsaldo: .word 5\n.section .rodata\n.balign 4\nincremento: .word 7",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El dato escribible pasa de 5 a 12. El estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/vectores",
    "remember": "Representa la longitud por separado y valida el índice antes de cargar.",
    "examples": [
      {
        "id": "asm-arm/datos/vectores/leer-indice-cuatro",
        "title": "Leer el quinto elemento",
        "instructions": "Acceder por índice al vector de seis enteros.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    mov r2, #4\n    ldr r0, [r1, r2, lsl #2]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word -3, 7, 0, -1, 7, 2",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 7,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El quinto elemento tiene índice 4 y valor 7.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/matrices",
    "remember": "En una matriz de dos filas y tres palabras por fila, el elemento [1][2] está a 20 bytes de la base.",
    "examples": [
      {
        "id": "asm-arm/datos/matrices/sumar-segunda-fila",
        "title": "Sumar la segunda fila",
        "instructions": "Avanzar a la segunda fila y cargar sus tres palabras.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    add r1, r1, #12\n    ldmia r1, {r0, r2, r3}\n    add r0, r0, r2\n    add r0, r0, r3\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 1, 2, 3, 4, 5, 6",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 15,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La segunda fila comienza a 12 bytes. Se suman 4, 5 y 6 para obtener 15.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/datos/matrices/leer-fila-uno-columna-dos",
        "title": "Leer el elemento [1][2]",
        "instructions": "Cargar la palabra del offset de fila y columna.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldr r0, [r1, #20]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 1, 2, 3, 4, 5, 6",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 6,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El desplazamiento (1×3+2)×4 localiza el valor 6.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/estructuras",
    "remember": "Documenta el ancho y el offset de cada campo antes de intercambiar la estructura.",
    "examples": [
      {
        "id": "asm-arm/datos/estructuras/leer-campo-alineado",
        "title": "Leer un campo tras el relleno",
        "instructions": "Verificar que el campo de 32 bits comienza en el offset cuatro.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, ficha\n    adr r2, valor\n    sub r2, r2, r1\n    cmp r2, #4\n    movne r0, #255\n    bne .Lsalir\n    ldr r0, [r1, #4]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\nficha: .byte 1\n    .balign 4\nvalor: .word 42",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 42,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El byte inicial va seguido de tres bytes de relleno y una palabra con el valor 42.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/datos/limites",
    "remember": "Comprueba el límite antes de formar la carga.",
    "examples": [
      {
        "id": "asm-arm/datos/limites/rechazar-indice-igual-al-tamano",
        "title": "Rechazar un índice fuera de rango",
        "instructions": "Intentar leer el índice tres de un vector de tres elementos.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    mov r2, #3\n    mov r0, #255\n    cmp r2, #3\n    bhs .Lsalir\n    ldr r0, [r1, r2, lsl #2]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 7, 5, 9",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 255,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El índice igual a la longitud se rechaza antes de la carga. Cambiarlo a 1 devuelve 5.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  }
];
