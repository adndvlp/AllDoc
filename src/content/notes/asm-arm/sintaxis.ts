// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/sintaxis/definicion",
    "remember": "Separa las directivas de organización de las instrucciones que actualizan el estado.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/definicion/directivas-y-ejecucion",
        "title": "Organizar un archivo mínimo",
        "instructions": "Declarar la entrada y ejecutar una instrucción.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #3\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "`.text` y `.global` preparan el objeto. MOV escribe 3 y el estado es 3.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/operandos",
    "remember": "En una resta A32 de tres operandos, el destino aparece primero.",
    "note": "En GNU as para ARM, `@` introduce un comentario de línea.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/operandos/orden-de-operandos",
        "title": "Leer los operandos de SUB",
        "instructions": "Restar 2 al contenido del registro fuente.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r1, #9\n    sub r0, r1, #2  @ Destino, origen, inmediato\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El resultado va a `r0`. `r1` conserva 9 y el estado es 7.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/etiquetas",
    "remember": "Usa la etiqueta para que el offset se recalcule cuando edites el código.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/etiquetas/saltar-a-etiqueta",
        "title": "Saltar a una etiqueta local",
        "instructions": "Saltar una segunda escritura de r0.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #5\n    b .Lfin\n    mov r0, #99\n.Lfin:\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "El salto conserva 5 en `r0` y el estado es 5.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/inmediatos",
    "remember": "Un valor útil para el programa puede superar el rango de un operando.",
    "note": "MOV inmediato en A32 puede construir el valor rotando un campo de ocho bits un número par de posiciones.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/inmediatos/inmediato-a32",
        "title": "Cargar un inmediato A32",
        "instructions": "Cargar 128 con MOV.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #0x80\n.Lsalir:\n    mov r7, #1\n    svc #0",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 128,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El inmediato cabe en la forma mostrada y el estado es 128.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      },
      {
        "id": "asm-arm/sintaxis/inmediatos/inmediato-de-ocho-bits",
        "title": "Sumar un inmediato Thumb",
        "instructions": "Usar una forma que comparte destino y primer origen.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #200\n    adds r0, #9\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "La variante de dos operandos admite el inmediato de ocho bits. El resultado es 209.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/arquitectura-directivas",
    "remember": "La CPU declarada debe admitir las instrucciones del archivo.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/arquitectura-directivas/seleccionar-cpu",
        "title": "Seleccionar ARM1176",
        "instructions": "Declarar arquitectura y CPU antes de ensamblar.",
        "code": ".syntax unified\n.arch armv6\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #6\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "Se genera un objeto ELF32 ARM y el programa termina con estado 6.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/estado-directivas",
    "remember": "El estado afecta al código máquina y a la entrada que el enlazador reconoce.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/estado-directivas/marcar-entrada-thumb",
        "title": "Marcar una entrada Thumb",
        "instructions": "Ensamblar una función sin sistema operativo.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #7\n    bx lr\n.size ejemplo, . - ejemplo",
        "filename": "ejemplo.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&\n  arm-none-eabi-objdump -dr ejemplo.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU Binutils arm-none-eabi para Cortex-M0",
        "resultKind": "salida",
        "textOutput": "El símbolo `ejemplo` se marca como función Thumb. El desensamblado muestra `bx lr`.",
        "resultLabel": "Ver salida esperada",
        "hint": "La receta ensambla y desensambla un objeto para Cortex-M0.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/secciones",
    "remember": "Pon los datos modificables en una sección escribible.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/secciones/combinar-secciones",
        "title": "Leer y escribir secciones",
        "instructions": "Sumar datos inicializados y guardar el total en .bss.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r1, =inicio\n    ldr r0, [r1]\n    ldr r1, =incremento\n    ldr r2, [r1]\n    add r0, r0, r2\n    ldr r1, =total\n    ldr r2, [r1]\n    add r0, r0, r2\n    str r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .ltorg\n.data\n.balign 4\ninicio: .word 5\n.section .rodata\n.balign 4\nincremento: .word 7\n.bss\n.balign 4\ntotal: .space 4",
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
        "textOutput": "El cero inicial de `total`, el 5 escribible y el 7 de solo lectura producen 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/simbolos",
    "remember": "El enlazador elige el símbolo de entrada con `-e _start`.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/simbolos/inspeccionar-start",
        "title": "Inspeccionar _start",
        "instructions": "Declarar una función y consultar su tamaño en el objeto.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    mov r0, #8\n    mov r7, #1\n    svc #0\n.size _start, . - _start",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-readelf -sW main.o &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 8,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "`readelf` lista `_start` como símbolo global de función de 12 bytes. El ELF termina con estado 8.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/constantes",
    "remember": "Usa `.equiv` si quieres que el ensamblador rechace una redefinición.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/constantes/calcular-con-simbolos",
        "title": "Calcular con símbolos",
        "instructions": "Usar .equ y reasignar otro símbolo con .set.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    .equ BASE, 7\n    .set INCREMENTO, 4\n    .set INCREMENTO, 5\n    mov r0, #BASE\n    add r0, r0, #INCREMENTO\n.Lsalir:\n    mov r7, #1\n    svc #0",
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
        "textOutput": "Se usan la base 7 y la última asignación de 5. El estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/sintaxis/primer-programa",
    "remember": "`write` transfiere bytes y `exit` comunica el estado.",
    "note": "En Debian o Ubuntu, instala `binutils-arm-linux-gnueabi` y `qemu-user`. Si tu equipo usa otro sistema, ejecuta la receta en GNU/Linux.",
    "examples": [
      {
        "id": "asm-arm/sintaxis/primer-programa/imprimir-arm",
        "title": "Imprimir ARM",
        "instructions": "Escribir cuatro bytes y comprobar el resultado de write.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #1\n    adr r1, texto\n    mov r2, #4\n    mov r7, #4\n    svc #0\n    cmp r0, #4\n    moveq r0, #0\n    movne r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n    .balign 4\ntexto: .ascii \"ARM\\n\"",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": "ARM\n"
        },
        "resultKind": "salida",
        "textOutput": "Se escribe `ARM` seguido de un salto de línea y el estado es 0 si write transfirió los cuatro bytes.",
        "resultLabel": "Ver salida esperada",
        "hint": "El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.",
        "external": true
      }
    ]
  }
];
