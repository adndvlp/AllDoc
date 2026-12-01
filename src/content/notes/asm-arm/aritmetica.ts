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
        "expectedLinux": {
          "status": 255,
          "stdout": ""
        },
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
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El programa termina con estado 12 y deja stdout vacío. Al cambiar `#5` por `#9`, termina con estado 16.",
        "resultLabel": "Ver estado esperado",
        "hint": "La ficha muestra estados esperados. El paso `printf` de la receta los hace visibles en la terminal.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/add/sumar-7-mas-5-thumb",
        "title": "Sumar dos enteros en Cortex-M0",
        "instructions": "Ensamblar la variante Thumb de la suma A32.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #7\n    adds r0, r0, #5\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "Se generan MOVS, ADDS y BX LR. La función calcula 12 y ADDS actualiza NZCV.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/adc",
    "remember": "Prepara C. Comparar un registro consigo mismo deja C=1.",
    "note": "Cortex-M0 usa ADCS con registros bajos y destino igual al primer origen.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/adc/sumar-con-c-uno",
        "title": "Sumar con acarreo de entrada",
        "instructions": "Calcular 9 + 2 + 1.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #9\n    mov r1, #2\n    cmp r0, r0\n    adc r0, r0, r1\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "ADC añade el C=1 dejado por CMP. El estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/adc/adcs-registros-bajos",
        "title": "Sumar con ADCS en Thumb",
        "instructions": "Usar el destino como primer operando.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #9\n    movs r1, #2\n    cmp r0, r0\n    adcs r0, r1\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La suma es 12 y ADCS actualiza NZCV.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/sub",
    "remember": "En SUBS, C=1 indica una resta sin préstamo sin signo.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/sub/restar-siete",
        "title": "Restar 7 a 12",
        "instructions": "Actualizar las banderas al calcular 12 − 7.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #12\n    subs r0, r0, #7\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El resultado es 5 y NZCV = `0010`. El estado es 5.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/sub/restar-thumb",
        "title": "Restar un inmediato Thumb",
        "instructions": "Usar SUBS de tres operandos con inmediato de tres bits.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #12\n    subs r0, r0, #7\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función calcula 5 y la resta actualiza NZCV.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/sbc",
    "remember": "Con C=0 se resta una unidad adicional.",
    "note": "En Cortex-M0 se usa SBCS con registros bajos y destino igual al primer origen.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/sbc/restar-con-prestamo",
        "title": "Consumir un préstamo",
        "instructions": "Calcular 8 − 3 − 1.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #8\n    mov r1, #9\n    mov r2, #3\n    cmp r0, r1\n    sbc r0, r0, r2\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "CMP deja C=0. SBC consume ese préstamo y el estado es 4.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/sbc/sbcs-registros-bajos",
        "title": "Restar con SBCS en Thumb",
        "instructions": "Repetir la resta con la forma de dos operandos.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #8\n    movs r1, #9\n    movs r2, #3\n    cmp r0, r1\n    sbcs r0, r2\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "SBCS calcula 4 y actualiza NZCV.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/rsb",
    "remember": "`rsb r0, r0, #0` calcula `0 − r0`.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/rsb/negar-cinco",
        "title": "Negar 5 en A32",
        "instructions": "Formar el patrón de −5.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #5\n    rsb r0, r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 251,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "`r0` adquiere `0xfffffffb` y el byte bajo da estado 251.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/rsb/negar-con-rsbs",
        "title": "Negar 5 en Cortex-M0",
        "instructions": "Usar RSBS inmediato cero.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #5\n    rsbs r0, r0, #0\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "Se obtiene `0xfffffffb` y RSBS actualiza NZCV.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/cmp",
    "remember": "El patrón de −1 es menor que 1 con signo y mayor que 1 sin signo.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/cmp/comparar-mismo-patron",
        "title": "Comparar con dos interpretaciones",
        "instructions": "Contabilizar dos condiciones del mismo CMP.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #0\n    mov r1, #0\n    cmp r0, #1\n    addlt r1, r1, #1\n    addhi r1, r1, #2\n    mov r0, r1\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "LT aporta 1 y HI aporta 2. Se observa el estado 3.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/cmn",
    "remember": "Lee Z para detectar que dos operandos suman cero en el ancho de la instrucción.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/cmn/sumar-opuestos",
        "title": "Comparar por suma",
        "instructions": "Capturar las banderas de −5 + 5.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #4\n    cmn r0, #5\n    mrs r0, cpsr\n    mov r0, r0, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La suma interna da cero con acarreo. NZCV = `0110` y el estado es 6.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/mul",
    "remember": "En A32, usa una multiplicación larga cuando necesites los 64 bits.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/mul/multiplicar-tres-cuatro",
        "title": "Multiplicar 3 por 4",
        "instructions": "Escribir el producto en un registro distinto de las fuentes.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #3\n    mov r2, #4\n    mul r0, r1, r2\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El producto cabe en 32 bits y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/mul/multiplicar-thumb",
        "title": "Multiplicar en Cortex-M0",
        "instructions": "Usar la forma Thumb con destino solapado con una fuente.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #3\n    movs r1, #4\n    muls r0, r1, r0\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función devuelve 12 y MULS actualiza N y Z.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/mla-mls",
    "remember": "ARM1176 admite MLA. Puedes sustituir MLS por MUL y SUB.",
    "note": "Cortex-M0 dispone de MULS y necesita instrucciones separadas para acumular.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/mla-mls/multiplicar-y-sumar",
        "title": "Multiplicar y sumar",
        "instructions": "Calcular 2 × 4 + 5.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #2\n    mov r2, #4\n    mov r3, #5\n    mla r0, r1, r2, r3\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "MLA produce 13 y se observa el estado 13.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/mla-mls/sustituir-mls",
        "title": "Restar un producto",
        "instructions": "Calcular 20 − 2 × 4 con instrucciones ARMv6.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #2\n    mov r2, #4\n    mov r3, #20\n    mul r0, r1, r2\n    sub r0, r3, r0\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "MUL obtiene 8 y SUB deja 12. El estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/multiplicacion-larga",
    "remember": "Los destinos se escriben en orden de palabra baja a palabra alta.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/multiplicacion-larga/multiplicar-sin-signo",
        "title": "Observar la parte alta sin signo",
        "instructions": "Multiplicar 0xffffffff por 2 sin signo.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r1, #0\n    mov r2, #2\n    umull r3, r0, r1, r2\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El producto es `0x00000001fffffffe`. La palabra alta da estado 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/aritmetica/multiplicacion-larga/multiplicar-con-signo",
        "title": "Observar la parte alta con signo",
        "instructions": "Multiplicar −1 por 2.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r1, #0\n    mov r2, #2\n    smull r3, r0, r1, r2\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El producto es −2, patrón `0xfffffffffffffffe`. El byte bajo de la palabra alta da estado 255.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/division",
    "remember": "Para enteros pequeños sin signo, resta hasta que el resto sea menor que el divisor.",
    "note": "Este ejercicio comprueba el divisor cero antes del bucle y devuelve el estado 255 en ese caso.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/division/dividir-por-restas",
        "title": "Dividir 14 entre 3",
        "instructions": "Calcular cociente y resto con restas repetidas.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r2, #14\n    mov r1, #3\n    cmp r1, #0\n    moveq r0, #255\n    beq .Lsalir\n    mov r0, #0\n.Ldividir:\n    cmp r2, r1\n    blo .Lsalir\n    sub r2, r2, r1\n    add r0, r0, #1\n    b .Ldividir\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El cociente 4 queda en `r0` y el resto 2 en `r2`. El estado es 4.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aritmetica/multiprecision",
    "remember": "Suma primero la palabra baja y conserva C hasta ADC.",
    "examples": [
      {
        "id": "asm-arm/aritmetica/multiprecision/propagar-acarreo",
        "title": "Propagar el acarreo",
        "instructions": "Sumar uno a 0x00000002ffffffff.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #0\n    mov r1, #2\n    adds r0, r0, #1\n    adc r1, r1, #0\n    mov r0, r1\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La palabra baja se vuelve cero y ADC incrementa la alta a 3. El estado es 3.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  }
];
