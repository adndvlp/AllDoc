// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/linux-arm/definicion",
    "remember": "Para salir con la ABI ARM EABI coloca el número 1 en r7 y el estado en r0.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/definicion/terminar-con-estado-cero",
        "title": "Terminar un proceso A32",
        "instructions": "Ensamblar, enlazar y arrancar un ELF que solicita la terminación del proceso.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    mov r0, #0\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  qemu-arm -cpu arm1176 ./main",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Estado 0 y stdout vacío.",
        "resultLabel": "Ver estado esperado",
        "hint": "El estado de la receta se comprueba en un proceso ejecutado con QEMU.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/entrada",
    "remember": "Declara _start como símbolo global cuando el propio ASM gestione la terminación.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/entrada/enlazar-con-entrada-explicita",
        "title": "Elegir _start como punto de entrada",
        "instructions": "Enlazar con ld -e _start y terminar mediante la syscall exit.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    mov r0, #7\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 7,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El ELF arranca en _start y termina con estado 7.",
        "resultLabel": "Ver estado esperado",
        "hint": "La receta fija el punto de entrada en el enlazador. La ficha de libc muestra un main invocado por el runtime.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/svc",
    "remember": "El ABI de subrutinas AAPCS32 documenta otro contrato de registros. Para la syscall getpid, r7 vale 20.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/svc/comprobar-getpid",
        "title": "Comprobar un resultado positivo de getpid",
        "instructions": "Pedir el PID y convertir el resultado real en un estado de prueba reproducible.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    mov r7, #20\n    svc #0\n    cmp r0, #0\n    movgt r0, #0\n    movle r0, #1\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  qemu-arm -cpu arm1176 ./main",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "getpid devuelve un PID positivo. El programa termina con estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El oráculo comprueba el signo del retorno. El PID depende del proceso.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/exit",
    "remember": "Lee $? inmediatamente después de ejecutar el programa en el shell.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/exit/devolver-37",
        "title": "Entregar el estado 37 al shell",
        "instructions": "Distinguir el estado de salida de los bytes de salida estándar.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    mov r0, #37\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 37,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "Estado 37. El programa deja stdout vacío.",
        "resultLabel": "Ver estado esperado",
        "hint": "La línea Estado la imprime el shell de la receta.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/write",
    "remember": "En ARM EABI usa r0 para el descriptor, r1 para el búfer y r2 para el número de bytes.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/write/escribir-el-mensaje-completo",
        "title": "Escribir todos los bytes del mensaje",
        "instructions": "Reintentar EINTR y avanzar la dirección y los bytes pendientes tras una escritura parcial.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    ldr r4, =mensaje\n    mov r5, #longitud\n.Lescribir:\n    mov r0, #1\n    mov r1, r4\n    mov r2, r5\n    mov r7, #4\n    svc #0\n    cmn r0, #4\n    beq .Lescribir\n    cmp r0, #0\n    ble .Lerror\n    add r4, r4, r0\n    subs r5, r5, r0\n    bne .Lescribir\n    mov r0, #0\n    b .Lsalir\n.Lerror:\n    mov r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .rodata\nmensaje:\n    .ascii \"ARM EABI\\n\"\n.equ longitud, .-mensaje\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  qemu-arm -cpu arm1176 ./main",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 0,
          "stdout": "ARM EABI\n"
        },
        "resultKind": "salida",
        "textOutput": "stdout contiene ARM EABI seguido de un salto de línea. Estado 0.",
        "resultLabel": "Ver salida esperada",
        "hint": "La longitud se calcula a partir de las etiquetas y cuenta el salto de línea.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/read",
    "remember": "Tras read, usa el número devuelto como longitud de escritura. Una cadena C requeriría reservar espacio para un terminador.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/read/leer-y-escribir",
        "title": "Leer hasta ocho bytes y devolverlos",
        "instructions": "Alimentar stdin con ARM y un salto de línea. En EOF termina con éxito y salida vacía.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    ldr r4, =buffer\n.Lleer:\n    mov r0, #0\n    mov r1, r4\n    mov r2, #8\n    mov r7, #3\n    svc #0\n    cmn r0, #4\n    beq .Lleer\n    cmp r0, #0\n    beq .Lcorrecto\n    blt .Lerror\n    mov r5, r0\n.Lescribir:\n    mov r0, #1\n    mov r1, r4\n    mov r2, r5\n    mov r7, #4\n    svc #0\n    cmn r0, #4\n    beq .Lescribir\n    cmp r0, #0\n    ble .Lerror\n    add r4, r4, r0\n    subs r5, r5, r0\n    bne .Lescribir\n.Lcorrecto:\n    mov r0, #0\n    b .Lsalir\n.Lerror:\n    mov r0, #1\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.bss\n.balign 4\nbuffer:\n    .space 8\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  printf 'ARM\\n' | qemu-arm -cpu arm1176 ./main",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 0,
          "stdout": "ARM\n",
          "input": "ARM\n"
        },
        "resultKind": "salida",
        "textOutput": "Con ARM y un salto de línea en stdin, stdout devuelve los mismos cuatro bytes y el estado es 0. Con EOF inmediato, stdout es vacío y el estado es 0.",
        "resultLabel": "Ver salida esperada",
        "hint": "La prueba entrega los bytes declarados en Entrada Linux y comprueba EOF y el límite de ocho bytes.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/libc",
    "remember": "Usa una pila alineada a ocho bytes en la llamada y conserva LR si main va a retornar.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/libc/imprimir-42-desde-main",
        "title": "Imprimir un entero desde main",
        "instructions": "Pasar el formato y el entero a printf y retornar cero al runtime de C.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global main\n.type main, %function\nmain:\n    push {r4, lr}\n    ldr r0, =formato\n    mov r1, #42\n    bl printf\n    mov r0, #0\n    pop {r4, pc}\n\n.section .rodata\nformato:\n    .asciz \"Valor: %d\\n\"\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-gcc -static -no-pie -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -o main main.s &&\n  qemu-arm -cpu arm1176 ./main",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GCC cruzado arm-linux-gnueabi, libc armel con archivos de desarrollo y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": "Valor: 42\n"
        },
        "resultKind": "salida",
        "textOutput": "stdout contiene Valor: 42 seguido de un salto de línea. Estado 0.",
        "resultLabel": "Ver salida esperada",
        "hint": "El enlace necesita una libc EABI soft-float compatible con ARMv6. Para esta prueba se usa la libc cruzada armel.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/errores",
    "remember": "Comprueba errores antes de interpretar el valor de r0 como una cantidad de bytes.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/errores/comprobar-ebadf",
        "title": "Detectar EBADF tras una lectura",
        "instructions": "Usar el descriptor inválido −1 y comprobar el valor concreto devuelto por Linux.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    mvn r0, #0\n    ldr r1, =buffer\n    mov r2, #1\n    mov r7, #3\n    svc #0\n    cmn r0, #9\n    moveq r0, #0\n    movne r0, #1\n    mov r7, #1\n    svc #0\n\n.bss\nbuffer:\n    .space 1\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  qemu-arm -cpu arm1176 ./main",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "r0 contiene −9 inmediatamente después de read. Estado 0 tras validar EBADF.",
        "resultLabel": "Ver estado esperado",
        "hint": "El programa traduce −EBADF al estado 0. Un retorno distinto termina con estado 1.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/linux-arm/qemu",
    "remember": "Para seguir las syscalls usa QEMU_STRACE=1 en la misma ejecución. El trazado va a stderr.",
    "examples": [
      {
        "id": "asm-arm/linux-arm/qemu/ejecutar-elf-arm1176",
        "title": "Ejecutar una suma en ARM1176",
        "instructions": "Registrar la versión de QEMU, ejecutar el ELF y comprobar el estado sin usar una imagen de placa.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n.type _start, %function\n_start:\n    mov r0, #7\n    add r0, r0, #5\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "qemu-arm --version\narm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "La suma produce estado 12. El programa deja stdout vacío.",
        "resultLabel": "Ver estado esperado",
        "hint": "qemu-arm --version permite registrar el emulador que ejecutó la receta.",
        "external": true
      }
    ]
  }
];
