// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/bare-metal/definicion",
    "remember": "Descarga el ZIP de la ficha Arranque sin OS. Para cada ejercicio, sustituye ejercicio.s y recompila con make build.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/definicion/comprobar-definicion",
        "title": "Observar un resultado en SRAM",
        "instructions": "Publicar un valor observable desde el firmware.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    movs r0, #12\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build && make debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "`resultado` contiene 12 en SRAM.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/arranque",
    "remember": "El proyecto usa flash de 256 KiB en 0x00000000 y SRAM de 64 KiB en 0x20000000. QEMU ejecuta la máquina Stellaris.",
    "examples": [
      {
        "id": "asm-arm/bare-metal/arranque/compilar-y-arrancar",
        "title": "Construir y arrancar el firmware Cortex-M3",
        "instructions": "Enlazar la tabla de vectores y comprobar el estado del firmware desde reset.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.section .isr_vector, \"a\", %progbits\n.balign 128\n.word __stack_top, Reset_Handler, Default_Handler, Default_Handler\n.word Default_Handler, Default_Handler, Default_Handler, 0\n.word 0, 0, 0, Servicio_Handler\n.word Default_Handler, 0, Default_Handler, Default_Handler\n\n.section .text.reset, \"ax\", %progbits\n.global Reset_Handler\n.type Reset_Handler, %function\n.thumb_func\nReset_Handler:\n    ldr r0, =__data_load\n    ldr r1, =__data_start\n    ldr r2, =__data_end\n.Lcopiar:\n    cmp r1, r2\n    bhs .Lborrar_inicio\n    ldr r3, [r0], #4\n    str r3, [r1], #4\n    b .Lcopiar\n\n.Lborrar_inicio:\n    ldr r1, =__bss_start\n    ldr r2, =__bss_end\n    movs r3, #0\n.Lborrar:\n    cmp r1, r2\n    bhs .Lejecutar\n    str r3, [r1], #4\n    b .Lborrar\n\n.Lejecutar:\n    bl ejercicio\n    ldr r1, =resultado\n    str r0, [r1]\n.global observar\nobservar:\n    b observar\n\n.type Default_Handler, %function\n.thumb_func\nDefault_Handler:\n    b Default_Handler\n\n.weak Servicio_Handler\n.thumb_set Servicio_Handler, Default_Handler\n\n.bss\n.balign 4\n.global resultado\nresultado:\n    .space 4",
        "filename": "reset.s",
        "commands": "make build\n# En la primera terminal, inicia el emulador detenido en reset.\nmake debug\n\n# En una segunda terminal, desde la misma carpeta.\ngdb-multiarch -q firmware.elf\n# En GDB:\n# target remote 127.0.0.1:3333\n# info registers sp pc\n# hbreak *&observar\n# continue\n# x/1dw &resultado",
        "language": "asm",
        "files": [
          {
            "filename": "ejercicio.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    ldr r1, =semilla\n    ldr r0, [r1]\n    adds r0, #5\n    bx lr\n\n.data\n.balign 4\n.global semilla\nsemilla:\n    .word 7"
          },
          {
            "filename": "memoria.ld",
            "language": "ld",
            "code": "ENTRY(Reset_Handler)\n\nMEMORY\n{\n    FLASH (rx)  : ORIGIN = 0x00000000, LENGTH = 256K\n    SRAM  (rwx) : ORIGIN = 0x20000000, LENGTH = 64K\n}\n\n__stack_top = ORIGIN(SRAM) + LENGTH(SRAM);\n__stack_limit = __stack_top - 1024;\n\nSECTIONS\n{\n    .isr_vector ORIGIN(FLASH) : { KEEP(*(.isr_vector)) } > FLASH\n    .text : { *(.text.reset) *(.text*) *(.rodata*) . = ALIGN(4); } > FLASH\n\n    .data : {\n        __data_start = .;\n        *(.data*)\n        . = ALIGN(4);\n        __data_end = .;\n    } > SRAM AT> FLASH\n    __data_load = LOADADDR(.data);\n\n    .bss (NOLOAD) : {\n        __bss_start = .;\n        *(.bss*) *(COMMON)\n        . = ALIGN(4);\n        __bss_end = .;\n    } > SRAM\n}\nASSERT(SIZEOF(.isr_vector) == 64, \"Se requieren 16 vectores del núcleo\")\nASSERT(__bss_end <= __stack_limit, \"SRAM insuficiente para la pila\")"
          },
          {
            "filename": "Makefile",
            "language": "makefile",
            "code": "ARM_AS ?= arm-none-eabi-as\nARM_LD ?= arm-none-eabi-ld\nQEMU ?= qemu-system-arm\nGDB_PORT ?= 3333\nASFLAGS := -g -mcpu=cortex-m3 -mthumb\nOBJECTS := reset.o ejercicio.o\n\n.PHONY: build debug clean\nbuild: firmware.elf\n\nfirmware.elf: $(OBJECTS) memoria.ld\n\t$(ARM_LD) -T memoria.ld -Map firmware.map -o $@ $(OBJECTS)\n\n%.o: %.s\n\t$(ARM_AS) $(ASFLAGS) -o $@ $<\n\ndebug: firmware.elf\n\t$(QEMU) -M lm3s6965evb -display none -serial none -monitor none \\\n\t  -kernel firmware.elf -S -gdb tcp:127.0.0.1:$(GDB_PORT)\n\nclean:\n\trm -f firmware.elf firmware.map $(OBJECTS)"
          }
        ],
        "archive": "arranque-cortex-m3.zip",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB",
        "resultKind": "estado",
        "textOutput": "El MSP arranca en `0x20010000`. El firmware copia `semilla=7`, pone a cero .bss y escribe `resultado=12`. Al cambiar el sumando de 5 a 9, escribe 16.",
        "resultLabel": "Ver estado esperado",
        "hint": "Inspecciona los registros en reset y la SRAM al alcanzar observar. QEMU usa los vectores de la imagen cargada.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/linker-script",
    "remember": "VMA indica la dirección de ejecución y LMA la de carga. KEEP conserva la tabla de vectores.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/linker-script/comprobar-linker-script",
        "title": "Encontrar las direcciones de .data",
        "instructions": "Ver una variable inicializada en flash y accesible en SRAM.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    ldr r1, =semilla\n    ldr r0, [r1]\n    adds r0, #5\n    bx lr\n\n.data\n.balign 4\n.global semilla\nsemilla:\n    .word 42",
        "filename": "ejercicio.s",
        "commands": "make build\narm-none-eabi-objdump -h firmware.elf\nmake debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "La VMA de .data es `0x20000000`, su LMA está en flash y `resultado` contiene 47.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/vectores-excepcion",
    "remember": "Etiqueta el manejador con .thumb_func y referencia el símbolo directamente en .word.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/vectores-excepcion/comprobar-vectores-excepcion",
        "title": "Leer el bit Thumb del vector de reset",
        "instructions": "Comprobar el bit inferior del puntero en la tabla.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    movs r1, #0\n    ldr r0, [r1, #4]\n    and r0, r0, #1\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build\narm-none-eabi-objdump -s -j .isr_vector firmware.elf\nmake debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "La primera palabra es `0x20010000`, la segunda tiene el bit inferior a uno y `resultado` contiene 1.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/mmio",
    "remember": "SysTick RVR en 0xE000E014 contiene un valor de recarga de 24 bits. El ejemplo solo lo lee y lo escribe.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/mmio/comprobar-mmio",
        "title": "Leer el valor de recarga de SysTick",
        "instructions": "Ver el efecto de una escritura en un registro MMIO.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    ldr r1, =0xe000e014\n    movw r0, #999\n    str r0, [r1]\n    ldr r0, [r1]\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build && make debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "`resultado` contiene 999.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/polling",
    "remember": "Leer el registro de control limpia COUNTFLAG. Usa un límite de intentos para que el ejemplo siempre termine.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/polling/comprobar-polling",
        "title": "Esperar un evento de SysTick con límite",
        "instructions": "Observar el evento y apagar el contador.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    ldr r1, =0xe000e010\n    movw r0, #999\n    str r0, [r1, #4]\n    movs r0, #0\n    str r0, [r1, #8]\n    movs r0, #5\n    str r0, [r1]\n    movw r2, #65535\n.Lespera:\n    ldr r3, [r1]\n    tst r3, #0x10000\n    bne .Levento\n    subs r2, #1\n    bne .Lespera\n    movs r0, #0\n    b .Ldetener\n.Levento:\n    movs r0, #1\n.Ldetener:\n    movs r2, #0\n    str r2, [r1]\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build && make debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "`resultado` contiene 1 si se observó COUNTFLAG o 0 si se agotó el límite. SysTick queda deshabilitado.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/thumb-2",
    "remember": "El ancho de instrucción y el estado de ejecución son conceptos distintos.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/thumb-2/comprobar-thumb-2",
        "title": "Sumar en un registro alto con ADDS.W",
        "instructions": "Reconocer la forma ancha en un desensamblado.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    mov.w r8, #7\n    adds.w r8, r8, #5\n    mov r0, r8\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build\narm-none-eabi-objdump -d ejercicio.o\nmake debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "El desensamblado muestra ADDS.W de 32 bits y `resultado` contiene 12.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/control-thumb2",
    "remember": "Usa CBZ y CBNZ para casos nulos y reserva IT para una instrucción breve.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/control-thumb2/comprobar-control-thumb2",
        "title": "Distinguir cero, positivo y negativo",
        "instructions": "Clasificar un entero con instrucciones de control Thumb.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    movs r0, #0\n    cbz r0, .Lcero\n    cbnz r0, .Lsigno\n.Lcero:\n    movs r0, #0\n    bx lr\n.Lsigno:\n    cmp r0, #0\n    mov.w r0, #1\n    it lt\n    movlt.w r0, #2\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build && make debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "`resultado` contiene 0. Reemplaza la primera instrucción por `movs r0, #7` para obtener 1 o por `mvn r0, #6` para obtener 2.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/movw-movt",
    "remember": "Construye el inmediato colocando primero la mitad baja y después la alta.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/movw-movt/comprobar-movw-movt",
        "title": "Construir 0x12345678",
        "instructions": "Combinar dos inmediatos de 16 bits.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    movw r0, #0x5678\n    movt r0, #0x1234\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build && make debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "`resultado` contiene `0x12345678`.",
        "resultLabel": "Ver estado esperado",
        "hint": "Al llegar a observar, usa `x/1wx &resultado` para leer los bits en hexadecimal.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/division-thumb2",
    "remember": "Comprueba el divisor antes de dividir. El ejemplo usa un divisor fijo de 3.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/division-thumb2/comprobar-division-thumb2",
        "title": "Comparar cocientes positivos y negativos",
        "instructions": "Comprobar 7/3 con UDIV y −7/3 con SDIV.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    movs r0, #7\n    movs r1, #3\n    udiv r2, r0, r1\n    cmp r2, #2\n    bne .Lfallo\n    rsbs r0, r0, #0\n    sdiv r0, r0, r1\n    bx lr\n.Lfallo:\n    movs r0, #0\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build && make debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "`resultado` contiene −2 en decimal con signo y `0xfffffffe` en hexadecimal.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/bare-metal/excepciones",
    "remember": "El manejador SVC del laboratorio toma el número de excepción de IPSR y lo escribe en la copia de R0 guardada en MSP.",
    "related": [
      "lenguajes/asm-arm/bare-metal/arranque"
    ],
    "examples": [
      {
        "id": "asm-arm/bare-metal/excepciones/comprobar-excepciones",
        "title": "Observar el marco de una excepción SVC",
        "instructions": "Disparar y retornar de una excepción del firmware desde Thread con MSP.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejercicio\n.type ejercicio, %function\n.thumb_func\nejercicio:\n    svc #0\n    bx lr\n\n.global Servicio_Handler\n.type Servicio_Handler, %function\n.thumb_func\nServicio_Handler:\n    mrs r0, ipsr\n    str r0, [sp]\n    bx lr",
        "filename": "ejercicio.s",
        "commands": "make build && make debug",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "stellaris-lm3s6965",
        "requirements": "armv7m-thumb · stellaris-lm3s6965. GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».",
        "resultKind": "estado",
        "textOutput": "`resultado` contiene 11, el número de excepción SVC. `BX LR` en el manejador restaura el marco y reanuda la instrucción siguiente al SVC.",
        "resultLabel": "Ver estado esperado",
        "hint": "En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.",
        "external": true
      }
    ]
  }
];
