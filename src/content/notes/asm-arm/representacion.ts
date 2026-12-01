// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/representacion/definicion",
    "remember": "Anota el ancho del dato junto a su valor.",
    "examples": [
      {
        "id": "asm-arm/representacion/definicion/leer-patron",
        "title": "Observar un patrón",
        "instructions": "Cargar una constante escrita en hexadecimal.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0x2a\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El patrón `0x2a` se observa como estado 42.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/representacion/bases",
    "remember": "`0b00101010`, `0x2a` y 42 representan el mismo valor.",
    "examples": [
      {
        "id": "asm-arm/representacion/bases/constante-binaria",
        "title": "Cargar 42 en binario",
        "instructions": "Probar un literal binario de GNU as.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0b00101010\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El proceso termina con estado 42.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/representacion/tamanos",
    "remember": "Una palabra ocupa cuatro bytes. Dos registros A32 pueden contener un doubleword.",
    "examples": [
      {
        "id": "asm-arm/representacion/tamanos/declarar-cuatro-anchos",
        "title": "Declarar datos de cuatro anchos",
        "instructions": "Leer el segundo byte tras declarar una palabra alineada.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, palabra\n    ldrb r0, [r1, #1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\npalabra: .word 0x01020304\nmedio: .hword 0x0102\nuno: .byte 1\n    .balign 8\ndoble: .quad 0x0102030405060708",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 3,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "`.byte`, `.hword`, `.word` y `.quad` declaran 1, 2, 4 y 8 bytes. El estado es 3.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/representacion/sin-signo",
    "remember": "LDRB amplía el byte con ceros.",
    "examples": [
      {
        "id": "asm-arm/representacion/sin-signo/byte-maximo",
        "title": "Cargar el máximo de un byte",
        "instructions": "Leer 0xff como entero sin signo.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, dato\n    ldrb r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndato: .byte 0xff, 0, 0, 0",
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
        "textOutput": "`r0` queda en `0x000000ff` y el estado es 255.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/representacion/complemento-a-dos",
    "remember": "`0xfffffffd` representa −3 como entero con signo de 32 bits.",
    "examples": [
      {
        "id": "asm-arm/representacion/complemento-a-dos/representar-menos-tres",
        "title": "Construir −3",
        "instructions": "Obtener el patrón de −3 invirtiendo los bits de 2.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #2\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 253,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "`r0` queda en `0xfffffffd`. La terminal observa el byte bajo como estado 253.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/representacion/carry-overflow",
    "remember": "Lee el nibble alto de CPSR en orden N, Z, C y V.",
    "examples": [
      {
        "id": "asm-arm/representacion/carry-overflow/acarreo-sin-overflow",
        "title": "Sumar uno al máximo sin signo",
        "instructions": "Capturar NZCV de 0xffffffff + 1.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #0\n    adds r0, r0, #1\n    mrs r1, cpsr\n    mov r0, r1, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El resultado es 0. N=0, Z=1, C=1 y V=0. El nibble `0110` se observa como estado 6.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/representacion/carry-overflow/overflow-sin-acarreo",
        "title": "Sumar uno al máximo con signo",
        "instructions": "Capturar NZCV de 0x7fffffff + 1.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #0x80000000\n    adds r0, r0, #1\n    mrs r1, cpsr\n    mov r0, r1, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 9,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El resultado es `0x80000000`. N=1, Z=0, C=0 y V=1. El estado es 9.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/representacion/endianness",
    "remember": "`0x12345678` ocupa los bytes `78 56 34 12` en direcciones crecientes.",
    "examples": [
      {
        "id": "asm-arm/representacion/endianness/primer-byte",
        "title": "Identificar el primer byte",
        "instructions": "Cargar el byte de menor dirección de 0x12345678.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, dato\n    ldrb r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndato: .word 0x12345678",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 120,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Se obtiene `0x78` y el estado es 120.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/representacion/ascii",
    "remember": "Ten en cuenta el terminador al calcular la longitud de la cadena.",
    "examples": [
      {
        "id": "asm-arm/representacion/ascii/leer-letra-r",
        "title": "Leer una letra por su offset",
        "instructions": "Cargar el código de R en ARM seguido de un salto de línea.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, texto\n    ldrb r0, [r1, #1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ntexto: .ascii \"ARM\\n\"",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 82,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "R está en el offset 1. Su byte es `0x52` y el estado es 82.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  }
];
