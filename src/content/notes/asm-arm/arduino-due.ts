// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/arduino-due/definicion",
    "remember": "Identifica la placa y el microcontrolador antes de usar un mapa de pines.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/definicion/comprobar-definicion",
        "title": "Ensamblar una función para Cortex-M3",
        "instructions": "Ensamblar una función para Cortex-M3.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.global ejemplo\n.type ejemplo, %function\n.thumb_func\nejemplo:\n    movs r0, #12\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -dr fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El objeto contiene MOVS y BX LR en Thumb.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/entorno",
    "remember": "El ELF ubica símbolos y vectores. BOSSA escribe la imagen plana en la flash del SAM3X8E.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/entorno/comprobar-entorno",
        "title": "Inspeccionar las bases de flash y SRAM0",
        "instructions": "Inspeccionar las bases de flash y SRAM0.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.section .rodata\n.word 0x00080000, 0x20070000",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -s -j .rodata fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El objeto contiene las palabras 0x00080000 y 0x20070000 para flash y SRAM0.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/pio",
    "remember": "Configura salida con OER, entrada con ODR y escribe SODR/CODR con una máscara.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/pio/comprobar-pio",
        "title": "Inspeccionar una lectura de PC23",
        "instructions": "Inspeccionar una lectura de PC23.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.thumb_func\npin_pulsado:\n    ldr r1, =0x400e1200\n    ldr r0, [r1, #0x3c]\n    tst r0, #(1 << 23)\n    ite eq\n    moveq r0, #1\n    movne r0, #0\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -dr fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El fragmento lee PDSR de PIOC. Devuelve 1 cuando PC23 vale cero.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/systick",
    "remember": "Con el reloj de la CPU seleccionado, LOAD vale frecuencia dividida por ticks por segundo menos uno.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/systick/comprobar-systick",
        "title": "Programar un tick de un milisegundo",
        "instructions": "Programar un tick de un milisegundo.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.thumb_func\npreparar:\n    ldr r0, =0xe000e010\n    movs r1, #0\n    str r1, [r0]\n    movw r2, #11999\n    str r2, [r0, #4]\n    str r1, [r0, #8]\n    movs r1, #7\n    str r1, [r0]\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -dr fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El objeto configura LOAD con 11999 y CTRL con 7.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/nvic",
    "remember": "El firmware asigna 0x80 a PIOC y a SysTick para que ninguno interrumpa al otro.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/nvic/comprobar-nvic",
        "title": "Habilitar IRQ13 en el NVIC",
        "instructions": "Habilitar IRQ13 en el NVIC.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.thumb_func\nhabilitar_pioc:\n    ldr r0, =0xe000e40d\n    movs r1, #0x80\n    strb r1, [r0]\n    ldr r0, =0xe000e100\n    mov.w r1, #(1 << 13)\n    str r1, [r0]\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -dr fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El código escribe un byte de prioridad y habilita IRQ13 con la máscara 0x2000.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/contexto-m",
    "remember": "Conserva LR antes de BL. IPSR identifica la excepción activa.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/contexto-m/comprobar-contexto-m",
        "title": "Inspeccionar registros del núcleo",
        "instructions": "Inspeccionar registros del núcleo.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.thumb_func\nestado_nucleo:\n    mrs r0, msp\n    mrs r1, psp\n    mrs r2, ipsr\n    mov r3, lr\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -dr fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El objeto contiene lecturas separadas de MSP, PSP e IPSR.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/handler",
    "remember": "Una bandera de otro pin no constituye una pulsación en D7.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/handler/comprobar-handler",
        "title": "Separar el evento de PC23 de otros eventos PIO",
        "instructions": "Separar el evento de PC23 de otros eventos PIO.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.text\n.thumb_func\nreconocer_pioc:\n    ldr r0, =0x400e1200\n    ldr r0, [r0, #0x4c]\n    tst r0, #(1 << 23)\n    ite ne\n    movne r0, #1\n    moveq r0, #0\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -dr fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El fragmento lee ISR y calcula el indicador correspondiente a PC23.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/temporizadores",
    "remember": "Para intervalos del proyecto usa SysTick. Para hora de calendario consulta el RTC.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/temporizadores/comprobar-temporizadores",
        "title": "Inspeccionar las bases de TC0 y RTC",
        "instructions": "Inspeccionar las bases de TC0 y RTC.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.section .rodata\n.word 0x40080000, 0x400e1a60",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -s -j .rodata fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "Aparecen las bases del bloque TC0 y del RTC.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/dma",
    "remember": "Separa los búferes, la configuración del canal y la comprobación de fin.",
    "related": [
      "lenguajes/asm-arm/arduino-due/proyecto-due"
    ],
    "examples": [
      {
        "id": "asm-arm/arduino-due/dma/comprobar-dma",
        "title": "Preparar los búferes de una transferencia",
        "instructions": "Preparar los búferes de una transferencia.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.section .rodata\n.balign 4\norigen: .word 12, 9, 7, 5\n.bss\n.balign 4\ndestino: .space 16",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s\narm-none-eabi-objdump -h -s -j .rodata fragmento.o\narm-none-eabi-objdump -h -j .bss fragmento.o",
        "language": "asm",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3",
        "resultKind": "inspeccion",
        "textOutput": "El objeto declara cuatro palabras alineadas y reserva 16 bytes para un futuro destino.",
        "resultLabel": "Ver resultado esperado",
        "hint": "Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/arduino-due/proyecto-due",
    "remember": "Consulta README.md para la carga. El pulsador inicia una sola transición aunque se mantenga presionado.",
    "examples": [
      {
        "id": "asm-arm/arduino-due/proyecto-due/comprobar-proyecto-due",
        "title": "Construir el proyecto de Arduino Due",
        "instructions": "Construir el proyecto de Arduino Due.",
        "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.section .isr_vector, \"a\", %progbits\n.balign 256\n.word __stack_top, Reset_Handler, Default_Handler, Default_Handler\n.word Default_Handler, Default_Handler, Default_Handler, 0\n.word 0, 0, 0, Default_Handler\n.word Default_Handler, 0, Default_Handler, SysTick_Handler\n.rept 13\n.word Default_Handler\n.endr\n.word PIOC_Handler\n.rept 31\n.word Default_Handler\n.endr\n\n.section .text.reset, \"ax\", %progbits\n.global Reset_Handler\n.type Reset_Handler, %function\n.thumb_func\nReset_Handler:\n    cpsid i\n    ldr r0, =0x400e1a54       @ WDT_MR\n    movs r1, #1\n    lsls r1, r1, #15\n    str r1, [r0]\n\n    ldr r0, =0xe000ed08       @ SCB_VTOR\n    ldr r1, =0x00080000       @ tabla en flash\n    str r1, [r0]\n    dsb\n    isb\n    ldr r0, =__data_load\n    ldr r1, =__data_start\n    ldr r2, =__data_end\n.Lcopiar:\n    cmp r1, r2\n    bhs .Ldatos\n    ldr r3, [r0], #4\n    str r3, [r1], #4\n    b .Lcopiar\n\n.Ldatos:\n    ldr r0, =__bss_start\n    ldr r1, =__bss_end\n    movs r2, #0\n.Lborrar:\n    cmp r0, r1\n    bhs .Liniciar\n    str r2, [r0], #4\n    b .Lborrar\n.Liniciar:\n    bl reloj_iniciar\n    bl pio_iniciar\n    bl systick_iniciar\n    dsb\n    cpsie i\n.global en_espera\nen_espera:\n    wfi\n    b en_espera\n.size Reset_Handler, .-Reset_Handler\n\n.type reloj_iniciar, %function\n.thumb_func\nreloj_iniciar:\n    ldr r0, =0x400e0600       @ PMC\n    ldr r1, [r0, #0x20]       @ CKGR_MOR: conservar el RC y la selección actual\n    bic r1, r1, #0x00ff0000\n    bic r1, r1, #0x0000ff00\n    ldr r3, =0x00370801       @ KEY, MOSCXTST y MOSCXTEN\n    orrs r1, r1, r3\n    str r1, [r0, #0x20]\n.Lxtal:\n    ldr r2, [r0, #0x68]       @ PMC_SR\n    tst r2, #1                 @ MOSCXTS\n    beq .Lxtal\n\n    ldr r3, [r0, #0x30]       @ PMC_MCKR\n    bic r3, r3, #3\n    orr r3, r3, #1            @ CSS = MAIN_CLK, conservar divisores\n    str r3, [r0, #0x30]\n.Lmain:\n    ldr r2, [r0, #0x68]\n    tst r2, #8                 @ MCKRDY\n    beq .Lmain\n\n    orr r1, r1, #0x01000000   @ MOSCSEL: cristal de la placa\n    str r1, [r0, #0x20]\n.Lseleccion:\n    ldr r2, [r0, #0x68]\n    tst r2, #0x00010000        @ MOSCSELS\n    beq .Lseleccion\n.Lsin_divisor:\n    tst r2, #8\n    bne .Laplicar\n    ldr r2, [r0, #0x68]\n    b .Lsin_divisor\n.Laplicar:\n    movs r1, #1\n    str r1, [r0, #0x30]       @ MAIN_CLK / 1, 12 MHz\n.Llisto:\n    ldr r2, [r0, #0x68]\n    tst r2, #8\n    beq .Llisto\n    bx lr\n.size reloj_iniciar, .-reloj_iniciar\n\n.type Default_Handler, %function\n.thumb_func\nDefault_Handler:\n    b Default_Handler\n.ltorg",
        "filename": "start.s",
        "commands": "make build\narm-none-eabi-objdump -hf due.elf\n# Carga due.bin según el README.md del proyecto.",
        "language": "asm",
        "files": [
          {
            "filename": "pio.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.equ PIOB_BASE, 0x400e1000\n.equ PIOC_BASE, 0x400e1200\n.equ LED, 1 << 27              @ D13 / PB27\n.equ BOTON, 1 << 23            @ D7 / PC23\n.equ IRQ_PIOC, 1 << 13\n.equ ESTABLE_MS, 30\n\n.text\n.global pio_iniciar\n.type pio_iniciar, %function\n.thumb_func\npio_iniciar:\n    ldr r0, =0x400e0610        @ PMC_PCER0\n    movw r1, #0x3000          @ PIOB y PIOC\n    str r1, [r0]\n\n    ldr r0, =PIOB_BASE\n    mov.w r1, #LED\n    str r1, [r0]              @ PER\n    str r1, [r0, #0x34]       @ CODR: nivel inicial bajo\n    str r1, [r0, #0x10]       @ OER\n\n    ldr r0, =PIOC_BASE\n    mov.w r1, #BOTON\n    str r1, [r0, #0x44]       @ IDR\n    str r1, [r0]              @ PER\n    str r1, [r0, #0x14]       @ ODR: entrada\n    str r1, [r0, #0x64]       @ PUER\n    str r1, [r0, #0xb0]       @ AIMER\n    str r1, [r0, #0xc0]       @ ESR\n    str r1, [r0, #0xd0]       @ FELLSR\n\n    ldr r0, =0xe000e40d       @ prioridad NVIC IRQ13\n    movs r1, #0x80\n    strb r1, [r0]\n    ldr r0, =0xe000e100       @ NVIC_ISER0\n    mov.w r1, #IRQ_PIOC\n    str r1, [r0]\n\n    ldr r0, =activo\n    movs r1, #1\n    str r1, [r0]\n    b boton_armar\n\n.global PIOC_Handler\n.type PIOC_Handler, %function\n.thumb_func\nPIOC_Handler:\n    ldr r0, =PIOC_BASE\n    ldr r1, [r0, #0x4c]       @ ISR: lectura reconoce las fuentes\n    tst r1, #BOTON\n    beq .Lirq_ret\n    mov.w r1, #BOTON\n    str r1, [r0, #0x44]       @ deshabilitar el pin durante el antirrebote\n    ldr r0, =fase_boton\n    movs r1, #1\n    str r1, [r0]\n    ldr r0, =muestras\n    movs r1, #0\n    str r1, [r0]\n.Lirq_ret:\n    dsb\n    bx lr\n.size PIOC_Handler, .-PIOC_Handler\n\n.type boton_armar, %function\n.thumb_func\nboton_armar:\n    ldr r0, =fase_boton\n    movs r1, #0\n    str r1, [r0]\n    ldr r0, =muestras\n    str r1, [r0]\n    ldr r0, =PIOC_BASE\n    ldr r2, [r0, #0x4c]       @ limpiar eventos acumulados mientras estaba desarmado\n    ldr r2, =0xe000e280       @ NVIC_ICPR0\n    mov.w r1, #IRQ_PIOC\n    str r1, [r2]\n    mov.w r1, #BOTON\n    str r1, [r0, #0x40]       @ IER\n    bx lr\n\n.global boton_muestrear\n.type boton_muestrear, %function\n.thumb_func\nboton_muestrear:\n    ldr r0, =fase_boton\n    ldr r1, [r0]              @ 0 armado, 1 validar pulsación, 2 aguardar liberación\n    cbz r1, .Lsalir\n    ldr r2, =PIOC_BASE\n    ldr r2, [r2, #0x3c]       @ PDSR\n    tst r2, #BOTON\n    beq .Lbajo\n    cmp r1, #1\n    beq boton_armar            @ pulso demasiado breve\n    b .Lcontar\n.Lbajo:\n    cmp r1, #1\n    beq .Lcontar\n    ldr r2, =muestras\n    movs r3, #0\n    str r3, [r2]              @ mantener pulsado reinicia la cuenta de liberación\n    bx lr\n.Lcontar:\n    ldr r2, =muestras\n    ldr r3, [r2]\n    adds r3, #1\n    str r3, [r2]\n    cmp r3, #ESTABLE_MS\n    blo .Lsalir\n    cmp r1, #2\n    beq boton_armar\n\n    movs r1, #2\n    str r1, [r0]\n    movs r3, #0\n    str r3, [r2]\n    ldr r0, =activo\n    ldr r1, [r0]\n    eor r1, r1, #1\n    str r1, [r0]\n    cbnz r1, .Lsalir\n    ldr r0, =PIOB_BASE\n    mov.w r1, #LED\n    str r1, [r0, #0x34]       @ al pausar, apagar también un LED que estaba alto\n.Lsalir:\n    bx lr\n.size boton_muestrear, .-boton_muestrear\n.ltorg\n\n.bss\n.balign 4\n.global activo, fase_boton\nactivo: .space 4\nfase_boton: .space 4\nmuestras: .space 4"
          },
          {
            "filename": "systick.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu cortex-m3\n.thumb\n.equ SYSTICK, 0xe000e010\n.equ PIOB_BASE, 0x400e1000\n.equ LED, 1 << 27\n.equ TIEMPO_LED_MS, 250\n\n.text\n.global systick_iniciar\n.type systick_iniciar, %function\n.thumb_func\nsystick_iniciar:\n    ldr r0, =0xe000ed23       @ prioridad de SysTick (SHPR3)\n    movs r1, #0x80           @ igual a PIOC: no se interrumpen mutuamente\n    strb r1, [r0]\n    ldr r0, =SYSTICK\n    movs r1, #0\n    str r1, [r0]             @ detener mientras se programa\n    movw r2, #11999          @ 12 MHz / 1000 - 1\n    str r2, [r0, #4]         @ LOAD\n    str r1, [r0, #8]         @ VAL\n    movs r1, #7              @ CLKSOURCE | TICKINT | ENABLE\n    str r1, [r0]\n    bx lr\n\n.global SysTick_Handler\n.type SysTick_Handler, %function\n.thumb_func\nSysTick_Handler:\n    push {r4, lr}            @ LR contiene EXC_RETURN\n    ldr r0, =milis\n    ldr r1, [r0]\n    adds r1, #1\n    str r1, [r0]\n    bl boton_muestrear\n    ldr r0, =activo\n    ldr r0, [r0]\n    cbz r0, .Lret\n\n    ldr r0, =cuenta_led\n    ldr r1, [r0]\n    adds r1, #1\n    cmp r1, #TIEMPO_LED_MS\n    blo .Lguardar\n    movs r1, #0\n    ldr r2, =PIOB_BASE\n    ldr r3, [r2, #0x38]      @ ODSR: latch de salida de PB27\n    mov.w r4, #LED\n    tst r3, r4\n    ite eq\n    streq r4, [r2, #0x30]    @ SODR\n    strne r4, [r2, #0x34]    @ CODR\n.Lguardar:\n    str r1, [r0]\n.Lret:\n    dsb\n    pop {r4, pc}\n.size SysTick_Handler, .-SysTick_Handler\n.ltorg\n\n.bss\n.balign 4\n.global milis\nmilis: .space 4\ncuenta_led: .space 4"
          },
          {
            "filename": "memory.ld",
            "language": "ld",
            "code": "ENTRY(Reset_Handler)\nMEMORY\n{\n    FLASH (rx)  : ORIGIN = 0x00080000, LENGTH = 512K\n    SRAM0 (rwx) : ORIGIN = 0x20070000, LENGTH = 64K\n}\n__stack_top = ORIGIN(SRAM0) + LENGTH(SRAM0);\n\nSECTIONS\n{\n    .isr_vector ORIGIN(FLASH) : { KEEP(*(.isr_vector)) } > FLASH\n    .text : { *(.text.reset) *(.text*) *(.rodata*) . = ALIGN(4); } > FLASH\n    .data : {\n        __data_start = .;\n        *(.data*)\n        . = ALIGN(4);\n        __data_end = .;\n    } > SRAM0 AT> FLASH\n    __data_load = LOADADDR(.data);\n    .bss (NOLOAD) : {\n        __bss_start = .;\n        *(.bss*) *(COMMON)\n        . = ALIGN(4);\n        __bss_end = .;\n    } > SRAM0\n}\nASSERT(SIZEOF(.isr_vector) == 244, \"Se requieren 61 entradas de vector\")\nASSERT(__bss_end <= __stack_top - 2048, \"SRAM insuficiente para la pila\")"
          },
          {
            "filename": "Makefile",
            "language": "makefile",
            "code": "ARM_AS ?= arm-none-eabi-as\nARM_LD ?= arm-none-eabi-ld\nARM_OBJCOPY ?= arm-none-eabi-objcopy\nASFLAGS := -g -mcpu=cortex-m3 -mthumb\nOBJECTS := start.o pio.o systick.o\n\n.PHONY: build clean\nbuild: due.bin\n\ndue.elf: $(OBJECTS) memory.ld\n\t$(ARM_LD) -T memory.ld -Map due.map -o $@ $(OBJECTS)\n\ndue.bin: due.elf\n\t$(ARM_OBJCOPY) -O binary $< $@\n\n%.o: %.s\n\t$(ARM_AS) $(ASFLAGS) -o $@ $<\n\nclean:\n\trm -f $(OBJECTS) due.elf due.bin due.map"
          },
          {
            "filename": "README.md",
            "language": "markdown",
            "code": "# Pulsador y LED en Arduino Due\n\nLa referencia es Arduino Due con ATSAM3X8E. Este firmware arranca en Thumb desde la flash en 0x00080000, usa SRAM0 a partir de 0x20070000 y configura el cristal de 12 MHz como reloj principal. El LED integrado **L** está en D13 / PB27. D7 / PC23 recibe el pulsador activo en bajo.\n\n## Compilar y cargar\n\n1. Con Arm GNU Toolchain 13.3.Rel1 en PATH y GNU Make ejecuta `make build`. Obtendrás `due.elf` para depurar y `due.bin` para grabar. `arm-none-eabi-objdump -hf due.elf` permite revisar las secciones. [Toolchain de Arm](https://developer.arm.com/downloads/-/arm-gnu-toolchain-downloads)\n2. Usa el puerto USB de programación. Instala Arduino SAM Boards 1.6.12, que trae BOSSA `1.6.1-arduino`. Cierra el monitor serie e identifica el puerto asignado a la placa antes de grabar. La grabación sustituye su programa. [Índice oficial de paquetes](https://downloads.arduino.cc/packages/package_index.json)\n3. Abre y cierra el puerto a 1200 baudios para entrar a SAM-BA. En Linux, con el puerto ya identificado en la variable `puerto`, ejecuta `stty -F \"$puerto\" 1200 hupcl`. En macOS, el equivalente usa `stty -f \"$puerto\" 1200 hupcl`. Espera a que el puerto esté disponible y confirma de nuevo su nombre.\n4. Con el `bossac` de Arduino en PATH, ejecuta `bossac --port=\"${puerto##*/}\" -U false -e -w -v -b due.bin -R`. El programador verifica la escritura, selecciona arranque desde flash y reinicia la placa. [Receta de carga oficial](https://github.com/arduino/ArduinoCore-sam/blob/master/platform.txt#L512-L526)\n\n## Conexión\n\nCon la placa apagada, conecta un pulsador normalmente abierto entre D7 / PC23 y GND. El firmware habilita el pull-up de PC23. La entrada trabaja a 3.3 V. Usa el LED integrado D13 / PB27 como salida. [Pinout oficial](https://docs.arduino.cc/resources/pinouts/A000056-full-pinout.pdf)\n\n## Resultado esperado\n\nAl arrancar, el LED cambia de estado cada 250 ms con el cristal de 12 MHz. Pulsa D7 durante más de 30 ms para pausar y apagar el LED. Mantener el botón presionado conserva el estado. Después de una liberación estable, la siguiente pulsación reanuda el parpadeo.\n\nPara documentar la prueba física, registra la versión de placa, el hash de `due.bin`, un ciclo inicial de parpadeo y dos pulsaciones largas separadas por más de 30 ms de liberación. Con un depurador conectado al puerto SWD/JTAG puedes observar `milis`, `fase_boton`, `activo` y los manejadores `SysTick_Handler` y `PIOC_Handler`."
          }
        ],
        "archive": "arduino-due.zip",
        "profile": "armv7m-thumb",
        "environment": "arduino-due",
        "requirements": "armv7m-thumb · arduino-due. GNU Arm para Cortex-M3 y GNU Make. Arduino Due para observar el resultado físico",
        "resultKind": "estado",
        "textOutput": "D13 alterna cada 250 ms. Una pulsación estable pausa y apaga el LED. La siguiente pulsación tras soltar reanuda el parpadeo.",
        "resultLabel": "Ver estado esperado",
        "hint": "El procedimiento de observación y el puerto de programación están en README.md.",
        "external": true
      }
    ]
  }
];
