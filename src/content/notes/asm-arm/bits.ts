// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/bits/definicion",
    "remember": "Para extraer un campo, conserva sus bits y desplázalos hasta la posición cero.",
    "examples": [
      {
        "id": "asm-arm/bits/definicion/extraer-nibble",
        "title": "Extraer cuatro bits",
        "instructions": "Aislar el nibble bajo de 0xa5.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #0xa5\n    and r0, r1, #0x0f\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "Se conserva `0x5` y el estado es 5.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/and",
    "remember": "Una máscara con cero borra el bit correspondiente.",
    "examples": [
      {
        "id": "asm-arm/bits/and/enmascarar-a32",
        "title": "Conservar el campo bajo",
        "instructions": "Aplicar 0x0f sobre 0xac.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #0xac\n    and r0, r1, #0x0f\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El resultado es `0x0c` y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/and/ands-thumb",
        "title": "Aplicar ANDS en Thumb",
        "instructions": "Repetir la máscara con registros bajos.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #0xac\n    movs r1, #0x0f\n    ands r0, r1\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "`r0` entrega `0x0c`. ANDS actualiza N y Z en esta forma.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/orr",
    "remember": "Usa ORR para activar bits sin borrar los que ya estaban activos.",
    "examples": [
      {
        "id": "asm-arm/bits/orr/activar-bit",
        "title": "Activar el bit 2",
        "instructions": "Combinar 0x20 con una máscara para el bit 2.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #0x20\n    orr r0, r1, #4\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 36,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Los bits 5 y 2 quedan activos. El estado es 36.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/orr/orrs-thumb",
        "title": "Combinar registros bajos",
        "instructions": "Activar el mismo bit con ORRS.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #0x20\n    movs r1, #4\n    orrs r0, r1\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función entrega `0x24`.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/eor",
    "remember": "Aplica la misma máscara dos veces para recuperar el patrón original.",
    "examples": [
      {
        "id": "asm-arm/bits/eor/alternar-bits",
        "title": "Alternar dos bits",
        "instructions": "Cambiar los dos bits bajos de 0x0b.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0x0b\n    eor r0, r0, #3\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El patrón cambia a `0x08` y el estado es 8.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/eor/eors-thumb",
        "title": "Alternar bits en Cortex-M0",
        "instructions": "Aplicar EORS con dos registros bajos.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #11\n    movs r1, #3\n    eors r0, r1\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "Se obtiene 8 en `r0`.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/bic",
    "remember": "En BIC, un uno en la máscara borra el bit seleccionado.",
    "examples": [
      {
        "id": "asm-arm/bits/bic/borrar-dos-bits",
        "title": "Borrar los bits 2 y 0",
        "instructions": "Limpiar los bits seleccionados en 0x3f.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0x3f\n    bic r0, r0, #5\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 58,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Se conserva `0x3a` y el estado es 58.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/tst",
    "remember": "Después de TST, NE indica que había algún bit seleccionado activo.",
    "examples": [
      {
        "id": "asm-arm/bits/tst/detectar-bit",
        "title": "Comprobar un bit",
        "instructions": "Consultar el bit 2 del valor 20.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #20\n    tst r1, #4\n    moveq r0, #0\n    movne r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 1,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La intersección contiene el bit 2 y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/tst/tst-thumb",
        "title": "Comprobar un bit en Thumb",
        "instructions": "Seleccionar la rama a partir del registro de máscara.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #20\n    movs r1, #4\n    tst r0, r1\n    beq .Lapagar\n    movs r0, #1\n    b .Lfin\n.Lapagar:\n    movs r0, #0\n.Lfin:\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "El bit seleccionado está activo y la función devuelve 1.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/teq",
    "remember": "Usa TST para intersección y TEQ para comparar patrones en A32.",
    "note": "Cortex-M0 puede comparar igualdad con CMP y una rama condicional.",
    "examples": [
      {
        "id": "asm-arm/bits/teq/probar-patrones-iguales",
        "title": "Comparar dos patrones",
        "instructions": "Probar la igualdad bit a bit de dos valores.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #6\n    teq r1, #6\n    moveq r0, #1\n    movne r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 1,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "EOR daría cero. Z vale uno y el estado es 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/lsl",
    "remember": "Desplazar n posiciones equivale a multiplicar por 2ⁿ dentro del ancho del registro.",
    "examples": [
      {
        "id": "asm-arm/bits/lsl/desplazar-izquierda",
        "title": "Multiplicar por cuatro con LSL",
        "instructions": "Desplazar 3 dos posiciones.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #3\n    mov r0, r1, lsl #2\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El resultado es 12 y se observa como estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/lsl/lsls-thumb",
        "title": "Desplazar en Thumb",
        "instructions": "Usar LSLS inmediato para el mismo cálculo.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #3\n    lsls r0, r0, #2\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función devuelve 12 y LSLS actualiza las banderas de la forma.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/lsr",
    "remember": "LSR y ASR se distinguen por los bits que entran por la izquierda.",
    "examples": [
      {
        "id": "asm-arm/bits/lsr/extraer-nibble-alto",
        "title": "Extraer el nibble alto",
        "instructions": "Reducir 0xffffffff a sus cuatro bits altos.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #0\n    mov r0, r0, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El resultado de 32 bits es `0x0000000f` y el estado es 15.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/lsr/lsrs-thumb",
        "title": "Dividir un patrón sin signo",
        "instructions": "Desplazar 0x80 cuatro posiciones.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #0x80\n    lsrs r0, r0, #4\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "El resultado es 8. El relleno entra con ceros.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/asr",
    "remember": "ASR redondea hacia menos infinito al dividir por una potencia de dos.",
    "examples": [
      {
        "id": "asm-arm/bits/asr/dividir-menos-doce",
        "title": "Desplazar un negativo",
        "instructions": "Desplazar el patrón de −12 dos posiciones.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #11\n    mov r0, r0, asr #2\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El valor se convierte en −3, `0xfffffffd`. La terminal recibe 253.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/asr/asrs-thumb",
        "title": "Propagar signo en Cortex-M0",
        "instructions": "Construir −12 y aplicar ASRS.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #12\n    rsbs r0, r0, #0\n    asrs r0, r0, #2\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función devuelve el patrón de −3.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/ror-rrx",
    "remember": "RRX permite incluir el acarreo en un recorrido de bits.",
    "note": "Cortex-M0 ofrece RORS por registro. La variante RRX de esta ficha usa A32.",
    "examples": [
      {
        "id": "asm-arm/bits/ror-rrx/rotar-ocho",
        "title": "Mover el byte bajo al extremo alto",
        "instructions": "Rotar 0x81 ocho posiciones y aislar el byte alto.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #0x81\n    mov r0, r1, ror #8\n    mov r0, r0, lsr #24\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 129,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La rotación forma `0x81000000`. El estado es `0x81`, 129.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/ror-rrx/introducir-acarreo",
        "title": "Introducir C con RRX",
        "instructions": "Poner C a uno y usarlo como bit más alto.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #2\n    cmp r1, r1\n    mov r0, r1, rrx\n    mov r0, r0, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "RRX forma `0x80000001` y el nibble alto se observa como estado 8.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/ror-rrx/rors-por-registro",
        "title": "Rotar por un registro bajo",
        "instructions": "Usar RORS con una cuenta tomada de r1.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #0x80\n    movs r1, #4\n    rors r0, r1\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "El patrón se rota a 8.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/mascaras",
    "remember": "Nombra las máscaras para distinguir la intención de la operación.",
    "examples": [
      {
        "id": "asm-arm/bits/mascaras/editar-dos-indicadores",
        "title": "Cambiar dos indicadores",
        "instructions": "Activar el bit 0 y borrar el bit 2.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    .equ ACTIVO, 1 << 0\n    .equ AVISO, 1 << 2\n    mov r0, #0x14\n    orr r0, r0, #ACTIVO\n    bic r0, r0, #AVISO\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 17,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El bit 4 sigue activo, el bit 0 se activa y el bit 2 se borra. El estado es 17.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/extension",
    "remember": "Al ampliar 0xff desde un byte, el resultado puede ser −1 o 255.",
    "examples": [
      {
        "id": "asm-arm/bits/extension/extender-un-byte",
        "title": "Comparar la extensión con y sin signo",
        "instructions": "Probar las dos interpretaciones del mismo byte.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #0xff\n    sxtb r2, r1\n    uxtb r3, r1\n    mov r0, #1\n    cmn r2, #1\n    bne .Lsalir\n    cmp r3, #255\n    moveq r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "SXTB produce `0xffffffff` y UXTB produce `0x000000ff`. El estado 0 confirma ambas comparaciones.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/extension/extender-halfword",
        "title": "Extender media palabra en Thumb",
        "instructions": "Usar la vista con signo de 0xff80.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    ldr r1, =0xff80\n    sxth r0, r1\n    bx lr\n.size ejemplo, . - ejemplo\n    .ltorg",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función produce `0xffffff80`, que representa −128.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bits/rev",
    "remember": "REV sobre 0x12345678 produce 0x78563412.",
    "examples": [
      {
        "id": "asm-arm/bits/rev/invertir-cuatro-bytes",
        "title": "Invertir cuatro bytes",
        "instructions": "Comprobar el resultado completo de REV.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r1, =0x12345678\n    rev r1, r1\n    ldr r2, =0x78563412\n    cmp r1, r2\n    moveq r0, #0\n    movne r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg",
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
        "textOutput": "REV forma `0x78563412`. El estado 0 confirma la igualdad.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta permite observar el estado de salida del ELF en Linux ARM32.",
        "external": true
      },
      {
        "id": "asm-arm/bits/rev/rev-thumb",
        "title": "Invertir bytes en Cortex-M0",
        "instructions": "Ensamblar la variante Thumb de REV.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    ldr r0, =0x12345678\n    rev r0, r0\n    bx lr\n.size ejemplo, . - ejemplo\n    .ltorg",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función devuelve `0x78563412`.",
        "resultLabel": "Ver salida esperada",
        "hint": "El desensamblado muestra las instrucciones codificadas para Cortex-M0.",
        "external": true
      }
    ]
  }
];
