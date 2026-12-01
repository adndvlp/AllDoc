// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/herramientas/definicion",
    "remember": "Identifica la etapa que produjo el diagnóstico.",
    "examples": [
      {
        "id": "asm-arm/herramientas/definicion/as-ld-qemu",
        "title": "Seguir los tres pasos de un ELF",
        "instructions": "Ensamblar, enlazar y ejecutar una suma.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    add r0, r0, #5\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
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
        "textOutput": "El ELF Linux devuelve estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/gnu-as",
    "remember": "Selecciona la CPU y añade información de depuración si vas a usar GDB.",
    "examples": [
      {
        "id": "asm-arm/herramientas/gnu-as/objeto-con-debug",
        "title": "Generar y desensamblar un objeto",
        "instructions": "Leer las instrucciones de main.o antes de enlazar.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    add r0, r0, #5\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-objdump -dr main.o &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "objdump muestra MOV y ADD en el objeto. El ELF enlazado sale con 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/enlazado",
    "remember": "Usa ld para un _start autónomo o GCC para gestionar las opciones del conjunto ASM+C.",
    "examples": [
      {
        "id": "asm-arm/herramientas/enlazado/entrada-start",
        "title": "Fijar la entrada del ejecutable",
        "instructions": "Enlazar por nombre de punto de entrada.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    add r0, r0, #5\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  arm-linux-gnueabi-readelf -h main &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El encabezado ELF contiene la dirección de _start. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/elf",
    "remember": "Usa readelf -S para secciones y readelf -l para segmentos.",
    "examples": [
      {
        "id": "asm-arm/herramientas/elf/tres-secciones",
        "title": "Leer .text, .rodata y .bss",
        "instructions": "Comparar datos inicializados y memoria reservada.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    ldr r1, =valor\n    ldr r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.ltorg\n.section .rodata\n.balign 4\nvalor: .word 12\n.bss\n.balign 4\nespacio: .skip 8\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  arm-linux-gnueabi-readelf -S -l main &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": ".bss aparece como NOBITS y la palabra en .rodata vale 12. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/reubicaciones",
    "remember": "Compara la referencia del objeto con la llamada en el ELF enlazado.",
    "examples": [
      {
        "id": "asm-arm/herramientas/reubicaciones/resolver-r-arm-call",
        "title": "Resolver una llamada externa",
        "instructions": "Inspeccionar la referencia a sumar antes de unir los objetos.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl sumar\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-as -o sumar.o sumar.s &&\n  arm-linux-gnueabi-readelf -r main.o &&\n  arm-linux-gnueabi-ld -e _start -o main main.o sumar.o &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "sumar.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global sumar\n.type sumar, %function\nsumar:\n    add r0, r0, r1\n    bx lr\n.size sumar, .-sumar\n.section .note.GNU-stack,\"\",%progbits"
          }
        ],
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "readelf muestra R_ARM_CALL para sumar. El enlace resuelve la llamada y el estado es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/inspeccion",
    "remember": "Usa cada herramienta para responder una pregunta concreta.",
    "examples": [
      {
        "id": "asm-arm/herramientas/inspeccion/comparar-inspectores",
        "title": "Localizar _start por tres vías",
        "instructions": "Relacionar el encabezado, el símbolo y sus instrucciones.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    add r0, r0, #5\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o &&\n  arm-linux-gnueabi-readelf -h main &&\n  arm-linux-gnueabi-nm main &&\n  arm-linux-gnueabi-objdump -d main &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "readelf muestra ELF32 ARM, nm muestra _start y objdump desensambla sus instrucciones. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/gdb",
    "remember": "Carga el ELF con símbolos y conecta GDB al proceso QEMU.",
    "examples": [
      {
        "id": "asm-arm/herramientas/gdb/break-en-medir",
        "title": "Detenerse antes de sumar",
        "instructions": "Inspeccionar r0 antes de ADD.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    ldr r1, =observado\n.global medir\nmedir:\n    add r0, r0, #5\n    str r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.ltorg\n.bss\n.balign 4\nobservado: .skip 4\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o\n# Terminal 1. Conserva el directorio hasta finalizar.\ndepuracion=\"$(mktemp -d)\"\nprintf 'Socket: %s/arm.sock\\n' \"$depuracion\"\nqemu-arm -cpu arm1176 -g \"$depuracion/arm.sock\" ./main\nrmdir \"$depuracion\"\n\n# Terminal 2. En GDB, usa la ruta que imprimió la primera terminal.\ngdb-multiarch ./main\n# target remote /ruta/mostrada/arm.sock\n# break *&medir\n# continue\n# info registers r0 sp pc\n# stepi\n# info registers r0\n# stepi\n# x/wd $r1\n# continue",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode, QEMU con socket Unix para GDB y gdb-multiarch",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El breakpoint medir se activa con r0=7. Un stepi deja r0=12. El estado final es 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/paso-a-paso",
    "remember": "Sigue primero la instrucción que calcula y luego la que escribe.",
    "examples": [
      {
        "id": "asm-arm/herramientas/paso-a-paso/ver-registro-y-memoria",
        "title": "Ver el cambio en la celda observada",
        "instructions": "Ejecutar ADD y STR uno por uno.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    ldr r1, =observado\n.global medir\nmedir:\n    add r0, r0, #5\n    str r0, [r1]\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.ltorg\n.bss\n.balign 4\nobservado: .skip 4\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o\n# Terminal 1. Conserva el directorio hasta finalizar.\ndepuracion=\"$(mktemp -d)\"\nprintf 'Socket: %s/arm.sock\\n' \"$depuracion\"\nqemu-arm -cpu arm1176 -g \"$depuracion/arm.sock\" ./main\nrmdir \"$depuracion\"\n\n# Terminal 2. En GDB, usa la ruta que imprimió la primera terminal.\ngdb-multiarch ./main\n# target remote /ruta/mostrada/arm.sock\n# break *&medir\n# continue\n# info registers r0 sp pc\n# stepi\n# info registers r0\n# stepi\n# x/wd $r1\n# continue",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode, QEMU con socket Unix para GDB y gdb-multiarch",
        "expectedLinux": {
          "status": 12,
          "stdout": ""
        },
        "resultKind": "estado",
        "textOutput": "El primer paso cambia r0 de 7 a 12. El segundo deja 12 en la palabra apuntada por r1. Estado 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/diagnosticos",
    "remember": "Para el enlace localiza el símbolo ausente y después el objeto o biblioteca que lo define.",
    "examples": [
      {
        "id": "asm-arm/herramientas/diagnosticos/instruccion-invalida",
        "title": "Diagnóstico de mnemónico desconocido",
        "instructions": "Ver la línea donde falla un mnemónico intencional.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    sumainexistente r0, r0, #5\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "resultKind": "error-ensamblado",
        "textOutput": "GNU as rechaza sumainexistente en la línea 7. Sustitúyelo por ADD y prepara antes r0.",
        "resultLabel": "Ver diagnóstico de ensamblado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      },
      {
        "id": "asm-arm/herramientas/diagnosticos/simbolo-no-resuelto",
        "title": "Diagnóstico de símbolo sin definición",
        "instructions": "Ver un error de enlace en un objeto que sí se ensambló.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    bl falta_sumar\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&\n  arm-linux-gnueabi-ld -e _start -o main main.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "linux-eabi",
        "requirements": "armv6-a32 · linux-eabi. GNU as y GNU ld para ARM EABI, y QEMU user-mode",
        "resultKind": "error-enlace",
        "textOutput": "ld informa una referencia sin definir a falta_sumar. Añade el objeto que exporta el símbolo.",
        "resultLabel": "Ver diagnóstico de enlace esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/herramientas/gcc-s",
    "remember": "Compara la firma, los registros y el retorno al cambiar la optimización.",
    "examples": [
      {
        "id": "asm-arm/herramientas/gcc-s/ver-c-generado",
        "title": "Comparar dos salidas de GCC",
        "instructions": "Generar ensamblador con -O0 y -O2 para la misma función.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global _start\n_start:\n    mov r0, #7\n    mov r1, #5\n    bl suma_c\n.Lsalir:\n    mov r7, #1\n    svc #0\n\n.section .note.GNU-stack,\"\",%progbits",
        "filename": "main.s",
        "commands": "arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -S -O0 -o suma-o0.s suma.c &&\narm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -S -O2 -o suma-o2.s suma.c &&\narm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s suma-o2.s &&\n  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\\n' \"$?\"; }",
        "language": "asm",
        "files": [
          {
            "filename": "suma.c",
            "language": "c",
            "code": "int suma_c(int a, int b) { return a + b; }"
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
        "textOutput": "Las formas generadas pueden variar. El programa enlazado con la versión optimizada devuelve 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "El resultado se comprueba con la receta y las herramientas del perfil indicado.",
        "external": true
      }
    ]
  }
];
