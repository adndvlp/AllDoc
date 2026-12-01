# ASM ARM

## Arquitectura ARM

**Clave** `arquitectura`

### Definición

**Clave** `definicion`
**Definición** ARM agrupa arquitecturas con distintos juegos de instrucciones. El perfil y la CPU determinan qué código ejecuta un programa.
**Búsqueda** arquitectura arm, arm1176, armv6, procesador
**Para recordar** Identifica primero la CPU y el juego de instrucciones.

#### Ensamblar para ARMv6

**Clave** `ensamblar-para-armv6`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ejecutar una suma elemental en A32.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #4
    add r0, r0, #3
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La suma deja 7 en `r0` y el estado es 7.
**Estado Linux** 7
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### ISA y código máquina

**Clave** `isa`
**Definición** La ISA especifica las codificaciones y efectos de las instrucciones. El ensamblador convierte mnemónicos y operandos en esas codificaciones.
**Búsqueda** isa arm, código máquina, a32, inst, opcode
**Para recordar** El mismo cálculo usa codificaciones distintas según el juego de instrucciones.

#### Ver los bytes de ADD

**Clave** `codificar-add`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Relacionar un mnemónico con su codificación A32.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    .inst 0xe2800005
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `0xe2800005` codifica `add r0, r0, #5`. Los bytes son `05 00 80 e2` en little-endian y el estado es 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### CPU y ciclo de instrucción

**Clave** `cpu`
**Definición** La CPU lee e interpreta instrucciones y actualiza el estado arquitectónico. Este modelo permite razonar sobre el programa aunque el procesador solape su trabajo.
**Búsqueda** cpu arm, ciclo de instrucción, fetch decode execute, pc, cauce
**Para recordar** Sigue el estado observable después de cada instrucción.

#### Seguir un registro

**Clave** `seguir-r0`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Seguir tres cambios consecutivos de r0.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #2
    add r0, r0, #3
    sub r0, r0, #1
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `r0` pasa por 2, 5 y 4. El estado es 4.
**Estado Linux** 4
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### RISC y load/store

**Clave** `load-store`
**Definición** Las operaciones aritméticas ordinarias usan registros e inmediatos. Las cargas y almacenes trasladan datos entre memoria y registros.
**Búsqueda** risc, load/store, load store, ldr, str, memoria arm
**Para recordar** Modifica un dato en memoria con una carga y un almacén explícitos.

#### Actualizar una palabra

**Clave** `actualizar-palabra`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar 8, sumar 4 y leer el valor guardado.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r1, =dato
    ldr r0, [r1]
    add r0, r0, #4
    str r0, [r1]
    ldr r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
.data
.balign 4
dato: .word 8
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `dato` pasa de 8 a 12 y el estado es 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### A32, T32 y A64

**Clave** `conjuntos-instrucciones`
**Definición** A32 y T32 son juegos de instrucciones de AArch32. A64 pertenece a AArch64. El perfil determina cuáles están disponibles.
**Búsqueda** A32 T32 A64, aarch32, aarch64, arm64, thumb
**Para recordar** A32 y A64 codifican instrucciones de 32 bits. T32 incluye formas de 16 y 32 bits según el perfil.
**Nota** Cortex-M0 ejecuta Thumb y sus registros generales tienen 32 bits.

#### Sumar en A32

**Clave** `sumar-en-a32`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Seleccionar A32 con .arm.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    add r0, r0, #5
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El ejecutable A32 termina con estado 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Sumar en Thumb

**Clave** `sumar-en-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Ensamblar el mismo cálculo para Cortex-M0.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #7
    adds r0, r0, #5
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** `objdump` muestra MOVS, ADDS y BX LR. La función calcula 12 en `r0`.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### Perfiles y versiones

**Clave** `perfiles`
**Definición** ARM1176JZF-S implementa ARMv6 con las extensiones de ese modelo. Cortex-M0 implementa ARMv6-M con un repertorio Thumb.
**Búsqueda** armv6, armv6-m, arm1176jzf-s, cortex-m0, perfiles arm
**Para recordar** Comprueba CPU, estado y operandos antes de trasladar una instrucción.

#### Sumar desde R8 en A32

**Clave** `sumar-desde-r8`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar R8 como origen de una suma inmediata.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r8, #7
    add r0, r8, #5
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La forma A32 admite `r8` y el estado es 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Usar registros bajos en Cortex-M0

**Clave** `usar-registros-bajos`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Adaptar los operandos de la suma al perfil Thumb.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r1, #7
    adds r0, r1, #5
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** ADDS acepta registros bajos y un inmediato de tres bits en esta forma. El resultado es 12.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### Memoria y buses

**Clave** `memoria-buses`
**Definición** La memoria direccionable por bytes asigna una dirección a cada byte. El ancho de una carga y el ancho del bus describen propiedades distintas.
**Búsqueda** memoria arm, bus, byte addressable, ldrb
**Para recordar** Avanza una dirección para recorrer un byte.

#### Leer el segundo byte

**Clave** `leer-segundo-byte`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar un byte en el desplazamiento 1.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r1, datos
    ldrb r0, [r1, #1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .byte 7, 5, 90, 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La carga extrae el segundo valor y el estado es 5.
**Estado Linux** 5
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### ISA, ABI y entorno

**Clave** `isa-abi-entorno`
**Definición** La ISA describe las instrucciones. Una ABI describe contratos entre componentes y el entorno determina los servicios disponibles.
**Búsqueda** isa abi entorno, linux eabi, svc, syscall arm, aapcs
**Para recordar** En Linux ARM EABI, los servicios del kernel usan su propia convención.

#### Solicitar exit a Linux

**Clave** `salir-en-linux`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Comunicar un estado mediante la ABI del kernel.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #23
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `r7=1` elige `exit` y `r0=23` proporciona el argumento. Linux entrega el estado 23.
**Estado Linux** 23
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

## Representación de datos

**Clave** `representacion`

### Definición

**Clave** `definicion`
**Definición** Un patrón de bits admite distintas interpretaciones. El ancho y la operación determinan cómo leerlo.
**Búsqueda** representación de datos arm, bits, enteros, hexadecimal
**Para recordar** Anota el ancho del dato junto a su valor.

#### Observar un patrón

**Clave** `leer-patron`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar una constante escrita en hexadecimal.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0x2a
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El patrón `0x2a` se observa como estado 42.
**Estado Linux** 42
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Binario y hexadecimal

**Clave** `bases`
**Definición** Un dígito hexadecimal representa cuatro bits. Para convertir desde binario, agrupa desde el bit de menor peso.
**Búsqueda** binario y hexadecimal arm, bases, nibble, 0x, 0b
**Para recordar** `0b00101010`, `0x2a` y 42 representan el mismo valor.

#### Cargar 42 en binario

**Clave** `constante-binaria`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Probar un literal binario de GNU as.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0b00101010
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El proceso termina con estado 42.
**Estado Linux** 42
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Byte, halfword, word y doubleword

**Clave** `tamanos`
**Definición** Byte, halfword, word y doubleword indican tamaños de 8, 16, 32 y 64 bits en Arm.
**Búsqueda** byte halfword word doubleword, .byte .hword .word .quad, tamaño arm
**Para recordar** Una palabra ocupa cuatro bytes. Dos registros A32 pueden contener un doubleword.

#### Declarar datos de cuatro anchos

**Clave** `declarar-cuatro-anchos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer el segundo byte tras declarar una palabra alineada.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r1, palabra
    ldrb r0, [r1, #1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
palabra: .word 0x01020304
medio: .hword 0x0102
uno: .byte 1
    .balign 8
doble: .quad 0x0102030405060708
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `.byte`, `.hword`, `.word` y `.quad` declaran 1, 2, 4 y 8 bytes. El estado es 3.
**Estado Linux** 3
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Enteros sin signo

**Clave** `sin-signo`
**Definición** Un entero sin signo de n bits representa de 0 a 2ⁿ−1. Cada bit aporta una potencia de dos.
**Búsqueda** enteros sin signo arm, uint32, unsigned, 0xff, ldrb
**Para recordar** LDRB amplía el byte con ceros.

#### Cargar el máximo de un byte

**Clave** `byte-maximo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer 0xff como entero sin signo.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r1, dato
    ldrb r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
dato: .byte 0xff, 0, 0, 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `r0` queda en `0x000000ff` y el estado es 255.
**Estado Linux** 255
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Complemento a dos

**Clave** `complemento-a-dos`
**Definición** En complemento a dos, el bit superior aporta −2ⁿ⁻¹. Negar equivale a invertir los bits y sumar uno dentro del mismo ancho.
**Búsqueda** complemento a dos ARM, int32, signed, negativo, representación
**Para recordar** `0xfffffffd` representa −3 como entero con signo de 32 bits.

#### Construir −3

**Clave** `representar-menos-tres`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Obtener el patrón de −3 invirtiendo los bits de 2.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #2
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `r0` queda en `0xfffffffd`. La terminal observa el byte bajo como estado 253.
**Estado Linux** 253
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Carry y overflow

**Clave** `carry-overflow`
**Definición** C indica acarreo sin signo en suma. V indica desbordamiento con signo. Pueden diferir para la misma operación.
**Búsqueda** carry overflow arm, acarreo, desbordamiento, nzcv, 0xffffffff, 0x7fffffff
**Para recordar** Lee el nibble alto de CPSR en orden N, Z, C y V.

#### Sumar uno al máximo sin signo

**Clave** `acarreo-sin-overflow`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Capturar NZCV de 0xffffffff + 1.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #0
    adds r0, r0, #1
    mrs r1, cpsr
    mov r0, r1, lsr #28
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El resultado es 0. N=0, Z=1, C=1 y V=0. El nibble `0110` se observa como estado 6.
**Estado Linux** 6
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Sumar uno al máximo con signo

**Clave** `overflow-sin-acarreo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Capturar NZCV de 0x7fffffff + 1.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #0x80000000
    adds r0, r0, #1
    mrs r1, cpsr
    mov r0, r1, lsr #28
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El resultado es `0x80000000`. N=1, Z=0, C=0 y V=1. El estado es 9.
**Estado Linux** 9
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Little-endian

**Clave** `endianness`
**Definición** En little-endian, el byte menos significativo de un dato multibyte va en la dirección más baja.
**Búsqueda** little-endian arm, endianness, orden de bytes, 0x12345678
**Para recordar** `0x12345678` ocupa los bytes `78 56 34 12` en direcciones crecientes.

#### Identificar el primer byte

**Clave** `primer-byte`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar el byte de menor dirección de 0x12345678.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r1, dato
    ldrb r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
dato: .word 0x12345678
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Se obtiene `0x78` y el estado es 120.
**Estado Linux** 120
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### ASCII y cadenas de bytes

**Clave** `ascii`
**Definición** ASCII asigna un número a cada carácter básico. GNU as emite el texto con `.ascii` y añade un cero final con `.asciz`.
**Búsqueda** ascii arm, .ascii, .asciz, cadena, nul, bytes
**Para recordar** Ten en cuenta el terminador al calcular la longitud de la cadena.

#### Leer una letra por su offset

**Clave** `leer-letra-r`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar el código de R en ARM seguido de un salto de línea.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r1, texto
    ldrb r0, [r1, #1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
texto: .ascii "ARM\n"
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** R está en el offset 1. Su byte es `0x52` y el estado es 82.
**Estado Linux** 82
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

## Sintaxis y estructura

**Clave** `sintaxis`

### Definición

**Clave** `definicion`
**Definición** El archivo mezcla instrucciones para la CPU y directivas que procesan el ensamblador y el enlazador.
**Búsqueda** sintaxis arm, gnu as, directiva, .text, .global
**Para recordar** Separa las directivas de organización de las instrucciones que actualizan el estado.

#### Organizar un archivo mínimo

**Clave** `directivas-y-ejecucion`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Declarar la entrada y ejecutar una instrucción.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #3
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `.text` y `.global` preparan el objeto. MOV escribe 3 y el estado es 3.
**Estado Linux** 3
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Mnemónicos, operandos y comentarios

**Clave** `operandos`
**Definición** El mnemónico indica la operación. Los operandos proporcionan registros, constantes o direcciones según la forma.
**Búsqueda** mnemónicos arm, operandos, comentario @, origen, destino
**Para recordar** En una resta A32 de tres operandos, el destino aparece primero.
**Nota** En GNU as para ARM, `@` introduce un comentario de línea.

#### Leer los operandos de SUB

**Clave** `orden-de-operandos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Restar 2 al contenido del registro fuente.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #9
    sub r0, r1, #2  @ Destino, origen, inmediato
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El resultado va a `r0`. `r1` conserva 9 y el estado es 7.
**Estado Linux** 7
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Etiquetas y símbolos

**Clave** `etiquetas`
**Definición** Una etiqueta nombra una posición del programa. El ensamblador o enlazador resuelve su dirección según la referencia.
**Búsqueda** etiquetas arm, símbolos, label, branch, destino de salto
**Para recordar** Usa la etiqueta para que el offset se recalcule cuando edites el código.

#### Saltar a una etiqueta local

**Clave** `saltar-a-etiqueta`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Saltar una segunda escritura de r0.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #5
    b .Lfin
    mov r0, #99
.Lfin:
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El salto conserva 5 en `r0` y el estado es 5.
**Estado Linux** 5
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Inmediatos

**Clave** `inmediatos`
**Definición** Un inmediato se representa en la propia instrucción. El rango depende de la operación y la forma elegida.
**Búsqueda** inmediatos arm, immediate, literal, mov, #, thumb
**Para recordar** Un valor útil para el programa puede superar el rango de un operando.
**Nota** MOV inmediato en A32 puede construir el valor rotando un campo de ocho bits un número par de posiciones.

#### Cargar un inmediato A32

**Clave** `inmediato-a32`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar 128 con MOV.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0x80
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El inmediato cabe en la forma mostrada y el estado es 128.
**Estado Linux** 128
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Sumar un inmediato Thumb

**Clave** `inmediato-de-ocho-bits`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar una forma que comparte destino y primer origen.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #200
    adds r0, #9
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La variante de dos operandos admite el inmediato de ocho bits. El resultado es 209.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### `.syntax unified`, `.arch` y `.cpu`

**Clave** `arquitectura-directivas`
**Definición** `.syntax unified` selecciona UAL. `.arch` y `.cpu` especifican la arquitectura o CPU que el ensamblador debe tomar como objetivo.
**Búsqueda** .syntax unified, .arch armv6, .cpu arm1176jzf-s, directivas arm, ual
**Para recordar** La CPU declarada debe admitir las instrucciones del archivo.

#### Seleccionar ARM1176

**Clave** `seleccionar-cpu`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Declarar arquitectura y CPU antes de ensamblar.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.arch armv6
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #6
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Se genera un objeto ELF32 ARM y el programa termina con estado 6.
**Estado Linux** 6
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### `.arm`, `.thumb`, `.thumb_func`

**Clave** `estado-directivas`
**Definición** `.arm` y `.thumb` seleccionan el estado de codificación. `.thumb_func` marca el siguiente símbolo de entrada como función Thumb.
**Búsqueda** .arm, .thumb, .thumb_func, thumb_func, estado arm, símbolo thumb
**Para recordar** El estado afecta al código máquina y a la entrada que el enlazador reconoce.

#### Marcar una entrada Thumb

**Clave** `marcar-entrada-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Ensamblar una función sin sistema operativo.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #7
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** El símbolo `ejemplo` se marca como función Thumb. El desensamblado muestra `bx lr`.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### `.text`, `.data`, `.bss`, `.rodata`

**Clave** `secciones`
**Definición** ELF separa código, datos inicializados, datos de solo lectura y almacenamiento que el cargador inicializa a cero.
**Búsqueda** .text .data .bss .rodata, secciones elf arm, memoria, reserva
**Para recordar** Pon los datos modificables en una sección escribible.

#### Leer y escribir secciones

**Clave** `combinar-secciones`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar datos inicializados y guardar el total en .bss.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r1, =inicio
    ldr r0, [r1]
    ldr r1, =incremento
    ldr r2, [r1]
    add r0, r0, r2
    ldr r1, =total
    ldr r2, [r1]
    add r0, r0, r2
    str r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
.data
.balign 4
inicio: .word 5
.section .rodata
.balign 4
incremento: .word 7
.bss
.balign 4
total: .space 4
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El cero inicial de `total`, el 5 escribible y el 7 de solo lectura producen 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### `.global`, `.type`, `.size`

**Clave** `simbolos`
**Definición** `.global` exporta un símbolo. `.type` y `.size` indican su clase y tamaño en la tabla ELF.
**Búsqueda** .global .type .size, símbolos elf, _start, readelf arm
**Para recordar** El enlazador elige el símbolo de entrada con `-e _start`.

#### Inspeccionar _start

**Clave** `inspeccionar-start`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Declarar una función y consultar su tamaño en el objeto.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    mov r0, #8
    mov r7, #1
    svc #0
.size _start, . - _start
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-readelf -sW main.o &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `readelf` lista `_start` como símbolo global de función de 12 bytes. El ELF termina con estado 8.
**Estado Linux** 8
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### `.equ` y `.set`

**Clave** `constantes`
**Definición** GNU as permite asignar expresiones a símbolos con `.equ` y `.set`. Estas expresiones se resuelven al ensamblar.
**Búsqueda** .equ .set, constantes arm, símbolos absolutos, .equiv
**Para recordar** Usa `.equiv` si quieres que el ensamblador rechace una redefinición.

#### Calcular con símbolos

**Clave** `calcular-con-simbolos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar .equ y reasignar otro símbolo con .set.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    .equ BASE, 7
    .set INCREMENTO, 4
    .set INCREMENTO, 5
    mov r0, #BASE
    add r0, r0, #INCREMENTO
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Se usan la base 7 y la última asignación de 5. El estado es 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Primer programa

**Clave** `primer-programa`
**Definición** El ensamblador crea un objeto y el enlazador prepara un ELF ejecutable. Linux ARM EABI puede iniciarlo en `_start` sin una biblioteca C.
**Búsqueda** primer programa arm, hello world arm, hola arm, qemu-arm, svc write exit
**Para recordar** `write` transfiere bytes y `exit` comunica el estado.
**Nota** En Debian o Ubuntu, instala `binutils-arm-linux-gnueabi` y `qemu-user`. Si tu equipo usa otro sistema, ejecuta la receta en GNU/Linux.

#### Imprimir ARM

**Clave** `imprimir-arm`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Escribir cuatro bytes y comprobar el resultado de write.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #1
    adr r1, texto
    mov r2, #4
    mov r7, #4
    svc #0
    cmp r0, #4
    moveq r0, #0
    movne r0, #1
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
texto: .ascii "ARM\n"
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `salida`
**Resultado esperado** Se escribe `ARM` seguido de un salto de línea y el estado es 0 si write transfirió los cuatro bytes.
**Estado Linux** 0
**Salida Linux** "ARM\n"
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

## Registros y estado

**Clave** `registros`

### Definición

**Clave** `definicion`
**Definición** Los registros generales de AArch32 tienen 32 bits. Algunos registros se usan para datos y otros tienen funciones especiales.
**Búsqueda** registros arm, aarch32, estado, gpr
**Para recordar** El ancho del registro determina cuántos bits conserva el resultado.

#### Copiar un registro

**Clave** `copiar-registro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Duplicar en r0 el valor de r2.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r2, #42
    mov r0, r2
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los dos registros contienen 42 y el estado es 42.
**Estado Linux** 42
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### R0–R12

**Clave** `registros-generales`
**Definición** Las formas ordinarias A32 suelen admitir `r0` a `r12`. Algunas formas Thumb de Cortex-M0 solo admiten registros bajos.
**Búsqueda** r0 r12, r8 arm, registros altos, registros bajos, gpr
**Para recordar** Revisa las restricciones de cada codificación antes de usar registros altos.

#### Sumar registros altos

**Clave** `sumar-registros-altos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar r8 y r12 como operandos A32.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r8, #2
    mov r12, #20
    add r0, r12, r8
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El resultado es 22 y el proceso termina con estado 22.
**Estado Linux** 22
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### SP, LR y PC

**Clave** `sp-lr-pc`
**Definición** En AArch32, `r13` es SP, `r14` es LR y `r15` es PC. SP apunta a la pila, BL escribe LR y PC interviene en el flujo.
**Búsqueda** sp r13, lr r14, pc r15, stack pointer, link register
**Para recordar** `bl` prepara el retorno y `bx lr` vuelve desde una función hoja.

#### Llamar y volver

**Clave** `llamar-y-volver`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Llamar una función hoja que entrega 5.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    bl valor
    b .Lsalir
.Lsalir:
    mov r7, #1
    svc #0
valor:
    mov r0, #5
    bx lr
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La subrutina devuelve 5 y regresa al salto que precede a la salida.
**Estado Linux** 5
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### CPSR y APSR

**Clave** `estado`
**Definición** CPSR contiene indicadores y estado de control en A32 clásico. APSR expone indicadores de aplicación en Cortex-M.
**Búsqueda** cpsr, apsr, mrs, estado arm, cortex-m0
**Para recordar** Consulta qué campos expone el perfil usado por el ejemplo.

#### Capturar NZCV desde CPSR

**Clave** `capturar-cpsr`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer el nibble NZCV tras comparar cero con cero.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0
    cmp r0, #0
    mrs r0, cpsr
    mov r0, r0, lsr #28
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La comparación igual da NZCV = `0110`. El estado es 6.
**Estado Linux** 6
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Capturar NZCV desde APSR

**Clave** `capturar-apsr`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Leer el nibble NZCV de una comparación Thumb.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #1
    cmp r0, #1
    mrs r0, apsr
    lsrs r0, r0, #28
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La comparación produce NZCV = `0110` y la función entrega el nibble capturado, 6.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### N, Z, C y V

**Clave** `nzcv`
**Definición** N identifica el signo del resultado truncado, Z identifica cero, C registra acarreo o ausencia de préstamo y V indica desbordamiento con signo.
**Búsqueda** NZCV ARM, negativo cero carry overflow, flags, cmp, préstamo
**Para recordar** En una resta sin signo, C=1 indica que la resta se hizo sin préstamo.

#### Capturar una resta con préstamo

**Clave** `capturar-prestamo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Comparar 1 con 2 y leer las banderas.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #1
    cmp r0, #2
    mrs r0, cpsr
    mov r0, r0, lsr #28
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** CMP calcula las banderas de −1. N=1, Z=0, C=0 y V=0, de modo que el estado es 8.
**Estado Linux** 8
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Sufijo S

**Clave** `sufijo-s`
**Definición** En A32, el sufijo S selecciona formas que actualizan banderas. Qué banderas cambian depende de la operación.
**Búsqueda** sufijo s arm, set flags, add adds, nzcv
**Para recordar** ADD y ADDS pueden dejar el mismo resultado y banderas distintas.

#### Conservar NZCV con ADD

**Clave** `add-conserva`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Comparar 1 con 1 y sumar una unidad con ADD.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #1
    cmp r0, #1
    add r0, r0, #1
    mrs r0, cpsr
    mov r0, r0, lsr #28
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La suma da 2 y conserva NZCV = `0110`. El estado es 6.
**Estado Linux** 6
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Actualizar NZCV con ADDS

**Clave** `adds-actualiza`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Repetir la suma con el sufijo S.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #1
    cmp r0, #1
    adds r0, r0, #1
    mrs r0, cpsr
    mov r0, r0, lsr #28
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La suma da 2 y actualiza NZCV a `0000`. El estado es 0.
**Estado Linux** 0
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### MOV y MOVS

**Clave** `mov`
**Definición** MOV copia un operando a un registro. MOVS actualiza indicadores a partir del valor copiado.
**Búsqueda** mov movs arm, copiar registro, inmediato, cero, z flag
**Para recordar** Con MOVS, Z refleja si el valor escrito es cero.
**Nota** En A32, el desplazamiento o la codificación del inmediato puede determinar C. V se conserva.

#### Observar Z con MOVS

**Clave** `observar-z-en-movs`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Mover cero y comprobar la condición NE.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #5
    cmp r0, #0
    movs r0, #0
    movne r0, #1
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** MOVS activa Z y MOVNE queda sin ejecutar. El estado es 0.
**Estado Linux** 0
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Cargar un inmediato en Cortex-M0

**Clave** `movs-inmediato`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar MOVS con registro bajo e inmediato.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #42
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función devuelve 42. En esta forma, MOVS actualiza N y Z y conserva C y V.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### MVN y MVNS

**Clave** `mvn`
**Definición** MVN escribe el complemento bit a bit. MVNS actualiza N y Z a partir del patrón escrito.
**Búsqueda** mvn mvns arm, invertir bits, 0xffffffff, complemento bit a bit
**Para recordar** Invertir los 32 bits de cero produce `0xffffffff`.

#### Invertir cero en A32

**Clave** `invertir-cero`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Construir un patrón con todos los bits a uno.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #0
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `r0` recibe `0xffffffff` y sus ocho bits bajos dan estado 255.
**Estado Linux** 255
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Invertir un registro en Thumb

**Clave** `invertir-registro`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Aplicar MVNS a un registro bajo.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #0
    mvns r0, r0
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** MVNS escribe `0xffffffff` y actualiza N y Z.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### NOP

**Clave** `nop`
**Definición** NOP avanza el flujo sin cambiar los registros generales ni las banderas. Su coste temporal depende de la implementación.
**Búsqueda** nop arm, no operation, instrucción vacía
**Para recordar** Usa NOP para un espacio de código y mide el tiempo si dependes de él.

#### Preservar un valor con NOP

**Clave** `preservar-registro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Observar que NOP deja r0 intacto.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #42
    nop
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El valor sigue siendo 42 y el estado es 42.
**Estado Linux** 42
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Ensamblar NOP en Thumb

**Clave** `nop-en-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Inspeccionar la forma para Cortex-M0.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #42
    nop
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** El desensamblado muestra NOP entre la carga y el retorno. El valor entregado es 42.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

## Aritmética entera

**Clave** `aritmetica`

### Definición

**Clave** `definicion`
**Definición** La aritmética entera de ARM opera sobre registros. En A32, al escribir un resultado de 32 bits se conservan sus 32 bits bajos.
**Búsqueda** aritmética arm, enteros, registro, a32, alu
**Para recordar** El ancho del registro determina cuándo se desborda el resultado.

#### Restar una unidad

**Clave** `restar-una-unidad`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Observar el resultado de restar 1 a 0 y distinguirlo del estado de salida que lee la terminal.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0
    sub r0, r0, #1
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La resta deja `0xffffffff` en `r0`. La terminal muestra `Estado: 255` porque lee los 8 bits bajos del estado.
**Estado Linux** 255
**Evidencia** El estado descrito es el resultado esperado del programa en Linux ARM32.

### ADD y ADDS

**Clave** `add`
**Definición** `ADD` suma dos operandos y escribe el resultado en un registro. En A32, `ADD` conserva las banderas y `ADDS` actualiza `N`, `Z`, `C` y `V`.
**Búsqueda** add arm, adds, suma arm, addition, a32, acarreo, overflow, nzcv
**Para recordar** En `add r0, r0, #5`, el primer `r0` es el destino y `#5` es un inmediato.
**Nota** `C` indica acarreo sin signo y `V` indica desbordamiento con signo. Cortex-M0 usa Thumb y admite otras formas de operandos.

#### Sumar dos enteros

**Clave** `sumar-dos-enteros`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar 7 y 5. Cambia el inmediato por 9 y vuelve a ensamblar para observar el nuevo estado.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    add r0, r0, #5
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El programa termina con estado 12 y deja stdout vacío. Al cambiar `#5` por `#9`, termina con estado 16.
**Estado Linux** 12
**Evidencia** La ficha muestra estados esperados. El paso `printf` de la receta los hace visibles en la terminal.

#### Sumar dos enteros en Cortex-M0

**Clave** `sumar-7-mas-5-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Ensamblar la variante Thumb de la suma A32.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #7
    adds r0, r0, #5
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** Se generan MOVS, ADDS y BX LR. La función calcula 12 y ADDS actualiza NZCV.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### ADC y ADCS

**Clave** `adc`
**Definición** ADC suma los operandos y C. ADCS también actualiza NZCV.
**Búsqueda** adc adcs arm, sumar acarreo, carry in, multiprecisión
**Para recordar** Prepara C. Comparar un registro consigo mismo deja C=1.
**Nota** Cortex-M0 usa ADCS con registros bajos y destino igual al primer origen.

#### Sumar con acarreo de entrada

**Clave** `sumar-con-c-uno`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Calcular 9 + 2 + 1.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #9
    mov r1, #2
    cmp r0, r0
    adc r0, r0, r1
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** ADC añade el C=1 dejado por CMP. El estado es 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Sumar con ADCS en Thumb

**Clave** `adcs-registros-bajos`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar el destino como primer operando.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #9
    movs r1, #2
    cmp r0, r0
    adcs r0, r1
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La suma es 12 y ADCS actualiza NZCV.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### SUB y SUBS

**Clave** `sub`
**Definición** SUB resta el segundo operando al primero. SUBS escribe el resultado y actualiza NZCV.
**Búsqueda** sub subs arm, resta, préstamo, banderas, carry
**Para recordar** En SUBS, C=1 indica una resta sin préstamo sin signo.

#### Restar 7 a 12

**Clave** `restar-siete`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Actualizar las banderas al calcular 12 − 7.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #12
    subs r0, r0, #7
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El resultado es 5 y NZCV = `0010`. El estado es 5.
**Estado Linux** 5
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Restar un inmediato Thumb

**Clave** `restar-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar SUBS de tres operandos con inmediato de tres bits.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #12
    subs r0, r0, #7
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función calcula 5 y la resta actualiza NZCV.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### SBC y SBCS

**Clave** `sbc`
**Definición** SBC resta el segundo operando y el préstamo de entrada, representado como 1−C. SBCS también actualiza NZCV.
**Búsqueda** sbc sbcs arm, borrow, préstamo, resta con acarreo
**Para recordar** Con C=0 se resta una unidad adicional.
**Nota** En Cortex-M0 se usa SBCS con registros bajos y destino igual al primer origen.

#### Consumir un préstamo

**Clave** `restar-con-prestamo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Calcular 8 − 3 − 1.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #8
    mov r1, #9
    mov r2, #3
    cmp r0, r1
    sbc r0, r0, r2
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** CMP deja C=0. SBC consume ese préstamo y el estado es 4.
**Estado Linux** 4
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Restar con SBCS en Thumb

**Clave** `sbcs-registros-bajos`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Repetir la resta con la forma de dos operandos.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #8
    movs r1, #9
    movs r2, #3
    cmp r0, r1
    sbcs r0, r2
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** SBCS calcula 4 y actualiza NZCV.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### RSB y negación

**Clave** `rsb`
**Definición** RSB invierte el orden de los operandos de la resta. Restar un valor a cero permite negarlo.
**Búsqueda** rsb rsbs arm, negación, reverse subtract, complemento a dos
**Para recordar** `rsb r0, r0, #0` calcula `0 − r0`.

#### Negar 5 en A32

**Clave** `negar-cinco`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Formar el patrón de −5.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #5
    rsb r0, r0, #0
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `r0` adquiere `0xfffffffb` y el byte bajo da estado 251.
**Estado Linux** 251
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Negar 5 en Cortex-M0

**Clave** `negar-con-rsbs`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar RSBS inmediato cero.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #5
    rsbs r0, r0, #0
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** Se obtiene `0xfffffffb` y RSBS actualiza NZCV.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### CMP

**Clave** `cmp`
**Definición** CMP calcula las banderas de una resta y descarta el resultado. Las condiciones con signo y sin signo consultan distintas banderas.
**Búsqueda** cmp arm, comparar, signed unsigned, lt hi
**Para recordar** El patrón de −1 es menor que 1 con signo y mayor que 1 sin signo.

#### Comparar con dos interpretaciones

**Clave** `comparar-mismo-patron`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Contabilizar dos condiciones del mismo CMP.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #0
    mov r1, #0
    cmp r0, #1
    addlt r1, r1, #1
    addhi r1, r1, #2
    mov r0, r1
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** LT aporta 1 y HI aporta 2. Se observa el estado 3.
**Estado Linux** 3
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### CMN

**Clave** `cmn`
**Definición** CMN calcula banderas de suma sin escribir el resultado. Es útil para comprobar si la suma modular es cero.
**Búsqueda** cmn arm, comparar negativos, flags suma, zero flag
**Para recordar** Lee Z para detectar que dos operandos suman cero en el ancho de la instrucción.

#### Comparar por suma

**Clave** `sumar-opuestos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Capturar las banderas de −5 + 5.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #4
    cmn r0, #5
    mrs r0, cpsr
    mov r0, r0, lsr #28
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La suma interna da cero con acarreo. NZCV = `0110` y el estado es 6.
**Estado Linux** 6
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### MUL y MULS

**Clave** `mul`
**Definición** MUL conserva los 32 bits bajos del producto. MULS actualiza N y Z. En Cortex-M0, MULS conserva C y V.
**Búsqueda** mul muls arm, multiplicación entera, producto bajo, cortex-m0
**Para recordar** En A32, usa una multiplicación larga cuando necesites los 64 bits.

#### Multiplicar 3 por 4

**Clave** `multiplicar-tres-cuatro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Escribir el producto en un registro distinto de las fuentes.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #3
    mov r2, #4
    mul r0, r1, r2
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El producto cabe en 32 bits y el estado es 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Multiplicar en Cortex-M0

**Clave** `multiplicar-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar la forma Thumb con destino solapado con una fuente.
**Requisitos** GNU Binutils arm-none-eabi para Cortex-M0
**Archivo** `ejemplo.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #3
    movs r1, #4
    muls r0, r1, r0
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función devuelve 12 y MULS actualiza N y Z.
**Evidencia** La receta ensambla y desensambla un objeto para Cortex-M0.

### MLA y MLS según ISA

**Clave** `mla-mls`
**Definición** MLA suma un producto a un acumulador. MLS resta un producto del acumulador en los perfiles que la ofrecen.
**Búsqueda** mla mls arm, multiplicar acumular, multiply accumulate, arm1176
**Para recordar** ARM1176 admite MLA. Puedes sustituir MLS por MUL y SUB.
**Nota** Cortex-M0 dispone de MULS y necesita instrucciones separadas para acumular.

#### Multiplicar y sumar

**Clave** `multiplicar-y-sumar`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Calcular 2 × 4 + 5.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #2
    mov r2, #4
    mov r3, #5
    mla r0, r1, r2, r3
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** MLA produce 13 y se observa el estado 13.
**Estado Linux** 13
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Restar un producto

**Clave** `sustituir-mls`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Calcular 20 − 2 × 4 con instrucciones ARMv6.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #2
    mov r2, #4
    mov r3, #20
    mul r0, r1, r2
    sub r0, r3, r0
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** MUL obtiene 8 y SUB deja 12. El estado es 12.
**Estado Linux** 12
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### UMULL y SMULL

**Clave** `multiplicacion-larga`
**Definición** UMULL interpreta las fuentes sin signo. SMULL las interpreta con signo. Ambas conservan los 64 bits del producto en dos registros.
**Búsqueda** umull smull arm, multiplicación larga, parte alta, 64 bits, producto
**Para recordar** Los destinos se escriben en orden de palabra baja a palabra alta.

#### Observar la parte alta sin signo

**Clave** `multiplicar-sin-signo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Multiplicar 0xffffffff por 2 sin signo.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r1, #0
    mov r2, #2
    umull r3, r0, r1, r2
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El producto es `0x00000001fffffffe`. La palabra alta da estado 1.
**Estado Linux** 1
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

#### Observar la parte alta con signo

**Clave** `multiplicar-con-signo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Multiplicar −1 por 2.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r1, #0
    mov r2, #2
    smull r3, r0, r1, r2
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El producto es −2, patrón `0xfffffffffffffffe`. El byte bajo de la palabra alta da estado 255.
**Estado Linux** 255
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### División entera

**Clave** `division`
**Definición** ARM1176 y Cortex-M0 carecen de división entera por hardware. Una rutina de software necesita un contrato para el cociente, el resto y los errores.
**Búsqueda** división entera arm, dividir, sdiv udiv, cociente, resto, arm1176, cortex-m0
**Para recordar** Para enteros pequeños sin signo, resta hasta que el resto sea menor que el divisor.
**Nota** Este ejercicio comprueba el divisor cero antes del bucle y devuelve el estado 255 en ese caso.

#### Dividir 14 entre 3

**Clave** `dividir-por-restas`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Calcular cociente y resto con restas repetidas.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r2, #14
    mov r1, #3
    cmp r1, #0
    moveq r0, #255
    beq .Lsalir
    mov r0, #0
.Ldividir:
    cmp r2, r1
    blo .Lsalir
    sub r2, r2, r1
    add r0, r0, #1
    b .Ldividir
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El cociente 4 queda en `r0` y el resto 2 en `r2`. El estado es 4.
**Estado Linux** 4
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

### Aritmética de varias palabras

**Clave** `multiprecision`
**Definición** Una suma de 64 bits en A32 puede repartirse en una palabra baja y una alta. La segunda suma consume el acarreo de la primera.
**Búsqueda** multiprecisión arm, multiword, 64 bits, adds adc, carry
**Para recordar** Suma primero la palabra baja y conserva C hasta ADC.

#### Propagar el acarreo

**Clave** `propagar-acarreo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar uno a 0x00000002ffffffff.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #0
    mov r1, #2
    adds r0, r0, #1
    adc r1, r1, #0
    mov r0, r1
.Lsalir:
    mov r7, #1
    svc #0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La palabra baja se vuelve cero y ADC incrementa la alta a 3. El estado es 3.
**Estado Linux** 3
**Evidencia** El estado se observa al ejecutar el ELF en Linux ARM32 con la receta.

## Fuentes

- [Arm Instruction Set Reference Guide, ADD](https://documentation-service.arm.com/static/6245c734b059dc5ff9a8bdab#page=172)
- [GNU as 2.44, directivas de ARM](https://sourceware.org/binutils/docs-2.44/as/ARM-Directives.html)
- [QEMU, emulación en modo usuario](https://www.qemu.org/docs/master/user/main.html)
- [SDD de ASM ARM](asm-arm-sdd.md)
- [Arm, guía de Cortex-M0 DUI0497A](https://developer.arm.com/documentation/dui0497/a/)
- [Arm1176JZF-S Technical Reference Manual](https://developer.arm.com/documentation/ddi0301/latest/)
