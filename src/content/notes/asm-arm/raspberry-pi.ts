// Generado desde specs/asm-arm.md por scripts/prepare-asm-arm-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/asm-arm/raspberry-pi/definicion",
    "remember": "La imagen se ejecuta a partir de la dirección de carga configurada para la placa.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/definicion/inspeccionar-definicion",
        "title": "Desensamblar un arranque mínimo",
        "instructions": "Ver el bucle de espera que puede usar un programa bare metal.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\n.global inicio\ninicio:\n    mov r0, #12\nesperar:\n    b esperar",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -d -r fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "El desensamblador muestra MOV y un B sobre esperar.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/placa",
    "remember": "Para MMIO usa las direcciones físicas de la CPU de la placa seleccionada.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/placa/inspeccionar-placa",
        "title": "Inspeccionar las bases MMIO",
        "instructions": "Comprobar tres direcciones físicas del BCM2835 en el objeto.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.section .rodata\n.global bases_arm\nbases_arm:\n    .word 0x20200000, 0x20003000, 0x2000b200",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -s -j .rodata fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "Las tres palabras little-endian son 00 00 20 20, 00 30 00 20 y 00 b2 00 20.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/imagen",
    "remember": "Conserva el ELF junto a la imagen y usa el firmware de la misma revisión.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/imagen/inspeccionar-imagen",
        "title": "Extraer los bytes de arranque",
        "instructions": "Convertir una sección de un objeto mínimo en bytes planos.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.section .text.boot, \"ax\", %progbits\n.global _start\n_start:\n    cpsid if\n    b .",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objcopy -O binary -j .text.boot fragmento.o fragmento.bin\nwc -c < fragmento.bin",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "El objeto contiene símbolos y la salida plana contiene dos instrucciones A32 de cuatro bytes.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/gpio",
    "remember": "Limpia los tres bits del campo y preserva los pines vecinos.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/gpio/inspeccionar-gpio",
        "title": "Seleccionar GPIO17 como salida",
        "instructions": "Ver la secuencia de lectura, máscara y escritura de GPFSEL1.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\nconfigurar_gpio17:\n    ldr r0, =0x20200000\n    ldr r1, [r0, #4]\n    bic r1, r1, #(7 << 21)\n    orr r1, r1, #(1 << 21)\n    str r1, [r0, #4]\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -d -r fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "El desensamblado mantiene los accesos a GPFSEL1 con desplazamiento 4.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/led-pulsador",
    "remember": "El cableado y el muestreo completo están en el proyecto LED temporizado.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/led-pulsador/inspeccionar-led-pulsador",
        "title": "Leer el pulsador activo en bajo",
        "instructions": "Reconocer que el nivel cero corresponde al botón pulsado.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\nleer_gpio27:\n    ldr r1, =0x20200000\n    ldr r0, [r1, #0x34]\n    tst r0, #(1 << 27)\n    moveq r0, #1\n    movne r0, #0\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -d -r fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "El fragmento convierte el nivel bajo a 1 y el nivel alto a 0.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/timer",
    "remember": "Rearma C1 con el tiempo actual más el intervalo y reconoce el evento escribiendo un uno en CS.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/timer/inspeccionar-timer",
        "title": "Programar un compare a medio segundo",
        "instructions": "Inspeccionar el reconocimiento del match y la programación del siguiente.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\nrearmar_c1:\n    ldr r0, =0x20003000\n    mov r1, #2\n    str r1, [r0]\n    ldr r1, [r0, #4]\n    ldr r2, =500000\n    add r1, r1, r2\n    str r1, [r0, #0x10]\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -d -r fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "El objeto contiene la base del System Timer y el intervalo de 500000 µs. La suma conserva los 32 bits de CLO.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/irq-fiq",
    "remember": "Habilita la fuente del timer en el controlador y después libera solo la máscara I.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/irq-fiq/inspeccionar-irq-fiq",
        "title": "Habilitar solo la IRQ del canal 1",
        "instructions": "Identificar la máscara de IRQ1 y la apertura de I.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\nhabilitar_irq1:\n    cpsid if\n    ldr r0, =0x2000b200\n    mov r1, #2\n    str r1, [r0, #0x10]\n    mcr p15, 0, r0, c7, c10, 4\n    cpsie i\n    bx lr",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -d -r fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "La secuencia escribe la máscara 2 en Enable IRQs 1 y ejecuta CPSIE I.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/contexto",
    "remember": "Guarda LR antes de cualquier BL y devuelve la CPU al estado anterior por el retorno de excepción.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/contexto/inspeccionar-contexto",
        "title": "Guardar el contexto de una IRQ",
        "instructions": "Identificar el marco IRQ y la lectura de SPSR.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.text\nmarco_irq:\n    push {r0-r3, r12, lr}\n    mrs r0, spsr\n    nop\n    pop {r0-r3, r12, lr}\n    subs pc, lr, #4",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -d -r fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "El marco ocupa 24 bytes, y SUBS PC aplica el retorno de excepción.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/vector-retorno",
    "remember": "Cada LDR PC de la tabla carga el destino asociado sin mover el resto de registros.",
    "related": [
      "lenguajes/asm-arm/raspberry-pi/proyecto-led"
    ],
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/vector-retorno/inspeccionar-vector-retorno",
        "title": "Inspeccionar la tabla y el retorno IRQ",
        "instructions": "Encontrar el vector IRQ y su puntero a manejar_irq.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.section .vectors, \"ax\", %progbits\n.balign 32\ntabla_vectores:\n    .rept 8\n    ldr pc, [pc, #24]\n    .endr\n    .word detener, detener, detener, detener\n    .word detener, detener, manejar_irq, detener\n\n.text\ndetener:\n    b detener\nmanejar_irq:\n    subs pc, lr, #4",
        "filename": "fragmento.s",
        "commands": "arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s\narm-none-eabi-objdump -d -r fragmento.o",
        "language": "asm",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal",
        "resultKind": "inspeccion",
        "textOutput": "La séptima instrucción y el séptimo puntero corresponden a IRQ. El objeto registra los símbolos a resolver al enlazar.",
        "resultLabel": "Ver resultado esperado",
        "hint": "La inspección se hace sobre el objeto ensamblado.",
        "external": true
      }
    ]
  },
  {
    "id": "lenguajes/asm-arm/raspberry-pi/proyecto-led",
    "remember": "Consulta README.md para el cableado y la preparación de la microSD.",
    "examples": [
      {
        "id": "asm-arm/raspberry-pi/proyecto-led/construir-y-probar",
        "title": "Construir el proyecto Raspberry Pi Zero",
        "instructions": "Construir el firmware y observar la respuesta del LED al timer y al pulsador.",
        "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.section .text.boot, \"ax\", %progbits\n.global _start\n.type _start, %function\n_start:\n    cpsid if\n    cps #0x12\n    ldr sp, =__irq_stack_top\n    cps #0x13\n    ldr sp, =__svc_stack_top\n\n    @ Seleccionar la tabla de excepciones de esta imagen.\n    ldr r0, =tabla_vectores\n    mcr p15, 0, r0, c12, c0, 0\n    mrc p15, 0, r0, c1, c0, 0\n    bic r0, r0, #0x2000\n    mcr p15, 0, r0, c1, c0, 0\n    mcr p15, 0, r0, c7, c5, 4\n\n    ldr r0, =__bss_start\n    ldr r1, =__bss_end\n    mov r2, #0\n.Lborrar:\n    cmp r0, r1\n    strlo r2, [r0], #4\n    blo .Lborrar\n\n    bl gpio_iniciar\n    bl timer_iniciar\n    cpsie i\n.global en_espera\nen_espera:\n    @ CP15 Wait For Interrupt en ARM1176.\n    mcr p15, 0, r0, c7, c0, 4\n    b en_espera\n.size _start, .-_start\n.ltorg\n\n.section .vectors, \"ax\", %progbits\n.balign 32\n.global tabla_vectores\ntabla_vectores:\n    .rept 8\n    ldr pc, [pc, #24]\n    .endr\n    .word _start, detener, detener, detener\n    .word detener, detener, manejar_irq, detener\n\n.text\ndetener:\n    b detener\n\n.global manejar_irq\n.type manejar_irq, %function\nmanejar_irq:\n    push {r0-r3, r12, lr}\n    ldr r0, =0x2000b204     @ IRQ_PENDING_1\n    ldr r0, [r0]\n    tst r0, #2\n    beq irq_retorno\n\n    bl timer_programar\n    ldr r0, =ticks\n    ldr r1, [r0]\n    add r1, r1, #1\n    str r1, [r0]\n    bl gpio_actualizar\n\n.global tick_actualizado\ntick_actualizado:\n.global irq_retorno\nirq_retorno:\n    pop {r0-r3, r12, lr}\n    subs pc, lr, #4\n.size manejar_irq, .-manejar_irq\n.ltorg\n\n.bss\n.balign 4\n.global ticks\nticks:\n    .space 4",
        "filename": "start.s",
        "commands": "make build\narm-none-eabi-objdump -hf kernel.elf\n# Copia los archivos de arranque según README.md.\n# Para inspeccionar la imagen con GDB local, usa make debug.",
        "language": "asm",
        "files": [
          {
            "filename": "gpio.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.equ GPIO_BASE, 0x20200000\n.equ LED_MASK, 1 << 17\n.equ BOTON_MASK, 1 << 27\n\n.text\n.global gpio_iniciar\n.type gpio_iniciar, %function\ngpio_iniciar:\n    ldr r0, =GPIO_BASE\n    mov r1, #LED_MASK\n    str r1, [r0, #0x28]    @ GPCLR0: nivel bajo inicial\n    ldr r1, [r0, #4]       @ GPFSEL1: GPIO17 ocupa los bits 23:21\n    bic r1, r1, #(7 << 21)\n    orr r1, r1, #(1 << 21)\n    str r1, [r0, #4]\n    ldr r1, [r0, #8]       @ GPFSEL2: GPIO27 ocupa los bits 23:21\n    bic r1, r1, #(7 << 21)\n    str r1, [r0, #8]\n    mcr p15, 0, r0, c7, c10, 4\n    bx lr\n.size gpio_iniciar, .-gpio_iniciar\n\n.global gpio_actualizar\n.type gpio_actualizar, %function\ngpio_actualizar:\n    ldr r0, =GPIO_BASE\n    ldr r1, [r0, #0x34]    @ GPLEV0\n    tst r1, #BOTON_MASK\n    ldr r2, =led_estado\n    ldr r1, [r2]\n    moveq r1, #1           @ Pulsado: el pull-up cae a GND\n    eorne r1, r1, #1       @ Suelto: alternar el estado\n    str r1, [r2]\n\n    mov r2, #LED_MASK\n    cmp r1, #0\n    streq r2, [r0, #0x28]  @ GPCLR0\n    strne r2, [r0, #0x1c]  @ GPSET0\n    mcr p15, 0, r0, c7, c10, 4\n    bx lr\n.size gpio_actualizar, .-gpio_actualizar\n.ltorg\n\n.bss\n.balign 4\n.global led_estado\nled_estado:\n    .space 4"
          },
          {
            "filename": "timer.s",
            "language": "asm",
            "code": ".syntax unified\n.cpu arm1176jzf-s\n.arm\n.equ IRQ_BASE, 0x2000b200\n.equ TIMER_BASE, 0x20003000\n.equ INTERVALO_US, 500000\n.equ MATCH_1, 1 << 1\n\n.text\n.global timer_iniciar\n.type timer_iniciar, %function\ntimer_iniciar:\n    push {r4, lr}\n    ldr r4, =IRQ_BASE\n    mov r0, #0\n    str r0, [r4, #0x0c]    @ FIQ_CONTROL\n    mvn r0, #0\n    str r0, [r4, #0x1c]    @ Disable IRQs 1\n    str r0, [r4, #0x20]    @ Disable IRQs 2\n    str r0, [r4, #0x24]    @ Disable Basic IRQs\n    mcr p15, 0, r0, c7, c10, 4\n    bl timer_programar\n    mov r0, #MATCH_1\n    str r0, [r4, #0x10]    @ Enable IRQs 1\n    mcr p15, 0, r0, c7, c10, 4\n    pop {r4, pc}\n.size timer_iniciar, .-timer_iniciar\n\n.global timer_programar\n.type timer_programar, %function\ntimer_programar:\n    ldr r0, =TIMER_BASE\n    mov r1, #MATCH_1\n    str r1, [r0]           @ CS: escribir 1 limpia el match de C1\n    ldr r1, [r0, #4]       @ CLO\n    ldr r2, =INTERVALO_US\n    add r1, r1, r2\n    str r1, [r0, #0x10]    @ C1: suma módulo 2^32\n    mcr p15, 0, r0, c7, c10, 4\n    bx lr\n.size timer_programar, .-timer_programar\n.ltorg"
          },
          {
            "filename": "memory.ld",
            "language": "ld",
            "code": "ENTRY(_start)\n\nSECTIONS\n{\n    . = 0x00008000;\n    .text.boot : { KEEP(*(.text.boot)) }\n    .vectors ALIGN(32) : { KEEP(*(.vectors)) }\n    .text : { *(.text*) *(.rodata*) }\n    .data : { *(.data*) }\n    .bss ALIGN(8) (NOLOAD) : {\n        __bss_start = .;\n        *(.bss*) *(COMMON)\n        . = ALIGN(8);\n        __bss_end = .;\n    }\n    .stacks ALIGN(8) (NOLOAD) : {\n        . += 1024;\n        __irq_stack_top = .;\n        . += 4096;\n        __svc_stack_top = .;\n    }\n}\nASSERT(_start == 0x8000, \"El firmware debe arrancar en 0x8000\")\nASSERT(SIZEOF(.vectors) == 64, \"Se requieren ocho vectores y ocho destinos\")"
          },
          {
            "filename": "Makefile",
            "language": "makefile",
            "code": "ARM_AS ?= arm-none-eabi-as\nARM_LD ?= arm-none-eabi-ld\nARM_OBJCOPY ?= arm-none-eabi-objcopy\nQEMU ?= qemu-system-arm\nGDB_PORT ?= 3333\nASFLAGS := -g -mcpu=arm1176jzf-s\nOBJECTS := start.o gpio.o timer.o\n\n.PHONY: build debug clean\nbuild: kernel.img\n\nkernel.elf: $(OBJECTS) memory.ld\n\t$(ARM_LD) -T memory.ld -Map kernel.map -o $@ $(OBJECTS)\n\nkernel.img: kernel.elf\n\t$(ARM_OBJCOPY) -O binary $< $@\n\n%.o: %.s\n\t$(ARM_AS) $(ASFLAGS) -o $@ $<\n\ndebug: kernel.img\n\t$(QEMU) -M raspi0 -display none -serial none -monitor none \\\n\t  -device loader,file=kernel.img,addr=0x8000,cpu-num=0,force-raw=on \\\n\t  -S -gdb tcp:127.0.0.1:$(GDB_PORT)\n\nclean:\n\trm -f $(OBJECTS) kernel.elf kernel.img kernel.map"
          },
          {
            "filename": "config.txt",
            "language": "text",
            "code": "kernel=kernel.img\nkernel_address=0x8000\ndevice_tree=\ngpio=27=ip,np"
          },
          {
            "filename": "README.md",
            "language": "markdown",
            "code": "# LED temporizado en Raspberry Pi Zero v1.3\n\nLa referencia es Raspberry Pi Zero v1.3 con BCM2835 y conector J8 de 40 pines montado. El programa usa ARM1176JZF-S en estado A32. El mapa físico de la CPU es GPIO 0x20200000, System Timer 0x20003000 y controlador de IRQ 0x2000B200.\n\n## Construcción y carga\n\n1. Instala GNU Make y binutils para ARM bare metal. En Debian o Ubuntu, el paquete se llama binutils-arm-none-eabi.\n2. Ejecuta `make build`. Inspecciona `kernel.elf` con `arm-none-eabi-objdump -hf kernel.elf` y guarda `kernel.img` para la placa. La entrada está en `0x8000`.\n3. Usa una microSD dedicada con una partición de arranque FAT32. Copia `bootcode.bin`, `start.elf` y `fixup.dat` de una misma revisión. Esta receta fija la [revisión 1.20230405 del firmware oficial](https://github.com/raspberrypi/firmware/tree/1.20230405/boot).\n4. Copia también `config.txt` y `kernel.img` a la raíz de esa partición. Inserta la microSD con la placa apagada.\n\n## Cableado en J8\n\nCon la placa apagada, localiza el pin 1 en el esquema oficial y monta el circuito a 3.3 V. El LED y el pulsador comparten la tierra de la placa.\n\n- GPIO17, pin 11. Lleva el pin a una resistencia de 1 kΩ en serie con el ánodo del LED. Conecta el cátodo a GND, pin 6.\n- GPIO27, pin 13. Conecta ese nodo a 3.3 V, pin 1, por medio de una resistencia de 10 kΩ. Conecta el pulsador normalmente abierto entre el nodo y GND, pin 6. El botón suelto vale 1 y el botón pulsado vale 0.\n\nAl encender, el LED externo inicia apagado. Cada coincidencia del canal 1 del System Timer produce una IRQ, incrementa `ticks` y consulta el pulsador. Suelto, el LED alterna cada medio segundo. Al pulsar, queda encendido en el siguiente tick. Al soltar, vuelve a alternar. Se espera un ciclo de aproximadamente un segundo con el pulsador suelto.\n\n## Observación en placa\n\nRegistra la revisión de la placa y del firmware y el SHA-256 de `kernel.img`. Observa en GPIO17 al menos tres ciclos con el pulsador suelto y luego un ciclo de pulsación y liberación. Una sonda de 3.3 V en GPIO17 y GPIO27 permite guardar ambas señales. Los cambios de nivel esperados son la comprobación funcional del timer y del muestreo de botón.\n\n## Depuración con QEMU\n\nEjecuta `make debug` en una terminal y `gdb-multiarch -q kernel.elf` en otra. En GDB, usa `target remote 127.0.0.1:3333`, `hbreak tick_actualizado` y `continue`. Lee `ticks` y `led_estado` con `x/1uw &ticks` y `x/1uw &led_estado`. El loader de QEMU carga la imagen directamente a `0x8000`. La prueba de cableado y niveles se realiza en la placa.\n\n- [Esquema de Raspberry Pi Zero v1.3](https://pip-assets.raspberrypi.com/categories/579-raspberry-pi-zero/documents/RP-008366-DS-1-raspberry-pi-zero-reduced-schematics.pdf)\n- [Manual de periféricos BCM2835](https://datasheets.raspberrypi.com/bcm2835/bcm2835-peripherals.pdf)"
          }
        ],
        "archive": "raspi-bcm2835.zip",
        "profile": "armv6-a32",
        "environment": "raspi-bcm2835",
        "requirements": "armv6-a32 · raspi-bcm2835. GNU binutils para ARM bare metal, GNU Make y una Raspberry Pi Zero v1.3 para la observación física",
        "resultKind": "estado",
        "textOutput": "El LED alterna cada medio segundo con el pulsador suelto. Al pulsar queda encendido en el siguiente tick y al soltar vuelve a alternar.",
        "resultLabel": "Ver estado esperado",
        "hint": "Compara GPIO17 y GPIO27 en la placa. El depurador también permite seguir ticks y led_estado en el emulador.",
        "external": true
      }
    ]
  }
];
