// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/pila/definicion",
    "remember": "Equilibra cada guardado o reserva con su restauración.",
    "examples": [
      {
        "id": "asm-arm/pila/definicion/dos-palabras",
        "title": "Guardar y recuperar 12",
        "instructions": "Recuperar un valor después de reutilizar r0.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #12\n    push {r0, r1}\n    mov r0, #0\n    pop {r0, r1}\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "POP recupera 12 en r0 y restaura SP. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/pila/stack-pointer",
    "remember": "Reserva el espacio antes de escribir en él.",
    "examples": [
      {
        "id": "asm-arm/pila/stack-pointer/medir-descenso",
        "title": "Medir un PUSH de cuatro palabras",
        "instructions": "Medir el descenso de SP y restaurar su posición.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r2, sp\n    push {r4-r7}\n    sub r0, r2, sp\n    pop {r4-r7}\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 16,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Cuatro palabras desplazan SP 16 bytes. Estado 16.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/pila/push-pop",
    "remember": "La dirección menor corresponde al registro de número menor.",
    "examples": [
      {
        "id": "asm-arm/pila/push-pop/apilar-en-orden",
        "title": "Copiar mediante dos registros apilados",
        "instructions": "Guardar r0 y r1 y leer sus valores en r2 y r3.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    push {r0, r1}\n    pop {r2, r3}\n    add r0, r2, r3\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "r2 recibe 7 y r3 recibe 5. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      },
      {
        "id": "asm-arm/pila/push-pop/listas-thumb",
        "title": "PUSH LR y POP PC",
        "instructions": "Guardar registros bajos y volver con POP PC.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    push {r4, lr}\n    adds r4, r0, r1\n    mov r0, r4\n    pop {r4, pc}\n.size ejemplo, .-ejemplo",
        "filename": "main.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&\n  arm-none-eabi-objdump -dr main.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar",
        "resultKind": "estado",
        "textOutput": "Devuelve 12 para 7 y 5 y restaura r4.",
        "resultLabel": "Ver estado esperado",
        "hint": "El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/pila/guardar-lr",
    "remember": "El guardado y la recuperación deben corresponder a la misma disposición.",
    "examples": [
      {
        "id": "asm-arm/pila/guardar-lr/lr-en-marco",
        "title": "Conservar LR en una llamada interna",
        "instructions": "Guardar el LR del llamador antes de ejecutar otro BL.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl sumar_y_duplicar\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type sumar_y_duplicar, %function\nsumar_y_duplicar:\n    push {r4, lr}\n    bl sumar\n    add r4, r0, r0\n    mov r0, r4\n    pop {r4, lr}\n    bx lr\n.size sumar_y_duplicar, .-sumar_y_duplicar\n\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 24,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La función interna regresa al marco exterior. Estado 24.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/pila/marco",
    "remember": "Documenta la disposición del marco y elige una base estable.",
    "note": "El par guardado es r11 anterior y LR. La política de frame records depende de la plataforma.",
    "examples": [
      {
        "id": "asm-arm/pila/marco/marco-con-r11",
        "title": "Usar r11 como base estable",
        "instructions": "Leer el marco aunque SP se mueva para alojar locales.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl con_marco\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type con_marco, %function\ncon_marco:\n    push {r11, lr}\n    mov r11, sp\n    sub sp, sp, #8\n    str r0, [r11, #-4]\n    ldr r0, [r11, #-4]\n    add r0, r0, r1\n    mov sp, r11\n    pop {r11, lr}\n    bx lr\n.size con_marco, .-con_marco\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El local en r11−4 contiene 7. El estado es 12 y SP vuelve a su valor inicial.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/pila/locales",
    "remember": "Dimensiona cada celda y mantén sus offsets dentro de la reserva.",
    "examples": [
      {
        "id": "asm-arm/pila/locales/dos-locales",
        "title": "Dos locales en el marco",
        "instructions": "Usar las ranuras en SP y SP+4.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl locales\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type locales, %function\nlocales:\n    sub sp, sp, #8\n    str r0, [sp]\n    str r1, [sp, #4]\n    ldr r2, [sp]\n    ldr r3, [sp, #4]\n    add r0, r2, r3\n    add sp, sp, #8\n    bx lr\n.size locales, .-locales\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Las dos celdas guardan 7 y 5 y se liberan antes de retornar. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      },
      {
        "id": "asm-arm/pila/locales/local-thumb",
        "title": "Una ranura local en Cortex-M0",
        "instructions": "Usar un offset del SP en Thumb.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    sub sp, #8\n    str r0, [sp, #4]\n    ldr r0, [sp, #4]\n    adds r0, r0, r1\n    add sp, #8\n    bx lr\n.size ejemplo, .-ejemplo",
        "filename": "main.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&\n  arm-none-eabi-objdump -dr main.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar",
        "resultKind": "estado",
        "textOutput": "Con r0=7 y r1=5, retorna 12 y restaura SP.",
        "resultLabel": "Ver estado esperado",
        "hint": "El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/pila/alineacion-pila",
    "remember": "Un guardado de una palabra deja cuatro bytes por compensar antes de una llamada pública.",
    "examples": [
      {
        "id": "asm-arm/pila/alineacion-pila/ajustar-antes-de-bl",
        "title": "Añadir una palabra de ajuste",
        "instructions": "Conservar la alineación a 8 al guardar LR.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    push {lr}\n    sub sp, sp, #4\n    bl comprobar_sp\n    add sp, sp, #4\n    pop {lr}\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.global comprobar_sp\n.type comprobar_sp, %function\ncomprobar_sp:\n    mov r0, sp\n    and r0, r0, #7\n    bx lr\n.size comprobar_sp, .-comprobar_sp\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La función mide SP mod 8 igual a cero. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/pila/restauracion",
    "remember": "Comprueba los valores del llamador y la posición de SP al retornar.",
    "examples": [
      {
        "id": "asm-arm/pila/restauracion/r4-preservado",
        "title": "Proteger un valor del llamador",
        "instructions": "Usar r4 en una función y conservar el valor original.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r4, #7\n    mov r0, #7\n    mov r1, #5\n    bl sumar_y_duplicar\n    cmp r4, #7\n    movne r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type sumar_y_duplicar, %function\nsumar_y_duplicar:\n    push {r4, lr}\n    bl sumar\n    add r4, r0, r0\n    mov r0, r4\n    pop {r4, lr}\n    bx lr\n.size sumar_y_duplicar, .-sumar_y_duplicar\n\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 24,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El cómputo devuelve 24 y r4 sigue valiendo 7. Estado 24.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  }
];
