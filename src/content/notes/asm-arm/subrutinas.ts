// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/subrutinas/definicion",
    "remember": "Declara las entradas, el retorno y los registros que debes restituir.",
    "examples": [
      {
        "id": "asm-arm/subrutinas/definicion/llamar-suma",
        "title": "Sumar desde una subrutina",
        "instructions": "Pasar 7 y 5 a una función A32.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl sumar\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "La función retorna a la instrucción siguiente al BL y el estado Linux es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/subrutinas/bl-blx",
    "remember": "En un BLX por registro el bit 0 del destino selecciona el estado.",
    "note": "Cortex-M0 dispone de BL inmediato y BLX por registro con destino Thumb. A32 puede llamar a una dirección A32 o Thumb.",
    "examples": [
      {
        "id": "asm-arm/subrutinas/bl-blx/blx-registro",
        "title": "Llamar mediante un registro",
        "instructions": "Cargar el puntero de una función A32 y llamarla.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    ldr r3, =sumar\n    blx r3\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n\n.ltorg\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "La dirección de sumar tiene bit 0 en cero. La llamada permanece en A32 y retorna 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      },
      {
        "id": "asm-arm/subrutinas/bl-blx/blx-thumb",
        "title": "BL y BLX en Cortex-M0",
        "instructions": "Comparar una llamada directa y otra por registro en Thumb.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    push {r4, lr}\n    movs r0, #5\n    bl incrementar\n    ldr r3, =incrementar\n    blx r3\n    pop {r4, pc}\n.size ejemplo, .-ejemplo\n.ltorg\n.type incrementar, %function\n.thumb_func\nincrementar:\n    adds r0, r0, #1\n    bx lr",
        "filename": "main.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&\n  arm-none-eabi-objdump -dr main.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar",
        "resultKind": "estado",
        "textOutput": "Cada llamada añade 1. El retorno es 7 y el puntero de la función Thumb tiene bit 0 en uno.",
        "resultLabel": "Ver estado esperado",
        "hint": "El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/subrutinas/retorno",
    "remember": "Guarda el enlace actual si lo necesitas después de una nueva llamada.",
    "examples": [
      {
        "id": "asm-arm/subrutinas/retorno/regresar-al-llamador",
        "title": "Volver a la instrucción siguiente",
        "instructions": "Confirmar que el llamador ejecuta su suma después de recibir el control.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl sumar\n    add r0, r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 13,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La función deja 12 y el llamador añade 1. Estado 13.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      },
      {
        "id": "asm-arm/subrutinas/retorno/bx-lr-thumb",
        "title": "Retorno Thumb",
        "instructions": "Devolver r0 al llamador con BX LR.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    adds r0, r0, r1\n    bx lr\n.size ejemplo, .-ejemplo",
        "filename": "main.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&\n  arm-none-eabi-objdump -dr main.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar",
        "resultKind": "estado",
        "textOutput": "Con r0=7 y r1=5, retorna 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/subrutinas/funcion-hoja",
    "remember": "Una hoja conserva los registros no volátiles que decida usar.",
    "examples": [
      {
        "id": "asm-arm/subrutinas/funcion-hoja/hoja-sin-marco",
        "title": "Sumar sin tocar SP",
        "instructions": "Usar una hoja que solo escribe r0.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r2, sp\n    mov r0, #7\n    mov r1, #5\n    bl sumar\n    cmp sp, r2\n    movne r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "SP conserva su valor. El ejemplo conoce que esta hoja particular también deja r2 intacto. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/subrutinas/llamadas-anidadas",
    "remember": "Guarda LR antes de la segunda llamada y conserva la alineación de la pila.",
    "examples": [
      {
        "id": "asm-arm/subrutinas/llamadas-anidadas/dos-niveles",
        "title": "Sumar y duplicar",
        "instructions": "Entrar a una función que a su vez llama a sumar.",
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
        "textOutput": "El retorno intermedio deja 12 y el exterior deja 24.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      },
      {
        "id": "asm-arm/subrutinas/llamadas-anidadas/anidada-thumb",
        "title": "Llamada anidada en Thumb",
        "instructions": "Guardar LR para regresar después de llamar a una hoja.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    push {r4, lr}\n    bl sumar\n    lsls r0, r0, #1\n    pop {r4, pc}\n.size ejemplo, .-ejemplo\n.type sumar, %function\n.thumb_func\nsumar:\n    adds r0, r0, r1\n    bx lr",
        "filename": "main.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&\n  arm-none-eabi-objdump -dr main.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar",
        "resultKind": "estado",
        "textOutput": "Con 7 y 5 retorna 24. PUSH y POP ocupan dos palabras del marco.",
        "resultLabel": "Ver estado esperado",
        "hint": "El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/subrutinas/parametros",
    "remember": "Escribe la firma antes de asignar registros a sus parámetros.",
    "examples": [
      {
        "id": "asm-arm/subrutinas/parametros/restar-dos",
        "title": "Restar dos parámetros",
        "instructions": "Conservar el orden de los argumentos de una resta.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #17\n    mov r1, #5\n    bl restar\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type restar, %function\nrestar:\n    sub r0, r0, r1\n    bx lr\n.size restar, .-restar\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "r0=17 es el primer parámetro y r1=5 el segundo. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/subrutinas/recursion",
    "remember": "Evalúa el caso base antes de reservar otro marco.",
    "examples": [
      {
        "id": "asm-arm/subrutinas/recursion/factorial-cuatro",
        "title": "Factorial recursivo de 4",
        "instructions": "Conservar n y LR en cada llamada.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #4\n    bl factorial\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type factorial, %function\nfactorial:\n    cmp r0, #1\n    movls r0, #1\n    bxls lr\n    push {r4, lr}\n    mov r4, r0\n    sub r0, r0, #1\n    bl factorial\n    mul r0, r4, r0\n    pop {r4, lr}\n    bx lr\n.size factorial, .-factorial\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "El caso base devuelve 1. Las llamadas multiplican 2, 3 y 4 y el estado es 24.",
        "resultLabel": "Ver estado esperado",
        "hint": "El cálculo usa n sin signo y palabras de 32 bits. La receta ejecuta n=4.",
        "external": true
      }
    ]
  }
];
