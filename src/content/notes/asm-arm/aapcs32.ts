// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/aapcs32/definicion",
    "remember": "Identifica por separado el convenio de funciones y la interfaz de syscalls.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/definicion/llamada-aapcs",
        "title": "Entrar y salir con AAPCS32",
        "instructions": "Colocar argumentos enteros antes de BL y leer el resultado de r0.",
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
        "textOutput": "La función de dos int32 usa r0 y r1 y devuelve 12 en r0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/argumentos",
    "remember": "Un tipo ancho o alineado puede consumir varias ranuras o saltarse una.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/argumentos/cuatro-enteros",
        "title": "Sumar cuatro argumentos",
        "instructions": "Usar r0, r1, r2 y r3 para cuatro int32.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #1\n    mov r1, #2\n    mov r2, #3\n    mov r3, #6\n    bl sumar4\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type sumar4, %function\nsumar4:\n    add r0, r0, r1\n    add r0, r0, r2\n    add r0, r0, r3\n    bx lr\n.size sumar4, .-sumar4\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "Los cuatro enteros suman 12. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      },
      {
        "id": "asm-arm/aapcs32/argumentos/cuatro-thumb",
        "title": "Cuatro entradas en Cortex-M0",
        "instructions": "Reutilizar r0 en las formas Thumb de registros bajos.",
        "code": ".syntax unified\n.cpu cortex-m0\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    adds r0, r0, r1\n    adds r0, r0, r2\n    adds r0, r0, r3\n    bx lr\n.size ejemplo, .-ejemplo",
        "filename": "main.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&\n  arm-none-eabi-objdump -dr main.o",
        "language": "asm",
        "profile": "armv6m-thumb",
        "environment": "cpu",
        "requirements": "armv6m-thumb · cpu. GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar",
        "resultKind": "estado",
        "textOutput": "Con entradas 1, 2, 3 y 6 devuelve 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/preservacion",
    "remember": "Guarda tus valores volátiles antes de llamar. El enlazador puede usar r12 en un veneer.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/preservacion/acumulador-no-volatil",
        "title": "Mantener un valor en r4",
        "instructions": "Conservar en r4 un valor necesario tras BL.",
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
        "textOutput": "r4 sigue valiendo 7 aunque la función también lo use. Estado 24.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/argumentos-pila",
    "remember": "Calcula el offset desde SP a la entrada y reajústalo si el prólogo mueve SP.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/argumentos-pila/quinto-argumento",
        "title": "Leer el quinto int32",
        "instructions": "Pasar cinco argumentos int32 y conservar la alineación antes del BL.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    sub sp, sp, #8\n    mov r0, #12\n    str r0, [sp]\n    mov r0, #1\n    mov r1, #2\n    mov r2, #3\n    mov r3, #4\n    bl quinto\n    add sp, sp, #8\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type quinto, %function\nquinto:\n    ldr r0, [sp]\n    bx lr\n.size quinto, .-quinto\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "El quinto argumento está en la primera palabra de la pila a la entrada. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/interfaz-publica",
    "remember": "Pasa los datos y restaura el estado de acuerdo con la plataforma y los tipos.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/interfaz-publica/alinear-interfaz",
        "title": "Comprobar SP desde otra unidad",
        "instructions": "Invocar una función exportada desde un segundo objeto.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    push {r4, lr}\n    bl comprobar_sp\n    pop {r4, lr}\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-as -o alineacion.o alineacion.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o alineacion.o &&\n  qemu-arm -cpu arm1176 ./main",
        "language": "asm",
        "files": [
          {
            "filename": "alineacion.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global comprobar_sp\n.type comprobar_sp, %function\ncomprobar_sp:\n    mov r0, sp\n    and r0, r0, #7\n    bx lr\n.size comprobar_sp, .-comprobar_sp\n.section .note.GNU-stack,\"\",%progbits"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "comprobar_sp devuelve SP mod 8 igual a cero. Estado 0.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/desde-c",
    "remember": "Mantén la declaración C y el uso de registros y memoria en sincronía.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/desde-c/c-a-asm",
        "title": "C llama a sumar",
        "instructions": "Enlazar un llamador en C con una función ASM exportada.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    bl main\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.global sumar\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s llamador.c &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "llamador.c",
            "language": "c",
            "code": "extern int sumar(int a, int b);\nint main(void) { return sumar(7, 5); }"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El main de C llama a sumar(7, 5). Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/llamar-c",
    "remember": "Alinea SP antes de cruzar la interfaz y conserva tu LR si debes volver.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/llamar-c/asm-a-c",
        "title": "Duplicar con una función C",
        "instructions": "Guardar LR en ASM antes de invocar la función compilada.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #6\n    bl doblar_en_c\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.type doblar_en_c, %function\ndoblar_en_c:\n    push {r4, lr}\n    bl duplicar\n    pop {r4, lr}\n    bx lr\n.size doblar_en_c, .-doblar_en_c\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s duplicar.c &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "duplicar.c",
            "language": "c",
            "code": "int duplicar(int n) { return n + n; }"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El parámetro 6 vuelve duplicado en r0. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/agregados",
    "remember": "Consulta tamaño, alineación y variante del PCS antes de traducir la firma.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/agregados/retorno-en-memoria",
        "title": "C recibe un par de enteros",
        "instructions": "Guardar dos int32 en el espacio de retorno de C.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    bl main\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.global crear_par\n.type crear_par, %function\ncrear_par:\n    str r1, [r0]\n    str r2, [r0, #4]\n    bx lr\n.size crear_par, .-crear_par\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s llamador.c &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "llamador.c",
            "language": "c",
            "code": "struct par { int a; int b; };\nextern struct par crear_par(int a, int b);\nint main(void) {\n    const struct par valores = crear_par(7, 5);\n    return valores.a + valores.b;\n}"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El retorno de ocho bytes se escribe en la dirección dada en r0. El llamador lee 7 y 5 y produce estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/aapcs32/abi-float",
    "remember": "Compila todas las unidades y bibliotecas con una ABI compatible. La convención y la disponibilidad de instrucciones VFP son decisiones distintas.",
    "examples": [
      {
        "id": "asm-arm/aapcs32/abi-float/float-en-r0",
        "title": "Pasar un float en el PCS base",
        "instructions": "Devolver intactos los bits de 1.0f a un llamador C soft-float.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    bl main\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.global identidad\n.type identidad, %function\nidentidad:\n    bx lr\n.size identidad, .-identidad\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s llamador.c &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }\narm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -S -O1 -o base.s llamador.c\narm-linux-gnueabi-gcc -mcpu=cortex-a7 -mfpu=vfpv3-d16 -mfloat-abi=hard -S -O1 -o vfp.s llamador.c",
        "language": "asm",
        "files": [
          {
            "filename": "llamador.c",
            "language": "c",
            "code": "extern float identidad(float entrada);\nint main(void) {\n    union { float valor; unsigned bits; } dato = { .valor = identidad(1.0f) };\n    return dato.bits == 0x3f800000u ? 0 : 1;\n}"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode",
        "expectedLinux": {
          "status": 0,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "C recibe el patrón 0x3f800000 intacto y sale con estado 0. El segundo listado GCC permite comparar un destino que usa registros VFP.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  }
];
