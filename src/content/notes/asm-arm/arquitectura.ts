// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/arquitectura/definicion",
    "remember": "Identifica primero la CPU y el juego de instrucciones.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/definicion/ensamblar-para-armv6",
        "title": "Ensamblar para ARMv6",
        "instructions": "Ejecutar una suma elemental en A32.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #4\n    add r0, r0, #3\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La suma deja 7 en `r0` y el estado es 7.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arquitectura/isa",
    "remember": "El mismo cálculo usa codificaciones distintas según el juego de instrucciones.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/isa/codificar-add",
        "title": "Ver los bytes de ADD",
        "instructions": "Relacionar un mnemónico con su codificación A32.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    .inst 0xe2800005\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "`0xe2800005` codifica `add r0, r0, #5`. Los bytes son `05 00 80 e2` en little-endian y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arquitectura/cpu",
    "remember": "Sigue el estado observable después de cada instrucción.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/cpu/seguir-r0",
        "title": "Seguir un registro",
        "instructions": "Seguir tres cambios consecutivos de r0.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #2\n    add r0, r0, #3\n    sub r0, r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "`r0` pasa por 2, 5 y 4. El estado es 4.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arquitectura/load-store",
    "remember": "Modifica un dato en memoria con una carga y un almacén explícitos.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/load-store/actualizar-palabra",
        "title": "Actualizar una palabra",
        "instructions": "Cargar 8, sumar 4 y leer el valor guardado.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r1, =dato\n    ldr r0, [r1]\n    add r0, r0, #4\n    str r0, [r1]\n    ldr r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n.data\n.balign 4\ndato: .word 8",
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
        "textOutput": "`dato` pasa de 8 a 12 y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arquitectura/conjuntos-instrucciones",
    "remember": "A32 y A64 codifican instrucciones de 32 bits. T32 incluye formas de 16 y 32 bits según el perfil.",
    "note": "Cortex-M0 ejecuta Thumb y sus registros generales tienen 32 bits.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/conjuntos-instrucciones/sumar-en-a32",
        "title": "Sumar en A32",
        "instructions": "Seleccionar A32 con .arm.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    add r0, r0, #5\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El ejecutable A32 termina con estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/arquitectura/conjuntos-instrucciones/sumar-en-thumb",
        "title": "Sumar en Thumb",
        "instructions": "Ensamblar el mismo cálculo para Cortex-M0.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #7\n    adds r0, r0, #5\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "`objdump` muestra MOVS, ADDS y BX LR. La función calcula 12 en `r0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arquitectura/perfiles",
    "remember": "Comprueba CPU, estado y operandos antes de trasladar una instrucción.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/perfiles/sumar-desde-r8",
        "title": "Sumar desde R8 en A32",
        "instructions": "Usar R8 como origen de una suma inmediata.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r8, #7\n    add r0, r8, #5\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La forma A32 admite `r8` y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/arquitectura/perfiles/usar-registros-bajos",
        "title": "Usar registros bajos en Cortex-M0",
        "instructions": "Adaptar los operandos de la suma al perfil Thumb.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r1, #7\n    adds r0, r1, #5\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "ADDS acepta registros bajos y un inmediato de tres bits en esta forma. El resultado es 12.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arquitectura/memoria-buses",
    "remember": "Avanza una dirección para recorrer un byte.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/memoria-buses/leer-segundo-byte",
        "title": "Leer el segundo byte",
        "instructions": "Cargar un byte en el desplazamiento 1.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldrb r0, [r1, #1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .byte 7, 5, 90, 0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 5,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La carga extrae el segundo valor y el estado es 5.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arquitectura/isa-abi-entorno",
    "remember": "En Linux ARM EABI, los servicios del kernel usan su propia convención.",
    "examples": [
      {
        "id": "asm-arm/arquitectura/isa-abi-entorno/salir-en-linux",
        "title": "Solicitar exit a Linux",
        "instructions": "Comunicar un estado mediante la ABI del kernel.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #23\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 23,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "`r7=1` elige `exit` y `r0=23` proporciona el argumento. Linux entrega el estado 23.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  }
];
