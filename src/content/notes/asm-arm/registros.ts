// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/registros/definicion",
    "remember": "El ancho del registro determina cuántos bits conserva el resultado.",
    "examples": [
      {
        "id": "asm-arm/registros/definicion/copiar-registro",
        "title": "Copiar un registro",
        "instructions": "Duplicar en r0 el valor de r2.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r2, #42\n    mov r0, r2\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "Los dos registros contienen 42 y el estado es 42.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/registros-generales",
    "remember": "Revisa las restricciones de cada codificación antes de usar registros altos.",
    "examples": [
      {
        "id": "asm-arm/registros/registros-generales/sumar-registros-altos",
        "title": "Sumar registros altos",
        "instructions": "Usar r8 y r12 como operandos A32.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r8, #2\n    mov r12, #20\n    add r0, r12, r8\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 22,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El resultado es 22 y el proceso termina con estado 22.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/sp-lr-pc",
    "remember": "`bl` prepara el retorno y `bx lr` vuelve desde una función hoja.",
    "examples": [
      {
        "id": "asm-arm/registros/sp-lr-pc/llamar-y-volver",
        "title": "Llamar y volver",
        "instructions": "Llamar una función hoja que entrega 5.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    bl valor\n    b .Lsalir\n.Lsalir:\n    mov r7, #1\n    svc #0\nvalor:\n    mov r0, #5\n    bx lr",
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
        "textOutput": "La subrutina devuelve 5 y regresa al salto que precede a la salida.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/estado",
    "remember": "Consulta qué campos expone el perfil usado por el ejemplo.",
    "examples": [
      {
        "id": "asm-arm/registros/estado/capturar-cpsr",
        "title": "Capturar NZCV desde CPSR",
        "instructions": "Leer el nibble NZCV tras comparar cero con cero.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0\n    cmp r0, #0\n    mrs r0, cpsr\n    mov r0, r0, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La comparación igual da NZCV = `0110`. El estado es 6.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/registros/estado/capturar-apsr",
        "title": "Capturar NZCV desde APSR",
        "instructions": "Leer el nibble NZCV de una comparación Thumb.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #1\n    cmp r0, #1\n    mrs r0, apsr\n    lsrs r0, r0, #28\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La comparación produce NZCV = `0110` y la función entrega el nibble capturado, 6.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/nzcv",
    "remember": "En una resta sin signo, C=1 indica que la resta se hizo sin préstamo.",
    "examples": [
      {
        "id": "asm-arm/registros/nzcv/capturar-prestamo",
        "title": "Capturar una resta con préstamo",
        "instructions": "Comparar 1 con 2 y leer las banderas.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #1\n    cmp r0, #2\n    mrs r0, cpsr\n    mov r0, r0, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "CMP calcula las banderas de −1. N=1, Z=0, C=0 y V=0, de modo que el estado es 8.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/sufijo-s",
    "remember": "ADD y ADDS pueden dejar el mismo resultado y banderas distintas.",
    "examples": [
      {
        "id": "asm-arm/registros/sufijo-s/add-conserva",
        "title": "Conservar NZCV con ADD",
        "instructions": "Comparar 1 con 1 y sumar una unidad con ADD.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #1\n    cmp r0, #1\n    add r0, r0, #1\n    mrs r0, cpsr\n    mov r0, r0, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La suma da 2 y conserva NZCV = `0110`. El estado es 6.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/registros/sufijo-s/adds-actualiza",
        "title": "Actualizar NZCV con ADDS",
        "instructions": "Repetir la suma con el sufijo S.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #1\n    cmp r0, #1\n    adds r0, r0, #1\n    mrs r0, cpsr\n    mov r0, r0, lsr #28\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "La suma da 2 y actualiza NZCV a `0000`. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/mov",
    "remember": "Con MOVS, Z refleja si el valor escrito es cero.",
    "note": "En A32, el desplazamiento o la codificación del inmediato puede determinar C. V se conserva.",
    "examples": [
      {
        "id": "asm-arm/registros/mov/observar-z-en-movs",
        "title": "Observar Z con MOVS",
        "instructions": "Mover cero y comprobar la condición NE.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #5\n    cmp r0, #0\n    movs r0, #0\n    movne r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "MOVS activa Z y MOVNE queda sin ejecutar. El estado es 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/registros/mov/movs-inmediato",
        "title": "Cargar un inmediato en Cortex-M0",
        "instructions": "Usar MOVS con registro bajo e inmediato.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #42\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La función devuelve 42. En esta forma, MOVS actualiza N y Z y conserva C y V.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/mvn",
    "remember": "Invertir los 32 bits de cero produce `0xffffffff`.",
    "examples": [
      {
        "id": "asm-arm/registros/mvn/invertir-cero",
        "title": "Invertir cero en A32",
        "instructions": "Construir un patrón con todos los bits a uno.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mvn r0, #0\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "`r0` recibe `0xffffffff` y sus ocho bits bajos dan estado 255.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/registros/mvn/invertir-registro",
        "title": "Invertir un registro en Thumb",
        "instructions": "Aplicar MVNS a un registro bajo.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #0\n    mvns r0, r0\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "MVNS escribe `0xffffffff` y actualiza N y Z.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/registros/nop",
    "remember": "Usa NOP para un espacio de código y mide el tiempo si dependes de él.",
    "examples": [
      {
        "id": "asm-arm/registros/nop/preservar-registro",
        "title": "Preservar un valor con NOP",
        "instructions": "Observar que NOP deja r0 intacto.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #42\n    nop\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El valor sigue siendo 42 y el estado es 42.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/registros/nop/nop-en-thumb",
        "title": "Ensamblar NOP en Thumb",
        "instructions": "Inspeccionar la forma para Cortex-M0.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #42\n    nop\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "El desensamblado muestra NOP entre la carga y el retorno. El valor entregado es 42.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  }
];
