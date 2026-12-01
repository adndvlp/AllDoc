// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/direccionamiento/definicion",
    "remember": "Distingue la dirección del dato al leer un operando entre corchetes.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/definicion/cargar-desde-base",
        "title": "Leer desde una base",
        "instructions": "Convertir un símbolo próximo en dirección y cargar su palabra.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldr r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 7",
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
        "textOutput": "`r1` contiene la dirección y la carga entrega 7 en `r0`.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/punteros",
    "remember": "Para avanzar una palabra de 32 bits, suma cuatro bytes al puntero.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/punteros/avanzar-puntero",
        "title": "Avanzar una palabra",
        "instructions": "Cargar la segunda palabra tras desplazar la dirección cuatro bytes.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    add r1, r1, #4\n    ldr r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 6, 23",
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
        "textOutput": "La segunda palabra es 23. El proceso termina con estado 23.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/alineacion",
    "remember": "Usa un acceso de byte cuando quieras leer un campo que no tiene alineación de palabra.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/alineacion/comprobar-alineacion",
        "title": "Comprobar una dirección alineada",
        "instructions": "Leer los bits bajos de la dirección de una palabra.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    and r0, r1, #3\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 7",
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
        "textOutput": "Los dos bits bajos son cero. El estado 0 confirma la alineación.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/ldr",
    "remember": "`ldr r0, [r1]` carga el contenido apuntado por `r1`.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/ldr/cargar-una-palabra",
        "title": "Cargar una palabra de 32 bits",
        "instructions": "Leer la palabra inicializada en la etiqueta.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldr r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 65",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 65,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El registro recibe la palabra 65 y el proceso termina con estado 65.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/direccionamiento/ldr/ldr-thumb",
        "title": "Cargar una palabra Thumb",
        "instructions": "Usar base y destino bajos.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    adr r1, datos\n    ldr r0, [r1]\n    bx lr\n.size ejemplo, . - ejemplo\n    .balign 4\ndatos: .word 65",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función entrega 65.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/str",
    "remember": "Usa una región escribible para almacenar una palabra.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/str/guardar-y-releer",
        "title": "Guardar y releer",
        "instructions": "Modificar una palabra declarada en .data.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r2, =dato\n    mov r1, #89\n    str r1, [r2]\n    ldr r0, [r2]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n.data\n.balign 4\ndato: .word 0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 89,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La palabra modificada vale 89 y el estado es 89.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/byte",
    "remember": "Un almacén de byte deja intactos los otros bytes de la palabra.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/byte/cambiar-un-byte",
        "title": "Cambiar solo un byte",
        "instructions": "Escribir 0x12 en el segundo byte de 0xaabbccdd.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r2, =dato\n    mov r1, #0x12\n    strb r1, [r2, #1]\n    ldr r3, [r2]\n    ldr r1, =0xaabb12dd\n    cmp r3, r1\n    movne r0, #255\n    bne .Lsalir\n    ldrb r0, [r2, #1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n.data\n.balign 4\ndato: .word 0xaabbccdd",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 18,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "En little-endian la palabra queda en `0xaabb12dd`. El estado 18 corresponde al byte nuevo.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/halfword",
    "remember": "Alinea la dirección a dos bytes al usar una media palabra.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/halfword/guardar-media-palabra",
        "title": "Guardar una media palabra",
        "instructions": "Escribir 0x2345 en los dos bytes altos de una palabra.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r2, =dato\n    ldr r1, =0x2345\n    strh r1, [r2, #2]\n    ldrh r3, [r2, #2]\n    cmp r3, r1\n    movne r0, #255\n    moveq r0, r3\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n.data\n.balign 4\ndato: .word 0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 69,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La carga comprueba `0x2345`. El estado 69 es su byte bajo.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/carga-signo",
    "remember": "El mismo byte 0xff da 255 con LDRB y −1 con LDRSB.",
    "note": "En Cortex-M0, las formas de carga con signo usan un desplazamiento en un registro bajo.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/carga-signo/comparar-los-tres-bytes",
        "title": "Comparar los tres bytes",
        "instructions": "Probar las seis lecturas de 0x80, 0xff y 0x7f con y sin signo.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    mov r0, #1\n    ldrb r2, [r1]\n    cmp r2, #128\n    bne .Lsalir\n    ldrsb r2, [r1]\n    cmn r2, #128\n    bne .Lsalir\n    ldrb r2, [r1, #1]\n    cmp r2, #255\n    bne .Lsalir\n    ldrsb r2, [r1, #1]\n    cmn r2, #1\n    bne .Lsalir\n    ldrb r2, [r1, #2]\n    cmp r2, #127\n    bne .Lsalir\n    ldrsb r2, [r1, #2]\n    cmp r2, #127\n    bne .Lsalir\n    mov r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .byte 0x80, 0xff, 0x7f, 0",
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
        "textOutput": "Los valores sin signo son 128, 255 y 127. Con signo son −128, −1 y 127. El estado 0 confirma las seis comparaciones.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/direccionamiento/carga-signo/comparar-media-palabra",
        "title": "Comparar LDRH y LDRSH",
        "instructions": "Leer el patrón 0xff80 con las dos extensiones.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldrh r2, [r1]\n    ldrsh r3, [r1]\n    ldr r1, =0xff80\n    mov r0, #1\n    cmp r2, r1\n    bne .Lsalir\n    cmn r3, #128\n    moveq r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n    .balign 4\ndatos: .hword 0xff80, 0",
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
        "textOutput": "LDRH obtiene 65408 y LDRSH obtiene −128. El estado 0 acredita ambas comparaciones.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/direccionamiento/carga-signo/ldrsb-offset-registro",
        "title": "Cargar un byte con signo en Thumb",
        "instructions": "Leer 0xff mediante un desplazamiento en r2.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    adr r1, datos\n    movs r2, #1\n    ldrsb r0, [r1, r2]\n    bx lr\n.size ejemplo, . - ejemplo\n    .balign 4\ndatos: .byte 0x80, 0xff, 0x7f, 0",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función devuelve `0xffffffff`, es decir, −1.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/offset",
    "remember": "La forma `[base, desplazamiento]` de esta ficha deja intacta la base.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/offset/comparar-offsets",
        "title": "Usar dos clases de desplazamiento",
        "instructions": "Cargar la segunda y tercera palabras con formas distintas.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldr r0, [r1, #4]\n    mov r2, #8\n    ldr r3, [r1, r2]\n    add r0, r0, r3\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 3, 7, 4",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 11,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El inmediato carga 7 y el registro carga 4. La suma produce estado 11.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/indexado",
    "remember": "Observa tanto la dirección usada por la carga como el valor final de la base.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/indexado/seguir-base",
        "title": "Seguir la base en tres cargas",
        "instructions": "Observar las direcciones antes y después de modificar la base.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldr r0, [r1, #4]!\n    ldr r3, [r1], #4\n    ldr r2, [r1]\n    add r0, r0, r3\n    add r0, r0, r2\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 3, 7, 9",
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
        "textOutput": "El preindexado carga 7 y mueve la base hasta él. El postindexado vuelve a cargar 7 y avanza hasta 9. La suma es 23.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/escalado",
    "remember": "En Cortex-M0, calcula el desplazamiento escalado antes de cargar.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/escalado/indexar-con-lsl",
        "title": "Indexar una palabra en A32",
        "instructions": "Cargar el elemento de índice dos con LSL dentro de la dirección.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    mov r2, #2\n    ldr r0, [r1, r2, lsl #2]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ndatos: .word 5, 11, 19",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 19,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El offset efectivo es ocho bytes. El índice 2 contiene 19.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/direccionamiento/escalado/escalar-antes-de-cargar",
        "title": "Indexar una palabra en Thumb",
        "instructions": "Calcular el desplazamiento por separado.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    adr r1, datos\n    movs r2, #2\n    lsls r2, r2, #2\n    ldr r0, [r1, r2]\n    bx lr\n.size ejemplo, . - ejemplo\n    .balign 4\ndatos: .word 5, 11, 19",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "LSLS forma un offset de ocho bytes y LDR carga 19.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/direcciones-literales",
    "remember": "Para seguir una dirección usa otra carga con corchetes.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/direcciones-literales/distinguir-direccion-y-valor",
        "title": "Distinguir dirección y contenido",
        "instructions": "Materializar una misma dirección de dos formas y cargar el dato.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r1, datos\n    ldr r2, =datos\n    cmp r1, r2\n    movne r0, #255\n    bne .Lsalir\n    ldr r0, [r2]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n    .balign 4\ndatos: .word 9",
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
        "textOutput": "ADR y LDR con igual producen la dirección de `datos`. LDR con corchetes carga 9.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/literal-pool",
    "remember": "Coloca los pools dentro del alcance de las cargas y fuera de la ruta ejecutada.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/literal-pool/saltar-el-pool",
        "title": "Saltar el pool de constantes",
        "instructions": "Materializar una constante y saltar por encima de los datos del pool.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r1, =0x12345678\n    b .Ldespues\n    .ltorg\n.Ldespues:\n    and r0, r1, #255\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La constante completa llega a `r1` y la rama evita ejecutar sus bytes. El estado es 120.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/direccionamiento/ldm-stm",
    "remember": "Mantén el registro base fuera de la lista cuando uses writeback.",
    "examples": [
      {
        "id": "asm-arm/direccionamiento/ldm-stm/copiar-dos-palabras",
        "title": "Copiar dos palabras",
        "instructions": "Transferir dos registros entre dos regiones.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    adr r4, datos\n    ldr r5, =destino\n    ldmia r4!, {r0, r3}\n    stmia r5!, {r0, r3}\n    ldr r0, [r5, #-4]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n    .balign 4\ndatos: .word 7, 13\n.data\n.balign 4\ndestino: .word 0, 0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 13,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Ambas bases avanzan ocho bytes. La lectura recupera el segundo valor copiado, 13.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/direccionamiento/ldm-stm/cargar-dos-palabras-thumb",
        "title": "Cargar dos palabras en Thumb",
        "instructions": "Usar LDMIA con base y lista de registros bajos.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    adr r1, datos\n    ldmia r1!, {r0, r2}\n    adds r0, r0, r2\n    bx lr\n.size ejemplo, . - ejemplo\n    .balign 4\ndatos: .word 7, 13",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "LDMIA transfiere 7 y 13 y avanza r1. La función suma 20.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  }
];
