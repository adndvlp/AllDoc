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

## Lógica y bits

**Clave** `bits`

### Definición

**Clave** `definicion`
**Definición** Las operaciones lógicas actúan sobre los bits de una palabra. Las máscaras permiten seleccionar o modificar campos concretos.
**Búsqueda** lógica y bits arm, máscara, campos binarios, bitwise
**Para recordar** Para extraer un campo, conserva sus bits y desplázalos hasta la posición cero.

#### Extraer cuatro bits

**Clave** `extraer-nibble`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Aislar el nibble bajo de 0xa5.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #0xa5
    and r0, r1, #0x0f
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
**Resultado esperado** Se conserva `0x5` y el estado es 5.
**Estado Linux** 5
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### AND

**Clave** `and`
**Definición** AND conserva los bits que valen uno en ambos operandos. En Cortex-M0, ANDS usa registros bajos y reutiliza el primer origen como destino.
**Búsqueda** and ands arm, conjunción, máscara, conservar bits
**Para recordar** Una máscara con cero borra el bit correspondiente.

#### Conservar el campo bajo

**Clave** `enmascarar-a32`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Aplicar 0x0f sobre 0xac.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #0xac
    and r0, r1, #0x0f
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
**Resultado esperado** El resultado es `0x0c` y el estado es 12.
**Estado Linux** 12
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Aplicar ANDS en Thumb

**Clave** `ands-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Repetir la máscara con registros bajos.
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
    movs r0, #0xac
    movs r1, #0x0f
    ands r0, r1
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** `r0` entrega `0x0c`. ANDS actualiza N y Z en esta forma.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### ORR

**Clave** `orr`
**Definición** ORR deja en uno los bits activos en cualquiera de los operandos. ORRS es la forma lógica correspondiente de Cortex-M0.
**Búsqueda** orr orrs arm, activar bits, or, disyunción
**Para recordar** Usa ORR para activar bits sin borrar los que ya estaban activos.

#### Activar el bit 2

**Clave** `activar-bit`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Combinar 0x20 con una máscara para el bit 2.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #0x20
    orr r0, r1, #4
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
**Resultado esperado** Los bits 5 y 2 quedan activos. El estado es 36.
**Estado Linux** 36
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Combinar registros bajos

**Clave** `orrs-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Activar el mismo bit con ORRS.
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
    movs r0, #0x20
    movs r1, #4
    orrs r0, r1
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función entrega `0x24`.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### EOR

**Clave** `eor`
**Definición** EOR activa los bits que difieren entre los dos operandos. Con una máscara, alterna los bits seleccionados.
**Búsqueda** eor eors arm, xor, alternar bits, exclusión
**Para recordar** Aplica la misma máscara dos veces para recuperar el patrón original.

#### Alternar dos bits

**Clave** `alternar-bits`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cambiar los dos bits bajos de 0x0b.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0x0b
    eor r0, r0, #3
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
**Resultado esperado** El patrón cambia a `0x08` y el estado es 8.
**Estado Linux** 8
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Alternar bits en Cortex-M0

**Clave** `eors-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Aplicar EORS con dos registros bajos.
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
    movs r0, #11
    movs r1, #3
    eors r0, r1
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** Se obtiene 8 en `r0`.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### BIC

**Clave** `bic`
**Definición** BIC equivale a hacer AND con el complemento del segundo operando. Los unos de la máscara indican qué bits borrar.
**Búsqueda** bic bics arm, bit clear, limpiar máscara, borrar bit
**Para recordar** En BIC, un uno en la máscara borra el bit seleccionado.

#### Borrar los bits 2 y 0

**Clave** `borrar-dos-bits`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Limpiar los bits seleccionados en 0x3f.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0x3f
    bic r0, r0, #5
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
**Resultado esperado** Se conserva `0x3a` y el estado es 58.
**Estado Linux** 58
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### TST

**Clave** `tst`
**Definición** TST actualiza banderas a partir de un AND y descarta el resultado. Z indica que la intersección de bits está vacía.
**Búsqueda** tst arm, probar un bit, and sin destino, zero flag
**Para recordar** Después de TST, NE indica que había algún bit seleccionado activo.

#### Comprobar un bit

**Clave** `detectar-bit`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Consultar el bit 2 del valor 20.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #20
    tst r1, #4
    moveq r0, #0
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
**Resultado esperado** La intersección contiene el bit 2 y el estado es 1.
**Estado Linux** 1
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Comprobar un bit en Thumb

**Clave** `tst-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Seleccionar la rama a partir del registro de máscara.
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
    movs r0, #20
    movs r1, #4
    tst r0, r1
    beq .Lapagar
    movs r0, #1
    b .Lfin
.Lapagar:
    movs r0, #0
.Lfin:
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** El bit seleccionado está activo y la función devuelve 1.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### TEQ

**Clave** `teq`
**Definición** TEQ actualiza banderas a partir de un EOR sin guardar el resultado. Z vale uno cuando los dos patrones son iguales.
**Búsqueda** teq arm, xor sin destino, igualdad bit a bit, zero flag
**Para recordar** Usa TST para intersección y TEQ para comparar patrones en A32.
**Nota** Cortex-M0 puede comparar igualdad con CMP y una rama condicional.

#### Comparar dos patrones

**Clave** `probar-patrones-iguales`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Probar la igualdad bit a bit de dos valores.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #6
    teq r1, #6
    moveq r0, #1
    movne r0, #0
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
**Resultado esperado** EOR daría cero. Z vale uno y el estado es 1.
**Estado Linux** 1
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### LSL

**Clave** `lsl`
**Definición** LSL desplaza los bits a la izquierda y rellena con ceros. El ancho del destino limita los bits que se conservan.
**Búsqueda** lsl lsls arm, desplazamiento izquierda, logical shift left
**Para recordar** Desplazar n posiciones equivale a multiplicar por 2ⁿ dentro del ancho del registro.

#### Multiplicar por cuatro con LSL

**Clave** `desplazar-izquierda`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Desplazar 3 dos posiciones.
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
    mov r0, r1, lsl #2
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
**Resultado esperado** El resultado es 12 y se observa como estado 12.
**Estado Linux** 12
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Desplazar en Thumb

**Clave** `lsls-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar LSLS inmediato para el mismo cálculo.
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
    lsls r0, r0, #2
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función devuelve 12 y LSLS actualiza las banderas de la forma.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### LSR

**Clave** `lsr`
**Definición** LSR desplaza a la derecha e inserta ceros por la izquierda. Es apropiado para extraer campos y para dividir enteros sin signo por potencias de dos.
**Búsqueda** lsr lsrs arm, desplazamiento derecha, logical shift right
**Para recordar** LSR y ASR se distinguen por los bits que entran por la izquierda.

#### Extraer el nibble alto

**Clave** `extraer-nibble-alto`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Reducir 0xffffffff a sus cuatro bits altos.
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
**Resultado esperado** El resultado de 32 bits es `0x0000000f` y el estado es 15.
**Estado Linux** 15
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Dividir un patrón sin signo

**Clave** `lsrs-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Desplazar 0x80 cuatro posiciones.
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
    movs r0, #0x80
    lsrs r0, r0, #4
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** El resultado es 8. El relleno entra con ceros.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### ASR

**Clave** `asr`
**Definición** ASR desplaza a la derecha y replica el bit de signo. En complemento a dos, un resultado negativo conserva su signo.
**Búsqueda** asr asrs arm, desplazamiento aritmético, signo, arithmetic shift right
**Para recordar** ASR redondea hacia menos infinito al dividir por una potencia de dos.

#### Desplazar un negativo

**Clave** `dividir-menos-doce`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Desplazar el patrón de −12 dos posiciones.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r0, #11
    mov r0, r0, asr #2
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
**Resultado esperado** El valor se convierte en −3, `0xfffffffd`. La terminal recibe 253.
**Estado Linux** 253
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Propagar signo en Cortex-M0

**Clave** `asrs-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Construir −12 y aplicar ASRS.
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
    rsbs r0, r0, #0
    asrs r0, r0, #2
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función devuelve el patrón de −3.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### ROR y RRX

**Clave** `ror-rrx`
**Definición** ROR rota los bits de una palabra. RRX desplaza una posición a la derecha e introduce C en el bit 31.
**Búsqueda** ror rors rrx arm, rotación, acarreo, rotate right
**Para recordar** RRX permite incluir el acarreo en un recorrido de bits.
**Nota** Cortex-M0 ofrece RORS por registro. La variante RRX de esta ficha usa A32.

#### Mover el byte bajo al extremo alto

**Clave** `rotar-ocho`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Rotar 0x81 ocho posiciones y aislar el byte alto.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #0x81
    mov r0, r1, ror #8
    mov r0, r0, lsr #24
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
**Resultado esperado** La rotación forma `0x81000000`. El estado es `0x81`, 129.
**Estado Linux** 129
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Introducir C con RRX

**Clave** `introducir-acarreo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Poner C a uno y usarlo como bit más alto.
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
    cmp r1, r1
    mov r0, r1, rrx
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
**Resultado esperado** RRX forma `0x80000001` y el nibble alto se observa como estado 8.
**Estado Linux** 8
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Rotar por un registro bajo

**Clave** `rors-por-registro`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar RORS con una cuenta tomada de r1.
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
    movs r0, #0x80
    movs r1, #4
    rors r0, r1
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** El patrón se rota a 8.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### Máscaras

**Clave** `mascaras`
**Definición** Una máscara asigna un bit a cada posición que quieres seleccionar. Se combina con AND, ORR, EOR o BIC según el efecto deseado.
**Búsqueda** máscaras arm, campo de bits, bit mask, activar desactivar
**Para recordar** Nombra las máscaras para distinguir la intención de la operación.

#### Cambiar dos indicadores

**Clave** `editar-dos-indicadores`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Activar el bit 0 y borrar el bit 2.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    .equ ACTIVO, 1 << 0
    .equ AVISO, 1 << 2
    mov r0, #0x14
    orr r0, r0, #ACTIVO
    bic r0, r0, #AVISO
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
**Resultado esperado** El bit 4 sigue activo, el bit 0 se activa y el bit 2 se borra. El estado es 17.
**Estado Linux** 17
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Extensión SXTB/SXTH y UXTB/UXTH

**Clave** `extension`
**Definición** SXTB y SXTH amplían un dato bajo propagando su signo. UXTB y UXTH lo amplían con ceros.
**Búsqueda** sxtb sxth uxtb uxth, extensión de signo, zero extend, sign extend
**Para recordar** Al ampliar 0xff desde un byte, el resultado puede ser −1 o 255.

#### Comparar la extensión con y sin signo

**Clave** `extender-un-byte`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Probar las dos interpretaciones del mismo byte.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #0xff
    sxtb r2, r1
    uxtb r3, r1
    mov r0, #1
    cmn r2, #1
    bne .Lsalir
    cmp r3, #255
    moveq r0, #0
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
**Resultado esperado** SXTB produce `0xffffffff` y UXTB produce `0x000000ff`. El estado 0 confirma ambas comparaciones.
**Estado Linux** 0
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Extender media palabra en Thumb

**Clave** `extender-halfword`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar la vista con signo de 0xff80.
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
    ldr r1, =0xff80
    sxth r0, r1
    bx lr
.size ejemplo, . - ejemplo
    .ltorg
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función produce `0xffffff80`, que representa −128.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### REV y orden de bytes

**Clave** `rev`
**Definición** REV invierte la posición de los cuatro bytes de una palabra en el registro. La dirección de un dato ya almacenado permanece igual.
**Búsqueda** rev arm, invertir bytes, orden de bytes, byte swap, endianness
**Para recordar** REV sobre 0x12345678 produce 0x78563412.

#### Invertir cuatro bytes

**Clave** `invertir-cuatro-bytes`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Comprobar el resultado completo de REV.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r1, =0x12345678
    rev r1, r1
    ldr r2, =0x78563412
    cmp r1, r2
    moveq r0, #0
    movne r0, #1
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** REV forma `0x78563412`. El estado 0 confirma la igualdad.
**Estado Linux** 0
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Invertir bytes en Cortex-M0

**Clave** `rev-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Ensamblar la variante Thumb de REV.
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
    ldr r0, =0x12345678
    rev r0, r0
    bx lr
.size ejemplo, . - ejemplo
    .ltorg
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función devuelve `0x78563412`.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

## Memoria y direccionamiento

**Clave** `direccionamiento`

### Definición

**Clave** `definicion`
**Definición** Una carga o almacén opera sobre una dirección efectiva. La instrucción selecciona el ancho de la transferencia y las reglas del desplazamiento.
**Búsqueda** memoria y direccionamiento arm, dirección efectiva, load store, puntero
**Para recordar** Distingue la dirección del dato al leer un operando entre corchetes.

#### Leer desde una base

**Clave** `cargar-desde-base`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Convertir un símbolo próximo en dirección y cargar su palabra.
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
    ldr r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 7
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** `r1` contiene la dirección y la carga entrega 7 en `r0`.
**Estado Linux** 7
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Direcciones y punteros

**Clave** `punteros`
**Definición** Un puntero contiene la dirección de un dato. Las operaciones sobre el puntero cambian dónde se carga o guarda el dato siguiente.
**Búsqueda** punteros arm, direcciones, pointer, adr, offset bytes
**Para recordar** Para avanzar una palabra de 32 bits, suma cuatro bytes al puntero.

#### Avanzar una palabra

**Clave** `avanzar-puntero`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar la segunda palabra tras desplazar la dirección cuatro bytes.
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
    add r1, r1, #4
    ldr r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 6, 23
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La segunda palabra es 23. El proceso termina con estado 23.
**Estado Linux** 23
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Alineación

**Clave** `alineacion`
**Definición** Una palabra alineada empieza en una dirección múltiplo de cuatro. Las restricciones de acceso dependen de la instrucción, la arquitectura y el tipo de memoria.
**Búsqueda** alineación arm, align, dirección múltiplo de 4, .balign
**Para recordar** Usa un acceso de byte cuando quieras leer un campo que no tiene alineación de palabra.

#### Comprobar una dirección alineada

**Clave** `comprobar-alineacion`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer los bits bajos de la dirección de una palabra.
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
    and r0, r1, #3
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 7
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los dos bits bajos son cero. El estado 0 confirma la alineación.
**Estado Linux** 0
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### LDR

**Clave** `ldr`
**Definición** LDR carga una palabra desde una dirección efectiva en A32. La forma con corchetes lee memoria.
**Búsqueda** ldr arm, ldr r0 [r1], load word, carga desde memoria
**Para recordar** `ldr r0, [r1]` carga el contenido apuntado por `r1`.

#### Cargar una palabra de 32 bits

**Clave** `cargar-una-palabra`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer la palabra inicializada en la etiqueta.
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
    ldr r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 65
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El registro recibe la palabra 65 y el proceso termina con estado 65.
**Estado Linux** 65
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Cargar una palabra Thumb

**Clave** `ldr-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar base y destino bajos.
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
    adr r1, datos
    ldr r0, [r1]
    bx lr
.size ejemplo, . - ejemplo
    .balign 4
datos: .word 65
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función entrega 65.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### STR

**Clave** `str`
**Definición** STR guarda una palabra en la dirección indicada. Sobrescribe sus cuatro bytes y conserva el contenido del registro fuente.
**Búsqueda** str arm, store word, escritura de memoria, guardar palabra
**Para recordar** Usa una región escribible para almacenar una palabra.

#### Guardar y releer

**Clave** `guardar-y-releer`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Modificar una palabra declarada en .data.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r2, =dato
    mov r1, #89
    str r1, [r2]
    ldr r0, [r2]
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
.data
.balign 4
dato: .word 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La palabra modificada vale 89 y el estado es 89.
**Estado Linux** 89
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### LDRB y STRB

**Clave** `byte`
**Definición** LDRB lee un byte y lo amplía con ceros. STRB escribe los ocho bits bajos de la fuente en una única dirección.
**Búsqueda** ldrb strb arm, byte, unsigned load, store byte
**Para recordar** Un almacén de byte deja intactos los otros bytes de la palabra.

#### Cambiar solo un byte

**Clave** `cambiar-un-byte`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Escribir 0x12 en el segundo byte de 0xaabbccdd.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r2, =dato
    mov r1, #0x12
    strb r1, [r2, #1]
    ldr r3, [r2]
    ldr r1, =0xaabb12dd
    cmp r3, r1
    movne r0, #255
    bne .Lsalir
    ldrb r0, [r2, #1]
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
.data
.balign 4
dato: .word 0xaabbccdd
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** En little-endian la palabra queda en `0xaabb12dd`. El estado 18 corresponde al byte nuevo.
**Estado Linux** 18
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### LDRH y STRH

**Clave** `halfword`
**Definición** LDRH carga 16 bits y amplía con ceros. STRH escribe los 16 bits bajos de la fuente.
**Búsqueda** ldrh strh arm, halfword, media palabra, 16 bits
**Para recordar** Alinea la dirección a dos bytes al usar una media palabra.

#### Guardar una media palabra

**Clave** `guardar-media-palabra`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Escribir 0x2345 en los dos bytes altos de una palabra.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r2, =dato
    ldr r1, =0x2345
    strh r1, [r2, #2]
    ldrh r3, [r2, #2]
    cmp r3, r1
    movne r0, #255
    moveq r0, r3
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
.data
.balign 4
dato: .word 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La carga comprueba `0x2345`. El estado 69 es su byte bajo.
**Estado Linux** 69
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### LDRSB y LDRSH

**Clave** `carga-signo`
**Definición** LDRSB y LDRSH amplían con signo desde 8 y 16 bits. El valor conserva el signo en el registro de 32 bits.
**Búsqueda** ldrsb ldrsh arm, carga con signo, extensión de signo, 0x80 0xff 0x7f
**Para recordar** El mismo byte 0xff da 255 con LDRB y −1 con LDRSB.
**Nota** En Cortex-M0, las formas de carga con signo usan un desplazamiento en un registro bajo.

#### Comparar los tres bytes

**Clave** `comparar-los-tres-bytes`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Probar las seis lecturas de 0x80, 0xff y 0x7f con y sin signo.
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
    mov r0, #1
    ldrb r2, [r1]
    cmp r2, #128
    bne .Lsalir
    ldrsb r2, [r1]
    cmn r2, #128
    bne .Lsalir
    ldrb r2, [r1, #1]
    cmp r2, #255
    bne .Lsalir
    ldrsb r2, [r1, #1]
    cmn r2, #1
    bne .Lsalir
    ldrb r2, [r1, #2]
    cmp r2, #127
    bne .Lsalir
    ldrsb r2, [r1, #2]
    cmp r2, #127
    bne .Lsalir
    mov r0, #0
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .byte 0x80, 0xff, 0x7f, 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los valores sin signo son 128, 255 y 127. Con signo son −128, −1 y 127. El estado 0 confirma las seis comparaciones.
**Estado Linux** 0
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Comparar LDRH y LDRSH

**Clave** `comparar-media-palabra`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer el patrón 0xff80 con las dos extensiones.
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
    ldrh r2, [r1]
    ldrsh r3, [r1]
    ldr r1, =0xff80
    mov r0, #1
    cmp r2, r1
    bne .Lsalir
    cmn r3, #128
    moveq r0, #0
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
    .balign 4
datos: .hword 0xff80, 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** LDRH obtiene 65408 y LDRSH obtiene −128. El estado 0 acredita ambas comparaciones.
**Estado Linux** 0
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Cargar un byte con signo en Thumb

**Clave** `ldrsb-offset-registro`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Leer 0xff mediante un desplazamiento en r2.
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
    adr r1, datos
    movs r2, #1
    ldrsb r0, [r1, r2]
    bx lr
.size ejemplo, . - ejemplo
    .balign 4
datos: .byte 0x80, 0xff, 0x7f, 0
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función devuelve `0xffffffff`, es decir, −1.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### Offset inmediato y por registro

**Clave** `offset`
**Definición** La dirección efectiva puede sumar un inmediato o un registro a la base. El desplazamiento de estas formas se expresa en bytes.
**Búsqueda** offset arm, desplazamiento inmediato, registro desplazamiento, direccionamiento
**Para recordar** La forma `[base, desplazamiento]` de esta ficha deja intacta la base.

#### Usar dos clases de desplazamiento

**Clave** `comparar-offsets`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar la segunda y tercera palabras con formas distintas.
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
    ldr r0, [r1, #4]
    mov r2, #8
    ldr r3, [r1, r2]
    add r0, r0, r3
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 3, 7, 4
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El inmediato carga 7 y el registro carga 4. La suma produce estado 11.
**Estado Linux** 11
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Preindexado y postindexado

**Clave** `indexado`
**Definición** El preindexado con signo de admiración aplica el desplazamiento para acceder y actualiza la base. El postindexado accede con la base original y después la actualiza.
**Búsqueda** preindexado postindexado arm, writeback, base actualizada, ldr [rn]!
**Para recordar** Observa tanto la dirección usada por la carga como el valor final de la base.

#### Seguir la base en tres cargas

**Clave** `seguir-base`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Observar las direcciones antes y después de modificar la base.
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
    ldr r0, [r1, #4]!
    ldr r3, [r1], #4
    ldr r2, [r1]
    add r0, r0, r3
    add r0, r0, r2
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 3, 7, 9
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El preindexado carga 7 y mueve la base hasta él. El postindexado vuelve a cargar 7 y avanza hasta 9. La suma es 23.
**Estado Linux** 23
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Offset escalado

**Clave** `escalado`
**Definición** En A32, algunas transferencias permiten desplazar el registro de offset dentro de la dirección. Un índice de palabras se escala por cuatro.
**Búsqueda** offset escalado arm, lsl #2, índice vector, ldr registro desplazado
**Para recordar** En Cortex-M0, calcula el desplazamiento escalado antes de cargar.

#### Indexar una palabra en A32

**Clave** `indexar-con-lsl`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar el elemento de índice dos con LSL dentro de la dirección.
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
    mov r2, #2
    ldr r0, [r1, r2, lsl #2]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 5, 11, 19
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El offset efectivo es ocho bytes. El índice 2 contiene 19.
**Estado Linux** 19
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Indexar una palabra en Thumb

**Clave** `escalar-antes-de-cargar`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Calcular el desplazamiento por separado.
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
    adr r1, datos
    movs r2, #2
    lsls r2, r2, #2
    ldr r0, [r1, r2]
    bx lr
.size ejemplo, . - ejemplo
    .balign 4
datos: .word 5, 11, 19
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** LSLS forma un offset de ocho bytes y LDR carga 19.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### ADR y LDR =expresión

**Clave** `direcciones-literales`
**Definición** ADR calcula la dirección de una etiqueta próxima. La pseudoinstrucción LDR con signo igual materializa un valor o dirección. LDR con corchetes lee el contenido de memoria.
**Búsqueda** ldr =, ldr =expresión, adr, pseudoinstrucción, dirección, literal pool
**Para recordar** Para seguir una dirección usa otra carga con corchetes.

#### Distinguir dirección y contenido

**Clave** `distinguir-direccion-y-valor`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Materializar una misma dirección de dos formas y cargar el dato.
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
    ldr r2, =datos
    cmp r1, r2
    movne r0, #255
    bne .Lsalir
    ldr r0, [r2]
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
    .balign 4
datos: .word 9
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** ADR y LDR con igual producen la dirección de `datos`. LDR con corchetes carga 9.
**Estado Linux** 9
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Pools de literales y .ltorg

**Clave** `literal-pool`
**Definición** GNU as puede guardar constantes cerca del código y acceder a ellas con una carga relativa a PC. La directiva .ltorg emite el pool de la sección actual.
**Búsqueda** pool de literales arm, .ltorg, pc relativo, ldr =, constant pool
**Para recordar** Coloca los pools dentro del alcance de las cargas y fuera de la ruta ejecutada.

#### Saltar el pool de constantes

**Clave** `saltar-el-pool`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Materializar una constante y saltar por encima de los datos del pool.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r1, =0x12345678
    b .Ldespues
    .ltorg
.Ldespues:
    and r0, r1, #255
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
**Resultado esperado** La constante completa llega a `r1` y la rama evita ejecutar sus bytes. El estado es 120.
**Estado Linux** 120
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### LDM y STM

**Clave** `ldm-stm`
**Definición** LDM y STM transfieren varias palabras. En el modo IA, las direcciones avanzan y los registros se transfieren en orden numérico.
**Búsqueda** ldm stm arm, ldmia stmia, carga múltiple, almacén múltiple, writeback
**Para recordar** Mantén el registro base fuera de la lista cuando uses writeback.

#### Copiar dos palabras

**Clave** `copiar-dos-palabras`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Transferir dos registros entre dos regiones.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r4, datos
    ldr r5, =destino
    ldmia r4!, {r0, r3}
    stmia r5!, {r0, r3}
    ldr r0, [r5, #-4]
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
    .balign 4
datos: .word 7, 13
.data
.balign 4
destino: .word 0, 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Ambas bases avanzan ocho bytes. La lectura recupera el segundo valor copiado, 13.
**Estado Linux** 13
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Cargar dos palabras en Thumb

**Clave** `cargar-dos-palabras-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar LDMIA con base y lista de registros bajos.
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
    adr r1, datos
    ldmia r1!, {r0, r2}
    adds r0, r0, r2
    bx lr
.size ejemplo, . - ejemplo
    .balign 4
datos: .word 7, 13
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** LDMIA transfiere 7 y 13 y avanza r1. La función suma 20.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

## Datos y estructuras

**Clave** `datos`

### Definición

**Clave** `definicion`
**Definición** Las directivas reservan y organizan bytes. Las instrucciones de carga y almacén determinan cómo se accede a ellos durante la ejecución.
**Búsqueda** datos arm, directivas de datos, estructura de memoria, almacenamiento
**Para recordar** Una etiqueta nombra una dirección. La interpretación depende del ancho de acceso.

#### Interpretar bytes como media palabra

**Clave** `interpretar-dos-bytes`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar juntos dos bytes contiguos.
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
    ldrh r2, [r1]
    and r0, r2, #255
.Lsalir:
    mov r7, #1
    svc #0
    .balign 2
datos: .byte 12, 34
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los bytes 12 y 34 forman `0x220c` en una media palabra little-endian. El estado es 12.
**Estado Linux** 12
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### .byte, .hword y .word

**Clave** `datos-numericos`
**Definición** .byte, .hword y .word emiten valores de 8, 16 y 32 bits. La plataforma fija el orden en que aparecen sus bytes en la memoria.
**Búsqueda** .byte .hword .word arm, datos numéricos, little-endian, 0x12345678
**Para recordar** Comprueba el orden en direcciones crecientes con cargas de byte.

#### Verificar cuatro bytes en memoria

**Clave** `verificar-orden-de-bytes`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer cada byte de 0x12345678 y comparar su posición.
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
    mov r0, #1
    ldrb r2, [r1]
    cmp r2, #0x78
    bne .Lsalir
    ldrb r2, [r1, #1]
    cmp r2, #0x56
    bne .Lsalir
    ldrb r2, [r1, #2]
    cmp r2, #0x34
    bne .Lsalir
    ldrb r2, [r1, #3]
    cmp r2, #0x12
    bne .Lsalir
    mov r0, #0
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 0x12345678
medio: .hword 0x5678
uno: .byte 0x78
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los bytes son `78 56 34 12`. El estado 0 confirma las cuatro posiciones.
**Estado Linux** 0
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### .ascii y .asciz

**Clave** `cadenas`
**Definición** .ascii emite los bytes del texto. .asciz añade un byte cero para las interfaces que detectan el final con un terminador.
**Búsqueda** .ascii .asciz arm, cadena de bytes, nul, terminador, longitud
**Para recordar** La cadena ARM seguida de salto ocupa cuatro bytes o cinco con el terminador.

#### Medir dos cadenas

**Clave** `medir-cadenas`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Comparar tamaños con y sin el terminador.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #(fin-ascii)
    mov r1, #(fin-asciz)
    sub r0, r0, r1
.Lsalir:
    mov r7, #1
    svc #0
ascii: .ascii "ARM\n"
asciz: .asciz "ARM\n"
fin:
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El tamaño conjunto es 9 y la cadena terminada ocupa 5. El estado es 4, los bytes de la primera.
**Estado Linux** 4
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### .space y .zero

**Clave** `reserva`
**Definición** .space reserva una cantidad de bytes y admite un valor de relleno. .zero especifica bytes cero. En .bss, el cargador proporciona el almacenamiento inicializado.
**Búsqueda** .space .zero arm, reserva bytes, bss arm, relleno
**Para recordar** Usa símbolos y alineación para identificar cada campo reservado.

#### Leer dos reservas

**Clave** `leer-espacio-reservado`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar el contenido inicial de dos palabras en .bss.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r1, =reserva
    ldr r0, [r1]
    ldr r2, [r1, #4]
    add r0, r0, r2
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
.bss
.balign 4
reserva: .space 4
cero: .zero 4
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El cargador inicia las dos palabras a cero. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### .balign y .p2align

**Clave** `alinear-datos`
**Definición** .balign solicita un múltiplo en bytes. .p2align solicita un múltiplo de una potencia de dos. Ambas introducen relleno si hace falta.
**Búsqueda** .balign .p2align arm, alineación de datos, relleno, padding
**Para recordar** Para alinear a ocho bytes, usa .balign 8 o .p2align 3.

#### Medir el relleno entre etiquetas

**Clave** `medir-relleno`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Dejar dos bytes en tres direcciones alineadas.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r1, inicio
    adr r2, destino
    sub r0, r2, r1
.Lsalir:
    mov r7, #1
    svc #0
    .balign 8
inicio: .byte 1
    .balign 4
intermedio: .byte 2
    .p2align 3
destino: .word 0
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Las tres etiquetas quedan en los offsets 0, 4 y 8. La distancia observada es 8.
**Estado Linux** 8
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Variables y constantes en memoria

**Clave** `variables`
**Definición** Una variable escribible puede vivir en .data. Los datos de solo lectura pueden vivir en .rodata y usarse como operandos después de cargarlos.
**Búsqueda** variables constantes memoria arm, .data .rodata, almacenamiento escribible
**Para recordar** Mantén las escrituras en .data y carga el valor constante desde su dirección.

#### Actualizar con una constante

**Clave** `actualizar-variable`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar el valor de .rodata a una variable de .data.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r1, =saldo
    ldr r0, [r1]
    ldr r2, =incremento
    ldr r3, [r2]
    add r0, r0, r3
    str r0, [r1]
    ldr r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0
    .ltorg
.data
.balign 4
saldo: .word 5
.section .rodata
.balign 4
incremento: .word 7
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El dato escribible pasa de 5 a 12. El estado es 12.
**Estado Linux** 12
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Vectores

**Clave** `vectores`
**Definición** Un vector de palabras usa posiciones contiguas. El índice comienza en cero y se convierte en un desplazamiento multiplicándolo por el ancho del elemento.
**Búsqueda** vector arm, array, índice base cero, palabras contiguas, ldr lsl #2
**Para recordar** Representa la longitud por separado y valida el índice antes de cargar.

#### Leer el quinto elemento

**Clave** `leer-indice-cuatro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Acceder por índice al vector de seis enteros.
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
    mov r2, #4
    ldr r0, [r1, r2, lsl #2]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word -3, 7, 0, -1, 7, 2
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El quinto elemento tiene índice 4 y valor 7.
**Estado Linux** 7
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Matrices por filas

**Clave** `matrices`
**Definición** En row-major, cada fila es contigua. Con N columnas, el elemento de fila i y columna j ocupa el índice lineal i×N+j.
**Búsqueda** matrices por filas arm, row-major, fila columna, offset 20
**Para recordar** En una matriz de dos filas y tres palabras por fila, el elemento [1][2] está a 20 bytes de la base.

#### Sumar la segunda fila

**Clave** `sumar-segunda-fila`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Avanzar a la segunda fila y cargar sus tres palabras.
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
    add r1, r1, #12
    ldmia r1, {r0, r2, r3}
    add r0, r0, r2
    add r0, r0, r3
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 1, 2, 3, 4, 5, 6
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La segunda fila comienza a 12 bytes. Se suman 4, 5 y 6 para obtener 15.
**Estado Linux** 15
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Leer el elemento [1][2]

**Clave** `leer-fila-uno-columna-dos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar la palabra del offset de fila y columna.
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
    ldr r0, [r1, #20]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 1, 2, 3, 4, 5, 6
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El desplazamiento (1×3+2)×4 localiza el valor 6.
**Estado Linux** 6
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Registros de datos y padding

**Clave** `estructuras`
**Definición** Los campos de un registro pueden ocupar anchos distintos. El relleno sitúa cada campo en la alineación que usa el formato.
**Búsqueda** estructuras arm, padding, registro de datos, offset campo
**Para recordar** Documenta el ancho y el offset de cada campo antes de intercambiar la estructura.

#### Leer un campo tras el relleno

**Clave** `leer-campo-alineado`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Verificar que el campo de 32 bits comienza en el offset cuatro.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    adr r1, ficha
    adr r2, valor
    sub r2, r2, r1
    cmp r2, #4
    movne r0, #255
    bne .Lsalir
    ldr r0, [r1, #4]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
ficha: .byte 1
    .balign 4
valor: .word 42
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El byte inicial va seguido de tres bytes de relleno y una palabra con el valor 42.
**Estado Linux** 42
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Límites de acceso

**Clave** `limites`
**Definición** El acceso a un vector requiere un índice entre cero y longitud menos uno. La comparación sin signo también rechaza un índice negativo interpretado como palabra.
**Búsqueda** límites de acceso arm, índice fuera de rango, bounds check, bhs, vector
**Para recordar** Comprueba el límite antes de formar la carga.

#### Rechazar un índice fuera de rango

**Clave** `rechazar-indice-igual-al-tamano`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Intentar leer el índice tres de un vector de tres elementos.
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
    mov r2, #3
    mov r0, #255
    cmp r2, #3
    bhs .Lsalir
    ldr r0, [r1, r2, lsl #2]
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word 7, 5, 9
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El índice igual a la longitud se rechaza antes de la carga. Cambiarlo a 1 devuelve 5.
**Estado Linux** 255
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

## Control de flujo

**Clave** `control-flujo`

### Definición

**Clave** `definicion`
**Definición** Los saltos cambian la siguiente instrucción. Las ramas condicionales consultan banderas generadas por una comparación o una operación anterior.
**Búsqueda** control de flujo arm, saltos, branches, condiciones, nzcv
**Para recordar** Lee primero qué instrucción escribió las banderas.

#### Saltar si la comparación es igual

**Clave** `saltar-si-igual`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Evitar la ruta de error cuando el valor es 7.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #7
    mov r0, #12
    cmp r1, #7
    beq .Lsalir
    mov r0, #255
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
**Resultado esperado** La igualdad hace que BEQ salte a la salida y conserva el estado 12.
**Estado Linux** 12
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### B y BX

**Clave** `b-bx`
**Definición** B salta a una etiqueta. BX salta a una dirección de registro y usa su bit bajo para seleccionar el estado de instrucción cuando el perfil lo permite.
**Búsqueda** b bx arm, salto directo, salto por registro, bx lr, interworking
**Para recordar** Respeta el estado y alineación del destino.

#### Saltar por registro dentro de A32

**Clave** `saltar-por-registro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Calcular una dirección alineada y pasarla a BX.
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
    adr r1, .Ldestino
    bx r1
    mov r0, #255
.Ldestino:
    add r0, r0, #4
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
**Resultado esperado** BX sigue la dirección en r1 con estado A32. El resultado es 7.
**Estado Linux** 7
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Saltar y retornar en Thumb

**Clave** `saltar-y-retornar-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Saltar a una etiqueta y retornar mediante LR.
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
    b .Ldestino
    movs r0, #255
.Ldestino:
    adds r0, #4
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** B lleva a la suma y BX LR devuelve el control. La función entrega 7.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### Condiciones EQ/NE

**Clave** `eq-ne`
**Definición** EQ se cumple cuando Z vale uno. NE se cumple cuando Z vale cero. Después de CMP, ambas indican igualdad o diferencia de los operandos.
**Búsqueda** eq ne arm, beq bne, igualdad, z flag
**Para recordar** La igualdad de patrones usa Z tanto con signo como sin signo.

#### Elegir según la igualdad

**Clave** `elegir-segun-igualdad`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Probar dos operandos iguales y usar el resultado de CMP.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #4
    cmp r1, #4
    moveq r0, #1
    movne r0, #0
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
**Resultado esperado** Z=1 y la forma EQ selecciona el estado 1.
**Estado Linux** 1
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Comparación con signo LT/LE/GT/GE

**Clave** `condiciones-signo`
**Definición** LT y GE comparan N con V. LE y GT incorporan Z para distinguir los casos que incluyen la igualdad.
**Búsqueda** lt le gt ge arm, comparación con signo, signed, n v z
**Para recordar** Usa LT, LE, GT y GE cuando el dato representa un entero con signo.

#### Comparar −1 y 1 con signo

**Clave** `comparar-negativo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Registrar cuáles condiciones se cumplen tras CMP.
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
    mov r0, #0
    cmp r1, #1
    addlt r0, r0, #1
    addle r0, r0, #2
    addgt r0, r0, #4
    addge r0, r0, #8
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
**Resultado esperado** LT y LE se cumplen. Aportan 1 y 2 respectivamente. El estado es 3.
**Estado Linux** 3
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Comparación sin signo LO/LS/HI/HS

**Clave** `condiciones-sin-signo`
**Definición** LO y HS consultan C. LS y HI combinan C y Z para distinguir los casos con igualdad.
**Búsqueda** lo ls hi hs arm, bcc bcs, unsigned, comparación sin signo
**Para recordar** El patrón 0xffffffff es mayor que 1 cuando se interpreta sin signo.

#### Comparar 0xffffffff y 1 sin signo

**Clave** `comparar-maximo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Registrar cuáles condiciones se cumplen para los mismos bits.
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
    mov r0, #0
    cmp r1, #1
    addlo r0, r0, #1
    addls r0, r0, #2
    addhi r0, r0, #4
    addhs r0, r0, #8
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
**Resultado esperado** HI y HS se cumplen y aportan 4 y 8. El estado es 12.
**Estado Linux** 12
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### MI/PL, VS/VC

**Clave** `otras-condiciones`
**Definición** MI y PL consultan N. VS y VC consultan V. Informan sobre el signo del resultado truncado y el desbordamiento con signo respectivamente.
**Búsqueda** mi pl vs vc arm, negativo, overflow, condiciones, nzcv
**Para recordar** Un resultado truncado puede ser negativo y tener desbordamiento al mismo tiempo.

#### Observar N y V juntos

**Clave** `comprobar-n-y-v`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar uno al máximo entero con signo de 32 bits.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mvn r1, #0x80000000
    adds r1, r1, #1
    mov r0, #0
    addmi r0, r0, #1
    addpl r0, r0, #2
    addvc r0, r0, #4
    addvs r0, r0, #8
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
**Resultado esperado** El resultado tiene N=1 y V=1. Se cumplen MI y VS y el estado es 9.
**Estado Linux** 9
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Ejecución condicional A32

**Clave** `predicacion`
**Definición** Muchas instrucciones A32 aceptan un sufijo de condición y actúan solo si las banderas lo permiten. En Cortex-M0 puedes usar ramas condicionales para expresar el mismo control.
**Búsqueda** predicación arm, movne moveq, ejecución condicional a32, thumb
**Para recordar** Conserva las banderas entre la comparación y las instrucciones predicadas.

#### Seleccionar un valor con predicación

**Clave** `seleccion-predicada`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Asignar valores distintos según Z.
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
    cmp r1, #7
    moveq r0, #1
    movne r0, #2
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
**Resultado esperado** Se cumple NE y la instrucción selecciona 2.
**Estado Linux** 2
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### If y else

**Clave** `if-else`
**Definición** Un salto condicional elige uno de los bloques. El bloque que termina antes de la alternativa salta sobre ella.
**Búsqueda** if else arm, alternativa condicional, blt bgt, rama thumb
**Para recordar** Haz que ambos caminos lleguen al mismo punto con el resultado preparado.

#### Elegir una de dos ramas

**Clave** `comparar-umbral`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Indicar si 7 supera el umbral 5.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r1, #7
    cmp r1, #5
    ble .Lelse
    mov r0, #1
    b .Lsalir
.Lelse:
    mov r0, #0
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
**Resultado esperado** Se ejecuta el primer bloque y el estado es 1.
**Estado Linux** 1
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Elegir una rama en Thumb

**Clave** `elegir-rama-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Seleccionar el bloque mediante BLE.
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
    cmp r0, #5
    ble .Lelse
    movs r0, #1
    b .Lfin
.Lelse:
    movs r0, #0
.Lfin:
    bx lr
.size ejemplo, . - ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o ejemplo.o ejemplo.s &&
  arm-none-eabi-objdump -dr ejemplo.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La función devuelve 1.
**Evidencia** El desensamblado muestra las instrucciones codificadas para Cortex-M0.

### While

**Clave** `while`
**Definición** Un while comprueba la condición antes de cada vuelta. Si falla al entrar, el cuerpo se omite.
**Búsqueda** while arm, bucle precondición, condición inicial, loop
**Para recordar** Prueba el límite cero antes de entrar al cuerpo.

#### Sumar mientras quedan valores

**Clave** `sumar-mientras-quedan`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar desde 4 hasta 1 con una condición al entrar.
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
    mov r1, #4
.Lprueba:
    cmp r1, #0
    beq .Lsalir
    add r0, r0, r1
    sub r1, r1, #1
    b .Lprueba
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
**Resultado esperado** Se suman 4, 3, 2 y 1. El estado es 10. Con contador inicial cero, el estado es 0.
**Estado Linux** 10
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Do-while

**Clave** `do-while`
**Definición** Un do-while comprueba la condición después de completar el cuerpo. Por eso el cuerpo se ejecuta al menos una vez.
**Búsqueda** do-while arm, bucle postcondición, repetir, una vuelta
**Para recordar** Coloca la comparación después de actualizar el estado de la vuelta.

#### Ejecutar al menos una vuelta

**Clave** `ejecutar-una-vuelta`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Incrementar el contador aun con el límite inicial cero.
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
    mov r1, #0
.Lvuelta:
    add r0, r0, #1
    cmp r0, r1
    blo .Lvuelta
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
**Resultado esperado** La primera vuelta incrementa el contador a 1. La condición ya es falsa y el estado es 1.
**Estado Linux** 1
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### For

**Clave** `for`
**Definición** Un for separa inicialización, condición e incremento. Cada vuelta del cuerpo corresponde a un valor del índice.
**Búsqueda** for arm, ciclo contado, índice, condición, incremento
**Para recordar** Para recorrer n valores desde cero, detente cuando el índice sea igual a n.

#### Sumar cinco índices

**Clave** `sumar-cinco-indices`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Recorrer 0, 1, 2, 3 y 4.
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
    mov r1, #0
.Lprueba:
    cmp r1, #5
    bhs .Lsalir
    add r0, r0, r1
    add r1, r1, #1
    b .Lprueba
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
**Resultado esperado** Se ejecutan cinco vueltas. La suma de los índices es 10.
**Estado Linux** 10
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

### Suma y mínimo de vector

**Clave** `recorrido`
**Definición** Un único recorrido puede mantener una suma, un mínimo y un conteo. El vector vacío requiere representar explícitamente que no hay mínimo.
**Búsqueda** suma y mínimo de vector arm, contar positivos, vector vacío, recorrido, −3 7 0 −1 7 2
**Para recordar** Comprueba la longitud antes de leer el primer elemento.
**Nota** El ejercicio suma palabras de 32 bits. Para estos datos el resultado con signo es representable. El indicador en r6 determina si r4 contiene un mínimo.

#### Analizar seis enteros

**Clave** `analizar-vector`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Observar la suma, el mínimo, los positivos y el indicador de mínimo.
**Requisitos** GNU as y GNU ld para ARM EABI y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.section .rodata
.balign 4
vector:
    .word -3, 7, 0, -1, 7, 2
fin_vector:
.equ cantidad, (fin_vector - vector) / 4

.text
.global _start
.global observar
_start:
    ldr r1, =vector
    mov r2, #cantidad
    mov r3, #0   @ Suma
    mov r4, #0   @ Mínimo si r6 es 1
    mov r5, #0   @ Conteo de positivos
    mov r6, #0   @ Indicador de mínimo
    cmp r2, #0
    beq observar
    ldr r0, [r1]
    mov r4, r0
    mov r6, #1
.Lsiguiente:
    ldr r0, [r1], #4
    add r3, r3, r0
    cmp r0, r4
    movlt r4, r0
    cmp r0, #0
    addgt r5, r5, #1
    subs r2, r2, #1
    bne .Lsiguiente
observar:
    mov r0, r3
    mov r7, #1
    svc #0
    .ltorg
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
# Para inspeccionar los cuatro registros, inicia otra sesión:
# qemu-arm -cpu arm1176 -g 1234 ./main
# En otra terminal:
# gdb-multiarch -q ./main -ex 'target remote :1234' -ex 'break observar' -ex continue -ex 'info registers r3 r4 r5 r6'
```

**Tipo de resultado** `estado`
**Resultado esperado** En observar, `r3`=12, `r4`=−3, `r5`=3 y `r6`=1. Con vector vacío, suma y conteo son 0 y el indicador vale 0. Con un único 42 son 42, 42, 1 y 1. El estado Linux es el byte bajo de la suma.
**Estado Linux** 12
**Evidencia** Para el caso vacío, retira la línea .word y conserva las etiquetas. Para el caso unitario, reemplázala por .word 42. La longitud se recalcula al ensamblar.

### Búsqueda lineal

**Clave** `busqueda-lineal`
**Definición** La búsqueda lineal compara elementos en orden hasta encontrar el objetivo o alcanzar la longitud. El punto de partida determina qué coincidencia se devuelve.
**Búsqueda** búsqueda lineal arm, buscar vector, duplicados, índice 1 e índice 4, find
**Para recordar** Comprueba el límite de índice antes de cargar, incluso al reanudar una búsqueda.

#### Encontrar la primera coincidencia

**Clave** `buscar-desde-cero`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Buscar 7 en el vector empezando en el índice 0.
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
    mov r2, #0
    mov r0, #255
.Lbuscar:
    cmp r2, #6
    bhs .Lsalir
    ldr r3, [r1, r2, lsl #2]
    cmp r3, #7
    moveq r0, r2
    beq .Lsalir
    add r2, r2, #1
    b .Lbuscar
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word -3, 7, 0, -1, 7, 2
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La primera coincidencia desde ese punto está en el índice 1 y se observa como estado 1. Si no aparece, el estado es 255.
**Estado Linux** 1
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

#### Encontrar la siguiente coincidencia

**Clave** `buscar-desde-dos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Buscar 7 en el vector empezando en el índice 2.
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
    mov r2, #2
    mov r0, #255
.Lbuscar:
    cmp r2, #6
    bhs .Lsalir
    ldr r3, [r1, r2, lsl #2]
    cmp r3, #7
    moveq r0, r2
    beq .Lsalir
    add r2, r2, #1
    b .Lbuscar
.Lsalir:
    mov r7, #1
    svc #0
    .balign 4
datos: .word -3, 7, 0, -1, 7, 2
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La primera coincidencia desde ese punto está en el índice 4 y se observa como estado 4. Si no aparece, el estado es 255.
**Estado Linux** 4
**Evidencia** La receta permite observar el estado de salida del ELF en Linux ARM32.

## Subrutinas

**Clave** `subrutinas`

### Definición

**Clave** `definicion`
**Definición** Una subrutina reúne un cálculo que puede llamarse desde varios lugares y regresar al llamador.
**Búsqueda** subrutinas arm, función, call arm, lr
**Para recordar** Declara las entradas, el retorno y los registros que debes restituir.

#### Sumar desde una subrutina

**Clave** `llamar-suma`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Pasar 7 y 5 a una función A32.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar
.Lsalir:
    mov r7, #1
    svc #0

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La función retorna a la instrucción siguiente al BL y el estado Linux es 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### BL y BLX

**Clave** `bl-blx`
**Definición** BL llama y registra el retorno en LR. BLX permite intercambiar de estado con el destino según la forma codificada.
**Búsqueda** bl blx arm, branch link, interworking, thumb_func
**Para recordar** En un BLX por registro el bit 0 del destino selecciona el estado.
**Nota** Cortex-M0 dispone de BL inmediato y BLX por registro con destino Thumb. A32 puede llamar a una dirección A32 o Thumb.

#### Llamar mediante un registro

**Clave** `blx-registro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Cargar el puntero de una función A32 y llamarla.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    ldr r3, =sumar
    blx r3
.Lsalir:
    mov r7, #1
    svc #0

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.ltorg

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La dirección de sumar tiene bit 0 en cero. La llamada permanece en A32 y retorna 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

#### BL y BLX en Cortex-M0

**Clave** `blx-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Comparar una llamada directa y otra por registro en Thumb.
**Requisitos** GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    push {r4, lr}
    movs r0, #5
    bl incrementar
    ldr r3, =incrementar
    blx r3
    pop {r4, pc}
.size ejemplo, .-ejemplo
.ltorg
.type incrementar, %function
.thumb_func
incrementar:
    adds r0, r0, #1
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&
  arm-none-eabi-objdump -dr main.o
```

**Tipo de resultado** `estado`
**Resultado esperado** Cada llamada añade 1. El retorno es 7 y el puntero de la función Thumb tiene bit 0 en uno.
**Evidencia** El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.

### Retorno BX LR

**Clave** `retorno`
**Definición** BX LR transfiere el control a la dirección de retorno y selecciona el estado indicado en LR.
**Búsqueda** bx lr, retorno arm, return, r14
**Para recordar** Guarda el enlace actual si lo necesitas después de una nueva llamada.

#### Volver a la instrucción siguiente

**Clave** `regresar-al-llamador`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Confirmar que el llamador ejecuta su suma después de recibir el control.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar
    add r0, r0, #1
.Lsalir:
    mov r7, #1
    svc #0

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La función deja 12 y el llamador añade 1. Estado 13.
**Estado Linux** 13
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

#### Retorno Thumb

**Clave** `bx-lr-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Devolver r0 al llamador con BX LR.
**Requisitos** GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    adds r0, r0, r1
    bx lr
.size ejemplo, .-ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&
  arm-none-eabi-objdump -dr main.o
```

**Tipo de resultado** `estado`
**Resultado esperado** Con r0=7 y r1=5, retorna 12.
**Evidencia** El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.

### Función hoja

**Clave** `funcion-hoja`
**Definición** Una función hoja no llama a otras funciones. Puede prescindir de un marco cuando solo usa registros volátiles.
**Búsqueda** función hoja, leaf arm, sin marco
**Para recordar** Una hoja conserva los registros no volátiles que decida usar.

#### Sumar sin tocar SP

**Clave** `hoja-sin-marco`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar una hoja que solo escribe r0.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r2, sp
    mov r0, #7
    mov r1, #5
    bl sumar
    cmp sp, r2
    movne r0, #1
.Lsalir:
    mov r7, #1
    svc #0

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** SP conserva su valor. El ejemplo conoce que esta hoja particular también deja r2 intacto. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Llamadas anidadas

**Clave** `llamadas-anidadas`
**Definición** Cada BL o BLX sustituye LR. Una función que llama a otra necesita conservar su retorno y sus valores vivos.
**Búsqueda** llamada anidada arm, bl lr push, función no hoja
**Para recordar** Guarda LR antes de la segunda llamada y conserva la alineación de la pila.

#### Sumar y duplicar

**Clave** `dos-niveles`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Entrar a una función que a su vez llama a sumar.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar_y_duplicar
.Lsalir:
    mov r7, #1
    svc #0

.type sumar_y_duplicar, %function
sumar_y_duplicar:
    push {r4, lr}
    bl sumar
    add r4, r0, r0
    mov r0, r4
    pop {r4, lr}
    bx lr
.size sumar_y_duplicar, .-sumar_y_duplicar

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El retorno intermedio deja 12 y el exterior deja 24.
**Estado Linux** 24
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

#### Llamada anidada en Thumb

**Clave** `anidada-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Guardar LR para regresar después de llamar a una hoja.
**Requisitos** GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    push {r4, lr}
    bl sumar
    lsls r0, r0, #1
    pop {r4, pc}
.size ejemplo, .-ejemplo
.type sumar, %function
.thumb_func
sumar:
    adds r0, r0, r1
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&
  arm-none-eabi-objdump -dr main.o
```

**Tipo de resultado** `estado`
**Resultado esperado** Con 7 y 5 retorna 24. PUSH y POP ocupan dos palabras del marco.
**Evidencia** El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.

### Parámetros y retorno

**Clave** `parametros`
**Definición** El llamador coloca parámetros donde dicta la ABI y recibe el resultado en la ubicación determinada por el tipo de retorno.
**Búsqueda** parámetros arm, retorno r0, firma asm
**Para recordar** Escribe la firma antes de asignar registros a sus parámetros.

#### Restar dos parámetros

**Clave** `restar-dos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Conservar el orden de los argumentos de una resta.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #17
    mov r1, #5
    bl restar
.Lsalir:
    mov r7, #1
    svc #0

.type restar, %function
restar:
    sub r0, r0, r1
    bx lr
.size restar, .-restar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** r0=17 es el primer parámetro y r1=5 el segundo. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Recursión y caso base

**Clave** `recursion`
**Definición** Una función recursiva vuelve a llamarse con un problema menor. El caso base determina cuándo se detienen las llamadas.
**Búsqueda** recursión arm, factorial, caso base, pila
**Para recordar** Evalúa el caso base antes de reservar otro marco.

#### Factorial recursivo de 4

**Clave** `factorial-cuatro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Conservar n y LR en cada llamada.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #4
    bl factorial
.Lsalir:
    mov r7, #1
    svc #0

.type factorial, %function
factorial:
    cmp r0, #1
    movls r0, #1
    bxls lr
    push {r4, lr}
    mov r4, r0
    sub r0, r0, #1
    bl factorial
    mul r0, r4, r0
    pop {r4, lr}
    bx lr
.size factorial, .-factorial

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El caso base devuelve 1. Las llamadas multiplican 2, 3 y 4 y el estado es 24.
**Estado Linux** 24
**Evidencia** El cálculo usa n sin signo y palabras de 32 bits. La receta ejecuta n=4.

## Pila y marcos

**Clave** `pila`

### Definición

**Clave** `definicion`
**Definición** La pila guarda datos temporales, direcciones de retorno y registros. SP identifica su posición actual.
**Búsqueda** pila arm, stack frame, memoria temporal
**Para recordar** Equilibra cada guardado o reserva con su restauración.

#### Guardar y recuperar 12

**Clave** `dos-palabras`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Recuperar un valor después de reutilizar r0.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #12
    push {r0, r1}
    mov r0, #0
    pop {r0, r1}
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** POP recupera 12 en r0 y restaura SP. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### SP y pila descendente

**Clave** `stack-pointer`
**Definición** AAPCS32 usa una pila descendente llena. Una reserva mueve SP a una dirección menor y SP señala la primera palabra ocupada.
**Búsqueda** stack pointer, sp r13, full descending, stmdb
**Para recordar** Reserva el espacio antes de escribir en él.

#### Medir un PUSH de cuatro palabras

**Clave** `medir-descenso`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Medir el descenso de SP y restaurar su posición.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r2, sp
    push {r4-r7}
    sub r0, r2, sp
    pop {r4-r7}
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Cuatro palabras desplazan SP 16 bytes. Estado 16.
**Estado Linux** 16
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### PUSH y POP

**Clave** `push-pop`
**Definición** PUSH almacena registros consecutivamente en la pila. POP carga la lista indicada y avanza SP.
**Búsqueda** push pop arm thumb, stmdb ldmia, registros apilados
**Para recordar** La dirección menor corresponde al registro de número menor.

#### Copiar mediante dos registros apilados

**Clave** `apilar-en-orden`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Guardar r0 y r1 y leer sus valores en r2 y r3.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    push {r0, r1}
    pop {r2, r3}
    add r0, r2, r3
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** r2 recibe 7 y r3 recibe 5. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

#### PUSH LR y POP PC

**Clave** `listas-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Guardar registros bajos y volver con POP PC.
**Requisitos** GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    push {r4, lr}
    adds r4, r0, r1
    mov r0, r4
    pop {r4, pc}
.size ejemplo, .-ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&
  arm-none-eabi-objdump -dr main.o
```

**Tipo de resultado** `estado`
**Resultado esperado** Devuelve 12 para 7 y 5 y restaura r4.
**Evidencia** El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.

### Guardar LR

**Clave** `guardar-lr`
**Definición** LR contiene el enlace de retorno actual. Una función no hoja puede guardarlo en la pila antes de llamar.
**Búsqueda** guardar lr, r14, push lr, preservar retorno
**Para recordar** El guardado y la recuperación deben corresponder a la misma disposición.

#### Conservar LR en una llamada interna

**Clave** `lr-en-marco`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Guardar el LR del llamador antes de ejecutar otro BL.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar_y_duplicar
.Lsalir:
    mov r7, #1
    svc #0

.type sumar_y_duplicar, %function
sumar_y_duplicar:
    push {r4, lr}
    bl sumar
    add r4, r0, r0
    mov r0, r4
    pop {r4, lr}
    bx lr
.size sumar_y_duplicar, .-sumar_y_duplicar

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La función interna regresa al marco exterior. Estado 24.
**Estado Linux** 24
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Marco de activación

**Clave** `marco`
**Definición** Un marco agrupa los datos de una llamada. Un puntero de marco opcional conserva una base estable para acceder a sus ranuras.
**Búsqueda** frame pointer, marco activación, r11, frame record
**Para recordar** Documenta la disposición del marco y elige una base estable.
**Nota** El par guardado es r11 anterior y LR. La política de frame records depende de la plataforma.

#### Usar r11 como base estable

**Clave** `marco-con-r11`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer el marco aunque SP se mueva para alojar locales.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl con_marco
.Lsalir:
    mov r7, #1
    svc #0

.type con_marco, %function
con_marco:
    push {r11, lr}
    mov r11, sp
    sub sp, sp, #8
    str r0, [r11, #-4]
    ldr r0, [r11, #-4]
    add r0, r0, r1
    mov sp, r11
    pop {r11, lr}
    bx lr
.size con_marco, .-con_marco

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El local en r11−4 contiene 7. El estado es 12 y SP vuelve a su valor inicial.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Variables locales

**Clave** `locales`
**Definición** Una función puede reservar celdas en la pila para guardar temporales que viven mientras dure la llamada.
**Búsqueda** variables locales, stack slots, sp offset
**Para recordar** Dimensiona cada celda y mantén sus offsets dentro de la reserva.

#### Dos locales en el marco

**Clave** `dos-locales`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar las ranuras en SP y SP+4.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl locales
.Lsalir:
    mov r7, #1
    svc #0

.type locales, %function
locales:
    sub sp, sp, #8
    str r0, [sp]
    str r1, [sp, #4]
    ldr r2, [sp]
    ldr r3, [sp, #4]
    add r0, r2, r3
    add sp, sp, #8
    bx lr
.size locales, .-locales

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Las dos celdas guardan 7 y 5 y se liberan antes de retornar. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

#### Una ranura local en Cortex-M0

**Clave** `local-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Usar un offset del SP en Thumb.
**Requisitos** GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    sub sp, #8
    str r0, [sp, #4]
    ldr r0, [sp, #4]
    adds r0, r0, r1
    add sp, #8
    bx lr
.size ejemplo, .-ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&
  arm-none-eabi-objdump -dr main.o
```

**Tipo de resultado** `estado`
**Resultado esperado** Con r0=7 y r1=5, retorna 12 y restaura SP.
**Evidencia** El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.

### Alineación de pila

**Clave** `alineacion-pila`
**Definición** En AAPCS32 SP es múltiplo de cuatro en todo momento y múltiplo de ocho en cada interfaz pública.
**Búsqueda** sp mod 8, alineación pila aapcs32, stack alignment arm
**Para recordar** Un guardado de una palabra deja cuatro bytes por compensar antes de una llamada pública.

#### Añadir una palabra de ajuste

**Clave** `ajustar-antes-de-bl`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Conservar la alineación a 8 al guardar LR.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    push {lr}
    sub sp, sp, #4
    bl comprobar_sp
    add sp, sp, #4
    pop {lr}
.Lsalir:
    mov r7, #1
    svc #0

.global comprobar_sp
.type comprobar_sp, %function
comprobar_sp:
    mov r0, sp
    and r0, r0, #7
    bx lr
.size comprobar_sp, .-comprobar_sp

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La función mide SP mod 8 igual a cero. Estado 0.
**Estado Linux** 0
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Restauración de registros

**Clave** `restauracion`
**Definición** Una rutina puede usar registros preservados si restituye su valor antes de devolver el control.
**Búsqueda** restaurar registros, pop arm, callee-saved, r4
**Para recordar** Comprueba los valores del llamador y la posición de SP al retornar.

#### Proteger un valor del llamador

**Clave** `r4-preservado`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar r4 en una función y conservar el valor original.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r4, #7
    mov r0, #7
    mov r1, #5
    bl sumar_y_duplicar
    cmp r4, #7
    movne r0, #1
.Lsalir:
    mov r7, #1
    svc #0

.type sumar_y_duplicar, %function
sumar_y_duplicar:
    push {r4, lr}
    bl sumar
    add r4, r0, r0
    mov r0, r4
    pop {r4, lr}
    bx lr
.size sumar_y_duplicar, .-sumar_y_duplicar

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El cómputo devuelve 24 y r4 sigue valiendo 7. Estado 24.
**Estado Linux** 24
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

## ABI de 32 bits e interoperabilidad

**Clave** `aapcs32`

### Definición

**Clave** `definicion`
**Definición** AAPCS32 describe cómo intercambian argumentos y resultados las funciones AArch32 y qué estado deben conservar.
**Búsqueda** aapcs32, arm abi 32, protocolo llamada, calling convention
**Para recordar** Identifica por separado el convenio de funciones y la interfaz de syscalls.

#### Entrar y salir con AAPCS32

**Clave** `llamada-aapcs`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Colocar argumentos enteros antes de BL y leer el resultado de r0.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar
.Lsalir:
    mov r7, #1
    svc #0

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La función de dos int32 usa r0 y r1 y devuelve 12 en r0.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Registros de argumentos y retorno

**Clave** `argumentos`
**Definición** El PCS base usa r0–r3 para las primeras palabras de argumentos que quepan allí. Un entero de 32 bits vuelve en r0 y uno de 64 bits usa r0 y r1.
**Búsqueda** r0 r1 r2 r3, registro argumentos, aapcs32 retorno 64 bits
**Para recordar** Un tipo ancho o alineado puede consumir varias ranuras o saltarse una.

#### Sumar cuatro argumentos

**Clave** `cuatro-enteros`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar r0, r1, r2 y r3 para cuatro int32.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #1
    mov r1, #2
    mov r2, #3
    mov r3, #6
    bl sumar4
.Lsalir:
    mov r7, #1
    svc #0

.type sumar4, %function
sumar4:
    add r0, r0, r1
    add r0, r0, r2
    add r0, r0, r3
    bx lr
.size sumar4, .-sumar4

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los cuatro enteros suman 12. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

#### Cuatro entradas en Cortex-M0

**Clave** `cuatro-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `cpu`
**Objetivo** Reutilizar r0 en las formas Thumb de registros bajos.
**Requisitos** GNU as y objdump de arm-none-eabi, más un entorno Cortex-M0 para ejecutar
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    adds r0, r0, r1
    adds r0, r0, r2
    adds r0, r0, r3
    bx lr
.size ejemplo, .-ejemplo
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&
  arm-none-eabi-objdump -dr main.o
```

**Tipo de resultado** `estado`
**Resultado esperado** Con entradas 1, 2, 3 y 6 devuelve 12.
**Evidencia** El objeto permite inspeccionar la codificación. Para observar el retorno se requiere un llamador Thumb con LR y SP válidos.

### Caller-saved y callee-saved

**Clave** `preservacion`
**Definición** El llamador protege los valores que aún necesita en r0–r3 o r12. La función conserva r4–r8, r10, r11 y SP. El uso y preservación de r9 dependen de la plataforma.
**Búsqueda** caller saved callee saved, caller-saved callee-saved, r12 ip, r9 aapcs32
**Para recordar** Guarda tus valores volátiles antes de llamar. El enlazador puede usar r12 en un veneer.

#### Mantener un valor en r4

**Clave** `acumulador-no-volatil`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Conservar en r4 un valor necesario tras BL.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r4, #7
    mov r0, #7
    mov r1, #5
    bl sumar_y_duplicar
    cmp r4, #7
    movne r0, #1
.Lsalir:
    mov r7, #1
    svc #0

.type sumar_y_duplicar, %function
sumar_y_duplicar:
    push {r4, lr}
    bl sumar
    add r4, r0, r0
    mov r0, r4
    pop {r4, lr}
    bx lr
.size sumar_y_duplicar, .-sumar_y_duplicar

.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** r4 sigue valiendo 7 aunque la función también lo use. Estado 24.
**Estado Linux** 24
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Argumentos en pila

**Clave** `argumentos-pila`
**Definición** Los argumentos que van en memoria se colocan en la pila según su clasificación y alineación.
**Búsqueda** quinto argumento arm, parámetros pila, aapcs32 stack arguments
**Para recordar** Calcula el offset desde SP a la entrada y reajústalo si el prólogo mueve SP.

#### Leer el quinto int32

**Clave** `quinto-argumento`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Pasar cinco argumentos int32 y conservar la alineación antes del BL.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    sub sp, sp, #8
    mov r0, #12
    str r0, [sp]
    mov r0, #1
    mov r1, #2
    mov r2, #3
    mov r3, #4
    bl quinto
    add sp, sp, #8
.Lsalir:
    mov r7, #1
    svc #0

.type quinto, %function
quinto:
    ldr r0, [sp]
    bx lr
.size quinto, .-quinto

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El quinto argumento está en la primera palabra de la pila a la entrada. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Interfaz pública

**Clave** `interfaz-publica`
**Definición** Una frontera entre módulos compilados independientemente aplica el PCS, incluida la alineación de SP a 8 bytes.
**Búsqueda** interfaz pública, aapcs32 public interface, sp aligned, abi
**Para recordar** Pasa los datos y restaura el estado de acuerdo con la plataforma y los tipos.

#### Comprobar SP desde otra unidad

**Clave** `alinear-interfaz`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Invocar una función exportada desde un segundo objeto.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    push {r4, lr}
    bl comprobar_sp
    pop {r4, lr}
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```asm alineacion.s
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global comprobar_sp
.type comprobar_sp, %function
comprobar_sp:
    mov r0, sp
    and r0, r0, #7
    bx lr
.size comprobar_sp, .-comprobar_sp
.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-as -o alineacion.o alineacion.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o alineacion.o &&
  qemu-arm -cpu arm1176 ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** comprobar_sp devuelve SP mod 8 igual a cero. Estado 0.
**Estado Linux** 0
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Funciones desde C

**Clave** `desde-c`
**Definición** C puede llamar a una función ensamblada si su símbolo y su firma comparten la misma ABI.
**Búsqueda** c llama asm arm, extern c, función ensamblador gcc, arm eabi
**Para recordar** Mantén la declaración C y el uso de registros y memoria en sincronía.

#### C llama a sumar

**Clave** `c-a-asm`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Enlazar un llamador en C con una función ASM exportada.
**Requisitos** GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    bl main
.Lsalir:
    mov r7, #1
    svc #0

.global sumar
.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar

.section .note.GNU-stack,"",%progbits
```

```c llamador.c
extern int sumar(int a, int b);
int main(void) { return sumar(7, 5); }
```

```bash
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s llamador.c &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El main de C llama a sumar(7, 5). Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Llamar a C desde ASM

**Clave** `llamar-c`
**Definición** ASM puede llamar por símbolo a una función C con BL, preparando los argumentos, la pila y los registros vivos.
**Búsqueda** asm llama c arm, bl función c, símbolos gcc, aapcs32
**Para recordar** Alinea SP antes de cruzar la interfaz y conserva tu LR si debes volver.

#### Duplicar con una función C

**Clave** `asm-a-c`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Guardar LR en ASM antes de invocar la función compilada.
**Requisitos** GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #6
    bl doblar_en_c
.Lsalir:
    mov r7, #1
    svc #0

.type doblar_en_c, %function
doblar_en_c:
    push {r4, lr}
    bl duplicar
    pop {r4, lr}
    bx lr
.size doblar_en_c, .-doblar_en_c

.section .note.GNU-stack,"",%progbits
```

```c duplicar.c
int duplicar(int n) { return n + n; }
```

```bash
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s duplicar.c &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El parámetro 6 vuelve duplicado en r0. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Estructuras y retorno de agregados

**Clave** `agregados`
**Definición** En el PCS base AAPCS32 un agregado de hasta cuatro bytes puede retornar en r0. Para un agregado mayor el llamador entrega la dirección del resultado en r0 y los argumentos se colocan después.
**Búsqueda** retorno struct arm, aapcs32 agregado, sret, parámetro oculto
**Para recordar** Consulta tamaño, alineación y variante del PCS antes de traducir la firma.

#### C recibe un par de enteros

**Clave** `retorno-en-memoria`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Guardar dos int32 en el espacio de retorno de C.
**Requisitos** GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    bl main
.Lsalir:
    mov r7, #1
    svc #0

.global crear_par
.type crear_par, %function
crear_par:
    str r1, [r0]
    str r2, [r0, #4]
    bx lr
.size crear_par, .-crear_par

.section .note.GNU-stack,"",%progbits
```

```c llamador.c
struct par { int a; int b; };
extern struct par crear_par(int a, int b);
int main(void) {
    const struct par valores = crear_par(7, 5);
    return valores.a + valores.b;
}
```

```bash
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s llamador.c &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El retorno de ocho bytes se escribe en la dirección dada en r0. El llamador lee 7 y 5 y produce estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### ABI soft-float y hard-float

**Clave** `abi-float`
**Definición** Soft y softfp usan el PCS base. Hard usa el PCS VFP para parámetros y retornos elegibles de funciones no variádicas.
**Búsqueda** soft float hard float, softfp, vfp aapcs32, Tag_ABI_VFP_args
**Para recordar** Compila todas las unidades y bibliotecas con una ABI compatible. La convención y la disponibilidad de instrucciones VFP son decisiones distintas.

#### Pasar un float en el PCS base

**Clave** `float-en-r0`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Devolver intactos los bits de 1.0f a un llamador C soft-float.
**Requisitos** GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    bl main
.Lsalir:
    mov r7, #1
    svc #0

.global identidad
.type identidad, %function
identidad:
    bx lr
.size identidad, .-identidad

.section .note.GNU-stack,"",%progbits
```

```c llamador.c
extern float identidad(float entrada);
int main(void) {
    union { float valor; unsigned bits; } dato = { .valor = identidad(1.0f) };
    return dato.bits == 0x3f800000u ? 0 : 1;
}
```

```bash
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s llamador.c &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -S -O1 -o base.s llamador.c
arm-linux-gnueabi-gcc -mcpu=cortex-a7 -mfpu=vfpv3-d16 -mfloat-abi=hard -S -O1 -o vfp.s llamador.c
```

**Tipo de resultado** `estado`
**Resultado esperado** C recibe el patrón 0x3f800000 intacto y sale con estado 0. El segundo listado GCC permite comparar un destino que usa registros VFP.
**Estado Linux** 0
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

## Herramientas y depuración

**Clave** `herramientas`

### Definición

**Clave** `definicion`
**Definición** El ensamblador crea objetos, el enlazador resuelve referencias y genera el ejecutable, y las herramientas de inspección permiten comprobar cada etapa.
**Búsqueda** toolchain arm, herramientas as ld gcc gdb, depuración arm
**Para recordar** Identifica la etapa que produjo el diagnóstico.

#### Seguir los tres pasos de un ELF

**Clave** `as-ld-qemu`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ensamblar, enlazar y ejecutar una suma.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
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

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El ELF Linux devuelve estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Ensamblar con GNU as

**Clave** `gnu-as`
**Definición** GNU as traduce sintaxis y directivas a un objeto relocatable. Las opciones de CPU y las directivas restringen la codificación.
**Búsqueda** gnu as arm, arm-linux-gnueabi-as, ensamblar objeto, arm-none-eabi-as
**Para recordar** Selecciona la CPU y añade información de depuración si vas a usar GDB.

#### Generar y desensamblar un objeto

**Clave** `objeto-con-debug`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Leer las instrucciones de main.o antes de enlazar.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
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

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-objdump -dr main.o &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** objdump muestra MOV y ADD en el objeto. El ELF enlazado sale con 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Enlazar con ld o GCC

**Clave** `enlazado`
**Definición** El enlazador coloca las secciones y resuelve símbolos. GCC puede invocarlo y seleccionar el arranque y las bibliotecas de la plataforma.
**Búsqueda** linker arm, ld _start gcc, enlace estático, símbolo entrada
**Para recordar** Usa ld para un _start autónomo o GCC para gestionar las opciones del conjunto ASM+C.

#### Fijar la entrada del ejecutable

**Clave** `entrada-start`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Enlazar por nombre de punto de entrada.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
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

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  arm-linux-gnueabi-readelf -h main &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El encabezado ELF contiene la dirección de _start. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### ELF y secciones

**Clave** `elf`
**Definición** Las secciones de un ELF organizan código, datos, símbolos y registros de depuración. Los segmentos de un ejecutable indican qué carga el sistema.
**Búsqueda** elf32, secciones segmentos, readelf arm, progbits nobits
**Para recordar** Usa readelf -S para secciones y readelf -l para segmentos.

#### Leer .text, .rodata y .bss

**Clave** `tres-secciones`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Comparar datos inicializados y memoria reservada.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r1, =valor
    ldr r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0

.ltorg
.section .rodata
.balign 4
valor: .word 12
.bss
.balign 4
espacio: .skip 8

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  arm-linux-gnueabi-readelf -S -l main &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** .bss aparece como NOBITS y la palabra en .rodata vale 12. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Símbolos y reubicaciones

**Clave** `reubicaciones`
**Definición** Una reubicación indica al enlazador qué ubicación debe ajustar cuando conozca la dirección del destino.
**Búsqueda** reubicación arm, r_arm_call, readelf -r, símbolo extern
**Para recordar** Compara la referencia del objeto con la llamada en el ELF enlazado.

#### Resolver una llamada externa

**Clave** `resolver-r-arm-call`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Inspeccionar la referencia a sumar antes de unir los objetos.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```asm sumar.s
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global sumar
.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar
.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-as -o sumar.o sumar.s &&
  arm-linux-gnueabi-readelf -r main.o &&
  arm-linux-gnueabi-ld -e _start -o main main.o sumar.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** readelf muestra R_ARM_CALL para sumar. El enlace resuelve la llamada y el estado es 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### objdump, readelf y nm

**Clave** `inspeccion`
**Definición** objdump desensambla, readelf examina metadatos ELF y nm enumera símbolos con su tipo y ubicación.
**Búsqueda** objdump readelf nm arm, desensamblado, símbolo t elf
**Para recordar** Usa cada herramienta para responder una pregunta concreta.

#### Localizar _start por tres vías

**Clave** `comparar-inspectores`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Relacionar el encabezado, el símbolo y sus instrucciones.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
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

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  arm-linux-gnueabi-readelf -h main &&
  arm-linux-gnueabi-nm main &&
  arm-linux-gnueabi-objdump -d main &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** readelf muestra ELF32 ARM, nm muestra _start y objdump desensambla sus instrucciones. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### GDB y breakpoints

**Clave** `gdb`
**Definición** Un breakpoint detiene el programa antes de ejecutar una instrucción para que puedas inspeccionar su estado.
**Búsqueda** gdb arm, breakpoint, break medir, qemu -g
**Para recordar** Carga el ELF con símbolos y conecta GDB al proceso QEMU.

#### Detenerse antes de sumar

**Clave** `break-en-medir`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Inspeccionar r0 antes de ADD.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode, QEMU con socket Unix para GDB y gdb-multiarch
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    ldr r1, =observado
.global medir
medir:
    add r0, r0, #5
    str r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0

.ltorg
.bss
.balign 4
observado: .skip 4

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o
# Terminal 1. Conserva el directorio hasta finalizar.
depuracion="$(mktemp -d)"
printf 'Socket: %s/arm.sock\n' "$depuracion"
qemu-arm -cpu arm1176 -g "$depuracion/arm.sock" ./main
rmdir "$depuracion"

# Terminal 2. En GDB, usa la ruta que imprimió la primera terminal.
gdb-multiarch ./main
# target remote /ruta/mostrada/arm.sock
# break *&medir
# continue
# info registers r0 sp pc
# stepi
# info registers r0
# stepi
# x/wd $r1
# continue
```

**Tipo de resultado** `estado`
**Resultado esperado** El breakpoint medir se activa con r0=7. Un stepi deja r0=12. El estado final es 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Paso, registros y memoria

**Clave** `paso-a-paso`
**Definición** stepi ejecuta una instrucción máquina y permite comparar los registros y las celdas antes y después del cambio.
**Búsqueda** stepi info registers x/wd, gdb memoria arm, depurar paso a paso
**Para recordar** Sigue primero la instrucción que calcula y luego la que escribe.

#### Ver el cambio en la celda observada

**Clave** `ver-registro-y-memoria`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ejecutar ADD y STR uno por uno.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode, QEMU con socket Unix para GDB y gdb-multiarch
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    ldr r1, =observado
.global medir
medir:
    add r0, r0, #5
    str r0, [r1]
.Lsalir:
    mov r7, #1
    svc #0

.ltorg
.bss
.balign 4
observado: .skip 4

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o
# Terminal 1. Conserva el directorio hasta finalizar.
depuracion="$(mktemp -d)"
printf 'Socket: %s/arm.sock\n' "$depuracion"
qemu-arm -cpu arm1176 -g "$depuracion/arm.sock" ./main
rmdir "$depuracion"

# Terminal 2. En GDB, usa la ruta que imprimió la primera terminal.
gdb-multiarch ./main
# target remote /ruta/mostrada/arm.sock
# break *&medir
# continue
# info registers r0 sp pc
# stepi
# info registers r0
# stepi
# x/wd $r1
# continue
```

**Tipo de resultado** `estado`
**Resultado esperado** El primer paso cambia r0 de 7 a 12. El segundo deja 12 en la palabra apuntada por r1. Estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Diagnósticos de ensamblado y enlace

**Clave** `diagnosticos`
**Definición** Un mnemónico inválido falla durante el ensamblado. Una referencia externa puede ensamblar y fallar al enlazar.
**Búsqueda** error ensamblado, undefined reference, enlace arm, diagnóstico as
**Para recordar** Para el enlace localiza el símbolo ausente y después el objeto o biblioteca que lo define.

#### Diagnóstico de mnemónico desconocido

**Clave** `instruccion-invalida`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ver la línea donde falla un mnemónico intencional.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    sumainexistente r0, r0, #5
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s
```

**Tipo de resultado** `error-ensamblado`
**Resultado esperado** GNU as rechaza sumainexistente en la línea 7. Sustitúyelo por ADD y prepara antes r0.
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

#### Diagnóstico de símbolo sin definición

**Clave** `simbolo-no-resuelto`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ver un error de enlace en un objeto que sí se ensambló.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    bl falta_sumar
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o
```

**Tipo de resultado** `error-enlace`
**Resultado esperado** ld informa una referencia sin definir a falta_sumar. Añade el objeto que exporta el símbolo.
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### C a ASM con gcc -S

**Clave** `gcc-s`
**Definición** GCC con -S detiene la compilación después de producir ensamblador. El texto depende del target, la optimización y la ABI.
**Búsqueda** gcc -s, compilar c a asm, arm-linux-gnueabi-gcc, salida ensamblador
**Para recordar** Compara la firma, los registros y el retorno al cambiar la optimización.

#### Comparar dos salidas de GCC

**Clave** `ver-c-generado`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Generar ensamblador con -O0 y -O2 para la misma función.
**Requisitos** GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl suma_c
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```c suma.c
int suma_c(int a, int b) { return a + b; }
```

```bash
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -S -O0 -o suma-o0.s suma.c &&
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -S -O2 -o suma-o2.s suma.c &&
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -ffreestanding -fno-builtin -fno-stack-protector -nostdlib -static -no-pie -Wl,-e,_start -o main main.s suma-o2.s &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Las formas generadas pueden variar. El programa enlazado con la versión optimizada devuelve 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

## Organización de proyectos

**Clave** `proyectos`

### Definición

**Clave** `definicion`
**Definición** Un proyecto separa fuentes, objetos y ejecutables. La receta fija la arquitectura y el orden de las etapas.
**Búsqueda** proyecto arm, unidades compilación, ensamblador enlazador, arm linux
**Para recordar** Entrega los archivos y comandos necesarios para reproducir el resultado.

#### Separar una función en otra unidad

**Clave** `modulos-basicos`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ensamblar main.s y sumar.s en objetos independientes.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```asm sumar.s
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global sumar
.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar
.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-as -o sumar.o sumar.s &&
  arm-linux-gnueabi-readelf -r main.o &&
  arm-linux-gnueabi-ld -e _start -o main main.o sumar.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El objeto sumar.o aporta el símbolo sumar. El resultado es 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Archivos .s y .S

**Clave** `archivos`
**Definición** GCC entrega .s al ensamblador y preprocesa .S antes de ensamblarlo. GNU as se ejecuta directamente sin ese paso de C.
**Búsqueda** archivo .s .S, cpp gcc asm, defines ensamblador
**Para recordar** Usa GCC para una fuente .S con macros del preprocesador.

#### Preprocesar dos constantes

**Clave** `asm-con-cpp`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Definir 7 y 5 en la fuente preprocesada.
**Requisitos** GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode
**Archivo** `main.S`

```asm
#define PRIMERO 7
#define SEGUNDO 5
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #PRIMERO
    add r0, r0, #SEGUNDO
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-gcc -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -c -o main.o main.S &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El preprocesador sustituye los nombres por números y el programa termina con estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Incluir archivos con .include

**Clave** `include`
**Definición** La directiva .include inserta un archivo durante el ensamblado. GNU as busca en el directorio de trabajo y en las rutas -I.
**Búsqueda** .include as, archivo inc, constantes include arm
**Para recordar** Fija el directorio desde el que se ejecuta el ensamblador e incluye el fragmento en la receta.

#### Incluir constantes externas

**Clave** `constantes-en-inc`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Mantener los valores de configuración en un fragmento.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.include "valores.inc"
.text
.global _start
_start:
    mov r0, #PRIMERO
    add r0, r0, #SEGUNDO
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```asm valores.inc
.equ PRIMERO, 7
.equ SEGUNDO, 5
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El fragmento define PRIMERO=7 y SEGUNDO=5. El estado es 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Macros de GNU as

**Clave** `macros`
**Definición** Una macro de ensamblador expande una plantilla en cada uso. Sus parámetros se sustituyen durante el ensamblado.
**Búsqueda** .macro .endm as, macro ensamblador arm, expansión
**Para recordar** Usa etiquetas locales únicas cuando la plantilla genere saltos.

#### Expandir una suma inmediata

**Clave** `macro-sumar`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sustituir el parámetro numérico dentro de ADD.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.macro sumar_inmediato valor
    add r0, r0, #\valor
.endm
.text
.global _start
_start:
    mov r0, #7
    sumar_inmediato 5
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La invocación produce add r0, r0, #5 y el estado es 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Símbolos externos

**Clave** `externos`
**Definición** Una referencia externa se resuelve con una definición visible en otro objeto. GNU as trata una referencia sin definición local como externa.
**Búsqueda** .extern .global arm, extern symbol, símbolo no resuelto
**Para recordar** Exporta la definición y añade su objeto al enlace.

#### Compartir sumar entre archivos

**Clave** `exportar-sumar`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Declarar el uso externo y exportar sumar en el archivo que la define.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.extern sumar
.global _start
_start:
    mov r0, #7
    mov r1, #5
    bl sumar
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```asm sumar.s
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global sumar
.type sumar, %function
sumar:
    add r0, r0, r1
    bx lr
.size sumar, .-sumar
.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-as -o sumar.o sumar.s &&
  arm-linux-gnueabi-readelf -r main.o &&
  arm-linux-gnueabi-ld -e _start -o main main.o sumar.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** main.o referencia sumar y sumar.o lo define. El ELF devuelve estado 12.
**Estado Linux** 12
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Makefile

**Clave** `makefile`
**Definición** Make relaciona archivos y dependencias con recetas. Tras cambiar una fuente recompila los productos afectados.
**Búsqueda** makefile arm, make test clean, dependencias gcc as
**Para recordar** Separa los objetivos de compilación, prueba y limpieza.

#### Compilar y probar con make

**Clave** `objetivos-build-test-clean`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Crear el ELF con dependencias explícitas.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode y Make
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    mov r0, #0
.Lsalir:
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```makefile Makefile
ARM_AS ?= arm-linux-gnueabi-as
ARM_LD ?= arm-linux-gnueabi-ld
QEMU ?= qemu-arm

.PHONY: build test clean
build: main

main: main.o
	$(ARM_LD) -e _start -o $@ $<

main.o: main.s
	$(ARM_AS) -mcpu=arm1176jzf-s -o $@ $<

test: main
	$(QEMU) -cpu arm1176 ./main

clean:
	rm -f main main.o
```

```bash
make build && make test
# Para limpiar el proyecto: make clean
```

**Tipo de resultado** `estado`
**Resultado esperado** make test termina con estado 0. Editar main.s invalida main.o y main.
**Estado Linux** 0
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Ordenación por inserción

**Clave** `ordenacion`
**Definición** La ordenación por inserción conserva un prefijo ordenado y desplaza los elementos mayores para colocar el siguiente.
**Búsqueda** ordenación arm, insertion sort, vector, enteros con signo
**Para recordar** Comprueba el límite del prefijo antes de leer el elemento anterior.

#### Ordenar cuatro enteros en memoria

**Clave** `insercion-cuatro`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ordenar [7, −3, 7, 0] usando comparaciones con signo.
**Requisitos** GNU as y GNU ld para ARM EABI, y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    ldr r0, =vector
    mov r1, #4
    bl ordenar
    ldr r1, =vector
    ldr r2, [r1]
    cmn r2, #3
    bne .Lincorrecto
    ldr r2, [r1, #4]
    cmp r2, #0
    bne .Lincorrecto
    ldr r2, [r1, #8]
    cmp r2, #7
    bne .Lincorrecto
    ldr r2, [r1, #12]
    cmp r2, #7
    bne .Lincorrecto
    mov r0, #0
    b .Lsalir
.Lincorrecto:
    mov r0, #1
.Lsalir:
    mov r7, #1
    svc #0

.type ordenar, %function
ordenar:
    cmp r1, #1
    bxls lr
    push {r4-r6, lr}
    mov r2, #1
.Lsiguiente:
    ldr r4, [r0, r2, lsl #2]
    mov r3, r2
.Lbuscar:
    cmp r3, #0
    beq .Linsertar
    sub r5, r3, #1
    ldr r6, [r0, r5, lsl #2]
    cmp r6, r4
    ble .Linsertar
    str r6, [r0, r3, lsl #2]
    mov r3, r5
    b .Lbuscar
.Linsertar:
    str r4, [r0, r3, lsl #2]
    add r2, r2, #1
    cmp r2, r1
    blo .Lsiguiente
    pop {r4-r6, lr}
    bx lr
.size ordenar, .-ordenar

.ltorg
.data
.balign 4
vector: .word 7, -3, 7, 0
.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -g -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El vector queda [−3, 0, 7, 7]. El programa lo comprueba y termina con estado 0.
**Estado Linux** 0
**Evidencia** El resultado se comprueba con la receta y las herramientas del perfil indicado.

### Biblioteca de estadísticas ASM+C

**Clave** `proyecto-vector`
**Definición** El proyecto reúne funciones AAPCS32 para sumar, obtener el mínimo y contar positivos o coincidencias. Un main en C comprueba la interfaz y los casos límite.
**Búsqueda** biblioteca de estadísticas, proyecto vector asm+c, aapcs32 c arm, suma_vector
**Para recordar** La longitud cero admite un puntero nulo y deja intacta la salida del mínimo.
**Nota** La suma usa aritmética modular de 32 bits. El arranque escribe por Linux EABI para ejecutar con ARMv6 sin depender de la arquitectura mínima de una libc instalada.

#### Construir y probar la biblioteca

**Clave** `estadisticas-a32`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Construir la biblioteca y verificar datos, estado y registros desde C.
**Requisitos** GCC cruzado arm-linux-gnueabi con soporte ARMv6, GNU Binutils y QEMU user-mode y GNU Make
**Archivo** `arranque.s`
**Paquete** `estadisticas-a32.zip`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
_start:
    bl main
.Lsalir:
    mov r7, #1
    svc #0

.global escribir
.type escribir, %function
escribir:
    push {r7, lr}
    mov r2, r1
    mov r1, r0
    mov r0, #1
    mov r7, #4
    svc #0
    pop {r7, lr}
    bx lr
.size escribir, .-escribir

.section .note.GNU-stack,"",%progbits
```

```c main.c
#include <stddef.h>
#include <stdint.h>

extern uint32_t suma_vector(const int32_t *v, uint32_t n);
extern int minimo_vector(const int32_t *v, uint32_t n, int32_t *salida);
extern uint32_t contar_positivos(const int32_t *v, uint32_t n);
extern uint32_t contar_iguales(const int32_t *v, uint32_t n, int32_t valor);
extern int verificar_abi(const int32_t *v, uint32_t n);
extern int escribir(const char *s, uint32_t n);

int main(void) {
    static const int32_t v[] = {-3, 7, 0, -1, 7, 2};
    static const int32_t unico[] = {42};
    const uint32_t n = sizeof v / sizeof v[0];
    uint32_t suma = suma_vector(v, n);
    int32_t minimo = 99;

    if (suma != 12 || !minimo_vector(v, n, &minimo) || minimo != -3 ||
        contar_positivos(v, n) != 3 || contar_iguales(v, n, 7) != 2 ||
        contar_iguales(v, n, 5) != 0)
        return 1;

    minimo = 99;
    if (suma_vector(NULL, 0) != 0 || minimo_vector(NULL, 0, &minimo) ||
        minimo != 99 || contar_positivos(NULL, 0) != 0 ||
        contar_iguales(NULL, 0, 7) != 0)
        return 1;

    if (suma_vector(unico, 1) != 42 || !minimo_vector(unico, 1, &minimo) ||
        minimo != 42 || contar_positivos(unico, 1) != 1 || contar_iguales(unico, 1, 42) != 1)
        return 1;

    if (verificar_abi(v, n) || verificar_abi(NULL, 0))
        return 2;

    // La semilla suma dos dígitos. Formatearlos sin libc ni división.
    char salida[] = {'0', '0', '\n'};
    while (suma >= 10) {
        suma -= 10;
        ++salida[0];
    }
    salida[1] += suma;
    return escribir(salida, sizeof salida) == sizeof salida ? 0 : 3;
}
```

```asm estadisticas.s
.syntax unified
.cpu arm1176jzf-s
.arm
.text

.global suma_vector
.type suma_vector, %function
suma_vector:
    push {r4, lr}
    mov r4, #0
    cmp r1, #0
    beq .Lfin_suma
.Lsumar:
    ldr r2, [r0], #4
    add r4, r4, r2
    subs r1, r1, #1
    bne .Lsumar
.Lfin_suma:
    mov r0, r4
    pop {r4, lr}
    bx lr
.size suma_vector, .-suma_vector

.global minimo_vector
.type minimo_vector, %function
minimo_vector:
    cmp r1, #0
    moveq r0, #0
    bxeq lr
    ldr r3, [r0], #4
.Lminimo:
    subs r1, r1, #1
    beq .Lfin_minimo
    ldr r12, [r0], #4
    cmp r12, r3
    movlt r3, r12
    b .Lminimo
.Lfin_minimo:
    str r3, [r2]
    mov r0, #1
    bx lr
.size minimo_vector, .-minimo_vector

.global contar_positivos
.type contar_positivos, %function
contar_positivos:
    mov r2, #0
    cmp r1, #0
    beq .Lfin_positivos
.Lpositivos:
    ldr r3, [r0], #4
    cmp r3, #0
    addgt r2, r2, #1
    subs r1, r1, #1
    bne .Lpositivos
.Lfin_positivos:
    mov r0, r2
    bx lr
.size contar_positivos, .-contar_positivos

.global contar_iguales
.type contar_iguales, %function
contar_iguales:
    mov r3, #0
    cmp r1, #0
    beq .Lfin_iguales
.Liguales:
    ldr r12, [r0], #4
    cmp r12, r2
    addeq r3, r3, #1
    subs r1, r1, #1
    bne .Liguales
.Lfin_iguales:
    mov r0, r3
    bx lr
.size contar_iguales, .-contar_iguales
.section .note.GNU-stack,"",%progbits
```

```asm verificar-abi.s
.syntax unified
.cpu arm1176jzf-s
.arm
.text

.global verificar_abi
.type verificar_abi, %function
verificar_abi:
    push {r4-r11, lr}
    sub sp, sp, #4
    tst sp, #7
    bne .Lfallo
    @ El arnés es monohilo. Conserva SP fuera de la pila para detectar un retorno incorrecto.
    ldr r2, =sp_guardado
    str sp, [r2]
    mov r4, #21
    mov r5, #22
    mov r6, #23
    mov r7, #24
    mov r8, #25
    mov r9, #26
    mov r10, #27
    mov r11, #28
    bl suma_vector
    ldr r2, =sp_guardado
    ldr r2, [r2]
    cmp sp, r2
    mov sp, r2
    bne .Lfallo
    cmp r4, #21
    bne .Lfallo
    cmp r5, #22
    bne .Lfallo
    cmp r6, #23
    bne .Lfallo
    cmp r7, #24
    bne .Lfallo
    cmp r8, #25
    bne .Lfallo
    cmp r9, #26
    bne .Lfallo
    cmp r10, #27
    bne .Lfallo
    cmp r11, #28
    bne .Lfallo
    mov r0, #0
    b .Lregresar
.Lfallo:
    mov r0, #1
.Lregresar:
    add sp, sp, #4
    pop {r4-r11, lr}
    bx lr
.size verificar_abi, .-verificar_abi

.ltorg
.bss
.balign 4
sp_guardado: .skip 4
.section .note.GNU-stack,"",%progbits
```

```makefile Makefile
ARM_CC ?= arm-linux-gnueabi-gcc
QEMU ?= qemu-arm
CPU_FLAGS := -mcpu=arm1176jzf-s -marm -mfloat-abi=soft
CFLAGS := -g -Os -ffreestanding -fno-builtin -fno-pie -fno-stack-protector
LDFLAGS := -nostdlib -static -no-pie -Wl,-e,_start
OBJECTS := arranque.o main.o estadisticas.o verificar-abi.o

.PHONY: build test clean
build: vector

vector: $(OBJECTS)
	$(ARM_CC) $(CPU_FLAGS) $(LDFLAGS) -o $@ $(OBJECTS)

%.o: %.s
	$(ARM_CC) $(CPU_FLAGS) -g -c -o $@ $<

main.o: main.c
	$(ARM_CC) $(CPU_FLAGS) $(CFLAGS) -c -o $@ $<

test: vector
	$(QEMU) -cpu arm1176 ./vector

clean:
	rm -f vector $(OBJECTS)
```

```bash
make build && make test
# Para inspeccionar el ELF: arm-linux-gnueabi-readelf -h -A vector
# Para limpiar el proyecto: make clean
```

**Tipo de resultado** `salida`
**Resultado esperado** La salida es 12 y el estado es 0. El arnés comprueba mínimo −3, 3 positivos, dos apariciones de 7, vector vacío, vector unitario, preservación de r4–r11 y restauración y alineación de SP.
**Estado Linux** 0
**Salida Linux** "12\n"
**Evidencia** Cada función se llama con datos concretos desde main.c. El arnés ASM comprueba la llamada normal y vacía a suma_vector y recupera su SP para informar un retorno defectuoso.

## QtARMSim

**Clave** `qtarmsim`

### Definición

**Clave** `definicion`
**Definición** QtARMSim es una aplicación de escritorio para editar, ensamblar e inspeccionar código Thumb en un entorno docente con registros, memoria y firmware propios.
**Búsqueda** QtARMSim, ARMSim, simulador Thumb, Cortex-M0
**Para recordar** El backend integrado de la versión 2.0.4 simula la CPU y el mapa de memoria de QtARMSim.

#### Observar una suma en registros

**Clave** `sumar-y-detener`
**Perfil** `armv6m-thumb`
**Entorno** `qtarmsim`
**Objetivo** Cargar la primera instrucción, ejecutar hasta WFI y consultar r0.
**Requisitos** QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
    movs r0, #7
    adds r0, #5
stop:
    wfi
```

```bash
qtarmsim
# Abre main.s, entra en Simulación y ejecuta hasta WFI.
```

**Tipo de resultado** `estado`
**Resultado esperado** En Registros, r0 vale 12 (0x0000000c) al llegar a stop.
**Evidencia** La inspección se hace en el simulador. WFI tiene allí un papel de parada para el ejercicio.

### Preparación y primer programa

**Clave** `instalacion`
**Definición** QtARMSim 2.0.4 incluye el backend ARMSim integrado y requiere Python 3.10 o superior para la instalación desde PyPI.
**Búsqueda** instalar QtARMSim, qtarmsim 2.0.4, venv, backend integrado
**Para recordar** Comprueba la versión en Acerca de y selecciona el backend integrado en Preferencias.

#### Ensamblar el primer archivo Thumb

**Clave** `primer-programa-thumb`
**Perfil** `armv6m-thumb`
**Entorno** `qtarmsim`
**Objetivo** Abrir main.s, cambiar a Simulación y ejecutar el archivo.
**Requisitos** QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
    movs r0, #4
    lsls r0, r0, #2
stop:
    wfi
```

```bash
python3 -m venv .venv-arm
.venv-arm/bin/python -m pip install qtarmsim==2.0.4
.venv-arm/bin/qtarmsim
# Abre main.s, entra en Simulación y ejecuta hasta WFI.
```

**Tipo de resultado** `estado`
**Resultado esperado** La simulación termina en stop con r0 = 16.
**Evidencia** Las instrucciones y los nombres de los registros se inspeccionan en la vista de simulación.

### Registros y memoria del simulador

**Clave** `inspeccion`
**Definición** La vista de registros muestra el estado de la CPU y el volcado de memoria muestra los bytes que dejan las instrucciones de carga y almacenamiento.
**Búsqueda** registros QtARMSim, volcado de memoria, Memory Dump, paso a paso, RAM
**Para recordar** Avanza hasta observar y consulta la dirección que contiene r1.

#### Relacionar r2 con cuatro bytes en RAM

**Clave** `guardar-y-leer`
**Perfil** `armv6m-thumb`
**Entorno** `qtarmsim`
**Objetivo** Guardar 12 en una palabra y comprobar el valor que vuelve a un registro.
**Requisitos** QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
    ldr r1, =dato
    movs r0, #12
    str r0, [r1]
    ldr r2, [r1]
observar:
    wfi
    .ltorg

.data
.balign 4
dato:
    .word 0
```

```bash
qtarmsim
# Abre main.s, entra en Simulación y ejecuta hasta WFI.
```

**Tipo de resultado** `estado`
**Resultado esperado** En observar, r2 vale 12. En la dirección indicada por r1 aparecen los bytes 0c 00 00 00.
**Evidencia** La etiqueta dato deja que el ensamblador del simulador resuelva la región de datos.

### Firmware y sus funciones

**Clave** `firmware`
**Definición** El firmware de ARMSim contiene rutinas que un programa llama con BL. Sus nombres y parámetros forman parte del entorno del simulador.
**Búsqueda** firmware QtARMSim, ROM, printInt, BL, firmware docente
**Para recordar** Para printInt, el firmware documenta columna en r0, fila en r1 y entero en r2.

#### Mostrar un entero con printInt

**Clave** `llamar-printint`
**Perfil** `armv6m-thumb`
**Entorno** `qtarmsim`
**Objetivo** Usar una rutina del firmware para escribir un entero en la primera posición.
**Requisitos** QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
    movs r0, #0
    movs r1, #0
    movs r2, #42
    bl printInt
stop:
    wfi
```

```bash
qtarmsim
# Abre main.s, entra en Simulación y ejecuta hasta WFI.
```

**Tipo de resultado** `salida`
**Resultado esperado** El LCD virtual muestra 42 al inicio de la primera fila.
**Evidencia** La referencia a printInt se resuelve al cargar el firmware de QtARMSim.

### Consola LCD virtual

**Clave** `lcd-virtual`
**Definición** El panel LCD Display representa la salida de texto del firmware de ARMSim. printString acepta coordenadas y la dirección de una cadena ASCIIZ.
**Búsqueda** lcd virtual qtarmsim, lcd display, printString, firmware, ASCIIZ, fila, columna
**Para recordar** Las coordenadas empiezan en cero. Pasa la columna en r0, la fila en r1 y el puntero a la cadena en r2.

#### Escribir ARM en la segunda fila del LCD

**Clave** `texto-en-coordenadas`
**Perfil** `armv6m-thumb`
**Entorno** `qtarmsim`
**Objetivo** Ver el efecto de columna 3 y fila 1 en el panel LCD Display.
**Requisitos** QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
    movs r0, #3
    movs r1, #1
    ldr r2, =mensaje
    bl printString
stop:
    wfi
    .ltorg

.data
mensaje:
    .asciz "ARM"
```

```bash
qtarmsim
# Abre main.s, entra en Simulación y ejecuta hasta WFI.
```

**Tipo de resultado** `salida`
**Resultado esperado** ARM comienza en la cuarta columna de la segunda fila del LCD virtual.
**Evidencia** El resultado se observa en el panel LCD Display. La cadena acaba en un byte cero.

### División asistida por firmware

**Clave** `division-firmware`
**Definición** La rutina sdivide del firmware implementa la división entera con signo mediante software en el perfil Cortex-M0.
**Búsqueda** sdivide, división firmware, cociente, residuo, Cortex-M0, QtARMSim
**Para recordar** Carga dividendo y divisor en r0 y r1. Al volver de la llamada, r0 contiene el cociente y r1 el resto.

#### Consultar cociente y resto

**Clave** `dividir-49-entre-4`
**Perfil** `armv6m-thumb`
**Entorno** `qtarmsim`
**Objetivo** Llamar a sdivide con operandos positivos y observar ambos registros antes de reutilizarlos.
**Requisitos** QtARMSim 2.0.4 con el backend integrado y ensamblador Thumb
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
    movs r0, #49
    movs r1, #4
    bl sdivide
observar:
    wfi
```

```bash
qtarmsim
# Abre main.s, entra en Simulación y ejecuta hasta WFI.
```

**Tipo de resultado** `estado`
**Resultado esperado** r0 vale 12 y r1 vale 1 en observar. El divisor del ejemplo es 4.
**Evidencia** El libro de QtARMSim documenta los registros de la rutina sdivide en el apéndice C.

### Diferencias con GNU y hardware

**Clave** `compatibilidad`
**Definición** Un objeto Thumb puede contener referencias a símbolos que el entorno de destino debe resolver. Las funciones del firmware pertenecen a la instalación que las carga.
**Búsqueda** QtARMSim GNU as, firmware símbolo externo, printString undefined, enlace Thumb, hardware
**Para recordar** Lee los símbolos sin resolver antes de elegir un firmware o una placa para el enlace.

#### Inspeccionar una referencia al firmware en GNU

**Clave** `inspeccionar-printstring`
**Perfil** `armv6m-thumb`
**Entorno** `qtarmsim`
**Objetivo** Ensamblar el objeto Thumb, consultar su símbolo externo e intentar un enlace sin el firmware.
**Requisitos** GNU Binutils de arm-none-eabi
**Archivo** `main.s`

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global _start
.thumb_func
_start:
    movs r0, #0
    movs r1, #0
    ldr r2, =aviso
    bl printString
stop:
    wfi
    .ltorg

.data
aviso:
    .asciz "Listo"
```

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o main.o main.s &&
  arm-none-eabi-nm -u main.o &&
  arm-none-eabi-ld -e _start -o main main.o
```

**Tipo de resultado** `error-enlace`
**Resultado esperado** nm muestra U printString. El enlace con ld informa que printString sigue sin resolver.
**Evidencia** El objeto se inspecciona sin cargarlo en el simulador. La ausencia de la rutina se comprueba con el resultado del enlazador.

## Linux ARM EABI

**Clave** `linux-arm`

### Definición

**Clave** `definicion`
**Definición** Linux ARM EABI define el contrato de entrada al kernel para un proceso de 32 bits. Un ELF ARMv6 se puede arrancar con QEMU user-mode en un anfitrión Linux.
**Búsqueda** Linux ARM EABI, ELF32 ARM, QEMU user-mode, kernel, ARMv6
**Para recordar** Para salir con la ABI ARM EABI coloca el número 1 en r7 y el estado en r0.

#### Terminar un proceso A32

**Clave** `terminar-con-estado-cero`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Ensamblar, enlazar y arrancar un ELF que solicita la terminación del proceso.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    mov r0, #0
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  qemu-arm -cpu arm1176 ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado 0 y stdout vacío.
**Estado Linux** 0
**Evidencia** El estado de la receta se comprueba en un proceso ejecutado con QEMU.

### _start frente a main

**Clave** `entrada`
**Definición** El cargador transfiere el control a la dirección de entrada del ELF. En un programa con libc, el arranque del runtime llama a main y se encarga de terminar el proceso.
**Búsqueda** _start main ARM, punto de entrada ELF, runtime C, ld -e _start, CRT
**Para recordar** Declara _start como símbolo global cuando el propio ASM gestione la terminación.

#### Elegir _start como punto de entrada

**Clave** `enlazar-con-entrada-explicita`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Enlazar con ld -e _start y terminar mediante la syscall exit.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    mov r0, #7
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El ELF arranca en _start y termina con estado 7.
**Estado Linux** 7
**Evidencia** La receta fija el punto de entrada en el enlazador. La ficha de libc muestra un main invocado por el runtime.

### SVC y ABI de syscall

**Clave** `svc`
**Definición** En Linux ARM EABI, SVC #0 invoca la syscall cuyo número va en r7. La ABI usa r0–r6 para los argumentos y r0 para el retorno cuando existe.
**Búsqueda** SVC #0 ARM Linux, número syscall r7, getpid, r0 EABI
**Para recordar** El ABI de subrutinas AAPCS32 documenta otro contrato de registros. Para la syscall getpid, r7 vale 20.

#### Comprobar un resultado positivo de getpid

**Clave** `comprobar-getpid`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Pedir el PID y convertir el resultado real en un estado de prueba reproducible.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    mov r7, #20
    svc #0
    cmp r0, #0
    movgt r0, #0
    movle r0, #1
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  qemu-arm -cpu arm1176 ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** getpid devuelve un PID positivo. El programa termina con estado 0.
**Estado Linux** 0
**Evidencia** El oráculo comprueba el signo del retorno. El PID depende del proceso.

### exit

**Clave** `exit`
**Definición** La syscall exit termina el hilo actual. Los programas de una sola hebra como este terminan su proceso al invocarla con el estado en r0.
**Búsqueda** salida estado exit ARM Linux, r7 1, exit status, código de retorno
**Para recordar** Lee $? inmediatamente después de ejecutar el programa en el shell.

#### Entregar el estado 37 al shell

**Clave** `devolver-37`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Distinguir el estado de salida de los bytes de salida estándar.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    mov r0, #37
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado 37. El programa deja stdout vacío.
**Estado Linux** 37
**Evidencia** La línea Estado la imprime el shell de la receta.

### write

**Clave** `write`
**Definición** La syscall write recibe descriptor, dirección y longitud de un búfer. Puede devolver menos bytes de los solicitados. Su retorno permite avanzar el cursor del búfer.
**Búsqueda** write ARM, stdout, r7 4, escritura parcial, EINTR, descriptor 1
**Para recordar** En ARM EABI usa r0 para el descriptor, r1 para el búfer y r2 para el número de bytes.

#### Escribir todos los bytes del mensaje

**Clave** `escribir-el-mensaje-completo`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Reintentar EINTR y avanzar la dirección y los bytes pendientes tras una escritura parcial.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    ldr r4, =mensaje
    mov r5, #longitud
.Lescribir:
    mov r0, #1
    mov r1, r4
    mov r2, r5
    mov r7, #4
    svc #0
    cmn r0, #4
    beq .Lescribir
    cmp r0, #0
    ble .Lerror
    add r4, r4, r0
    subs r5, r5, r0
    bne .Lescribir
    mov r0, #0
    b .Lsalir
.Lerror:
    mov r0, #1
.Lsalir:
    mov r7, #1
    svc #0

.section .rodata
mensaje:
    .ascii "ARM EABI\n"
.equ longitud, .-mensaje

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  qemu-arm -cpu arm1176 ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** stdout contiene ARM EABI seguido de un salto de línea. Estado 0.
**Estado Linux** 0
**Salida Linux** "ARM EABI\n"
**Evidencia** La longitud se calcula a partir de las etiquetas y cuenta el salto de línea.

### read

**Clave** `read`
**Definición** La syscall read escribe en un búfer hasta el máximo solicitado. Devuelve la cantidad leída, cero al alcanzar EOF, o un error negativo.
**Búsqueda** linux arm read eof, stdin r7 3, bytes leídos, descriptor 0, búfer
**Para recordar** Tras read, usa el número devuelto como longitud de escritura. Una cadena C requeriría reservar espacio para un terminador.

#### Leer hasta ocho bytes y devolverlos

**Clave** `leer-y-escribir`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Alimentar stdin con ARM y un salto de línea. En EOF termina con éxito y salida vacía.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    ldr r4, =buffer
.Lleer:
    mov r0, #0
    mov r1, r4
    mov r2, #8
    mov r7, #3
    svc #0
    cmn r0, #4
    beq .Lleer
    cmp r0, #0
    beq .Lcorrecto
    blt .Lerror
    mov r5, r0
.Lescribir:
    mov r0, #1
    mov r1, r4
    mov r2, r5
    mov r7, #4
    svc #0
    cmn r0, #4
    beq .Lescribir
    cmp r0, #0
    ble .Lerror
    add r4, r4, r0
    subs r5, r5, r0
    bne .Lescribir
.Lcorrecto:
    mov r0, #0
    b .Lsalir
.Lerror:
    mov r0, #1
.Lsalir:
    mov r7, #1
    svc #0

.bss
.balign 4
buffer:
    .space 8

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  printf 'ARM\n' | qemu-arm -cpu arm1176 ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Con ARM y un salto de línea en stdin, stdout devuelve los mismos cuatro bytes y el estado es 0. Con EOF inmediato, stdout es vacío y el estado es 0.
**Estado Linux** 0
**Entrada Linux** "ARM\n"
**Salida Linux** "ARM\n"
**Evidencia** La prueba entrega los bytes declarados en Entrada Linux y comprueba EOF y el límite de ocho bytes.

### libc y printf

**Clave** `libc`
**Definición** El driver GCC puede enlazar un main en ensamblador con el runtime y la libc. La llamada a printf sigue AAPCS32 y el runtime vacía stdout al salir de main.
**Búsqueda** printf ARM libc, AAPCS32, GCC cruzado, glibc armel, main, -static
**Para recordar** Usa una pila alineada a ocho bytes en la llamada y conserva LR si main va a retornar.

#### Imprimir un entero desde main

**Clave** `imprimir-42-desde-main`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Pasar el formato y el entero a printf y retornar cero al runtime de C.
**Requisitos** GCC cruzado arm-linux-gnueabi, libc armel con archivos de desarrollo y QEMU user-mode
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global main
.type main, %function
main:
    push {r4, lr}
    ldr r0, =formato
    mov r1, #42
    bl printf
    mov r0, #0
    pop {r4, pc}

.section .rodata
formato:
    .asciz "Valor: %d\n"

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-gcc -static -no-pie -mcpu=arm1176jzf-s -marm -mfloat-abi=soft -o main main.s &&
  qemu-arm -cpu arm1176 ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** stdout contiene Valor: 42 seguido de un salto de línea. Estado 0.
**Estado Linux** 0
**Salida Linux** "Valor: 42\n"
**Evidencia** El enlace necesita una libc EABI soft-float compatible con ARMv6. Para esta prueba se usa la libc cruzada armel.

### Errores y retorno

**Clave** `errores`
**Definición** Una syscall cruda devuelve un valor negativo de error en r0. Un envoltorio de libc puede convertir ese retorno a −1 y actualizar errno.
**Búsqueda** errno ARM EABI, EBADF, retorno negativo en r0, read fd -1
**Para recordar** Comprueba errores antes de interpretar el valor de r0 como una cantidad de bytes.

#### Detectar EBADF tras una lectura

**Clave** `comprobar-ebadf`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Usar el descriptor inválido −1 y comprobar el valor concreto devuelto por Linux.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    mvn r0, #0
    ldr r1, =buffer
    mov r2, #1
    mov r7, #3
    svc #0
    cmn r0, #9
    moveq r0, #0
    movne r0, #1
    mov r7, #1
    svc #0

.bss
buffer:
    .space 1

.section .note.GNU-stack,"",%progbits
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  qemu-arm -cpu arm1176 ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** r0 contiene −9 inmediatamente después de read. Estado 0 tras validar EBADF.
**Estado Linux** 0
**Evidencia** El programa traduce −EBADF al estado 0. Un retorno distinto termina con estado 1.

### QEMU user-mode

**Clave** `qemu`
**Definición** qemu-arm ejecuta un proceso ELF de 32 bits y traduce sus syscalls al anfitrión. La opción -cpu arm1176 fija el modelo que usa esta receta.
**Búsqueda** qemu arm user-mode, ELF ARMv6, qemu-arm -cpu arm1176, QEMU_STRACE, syscall
**Para recordar** Para seguir las syscalls usa QEMU_STRACE=1 en la misma ejecución. El trazado va a stderr.

#### Ejecutar una suma en ARM1176

**Clave** `ejecutar-elf-arm1176`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Registrar la versión de QEMU, ejecutar el ELF y comprobar el estado sin usar una imagen de placa.
**Requisitos** GNU Binutils de arm-linux-gnueabi y QEMU user-mode en Linux
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global _start
.type _start, %function
_start:
    mov r0, #7
    add r0, r0, #5
    mov r7, #1
    svc #0

.section .note.GNU-stack,"",%progbits
```

```bash
qemu-arm --version
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La suma produce estado 12. El programa deja stdout vacío.
**Estado Linux** 12
**Evidencia** qemu-arm --version permite registrar el emulador que ejecutó la receta.

## AArch64: registros e instrucciones

**Clave** `aarch64`

### Definición

**Clave** `definicion`
**Definición** AArch64 es el estado de ejecución de 64 bits de la arquitectura Arm. Su conjunto de instrucciones es A64. ARM64 es un nombre frecuente de la plataforma en sistemas operativos y paquetes.
**Búsqueda** arm64, aarch64, a64, armv8-a, qué es arm64
**Para recordar** AArch64 es el estado. A64 es el juego de instrucciones.

#### Sumar dos enteros en A64

**Clave** `sumar-en-a64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Relacionar una operación en X0 con el estado que devuelve un programa pequeño.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #7
    add x0, x0, #5
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El estado de salida es 12. Con el inmediato 9 es 16.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### Xn, Wn, SP y XZR/WZR

**Clave** `registros-a64`
**Definición** Los registros X0–X30 tienen 64 bits. W0–W30 son sus vistas bajas de 32 bits. Escribir W limpia la mitad alta de X. SP es el puntero de pila. XZR y WZR leen cero y descartan escrituras. La codificación 31 distingue SP de registro cero según la instrucción.
**Búsqueda** x0, w0, xzr, wzr, sp, registros de 64 bits, zero extension, arm64
**Para recordar** Una escritura a W cambia las dos mitades del registro X.

#### Limpiar los 32 bits altos al escribir W1

**Clave** `limpiar-mitad-alta`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Comparar X1 completo después de escribir W1.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    movz x1, #0xffff, lsl #48
    mov w1, #5
    mov xzr, x1
    add x1, x1, xzr
    cmp x1, #5
    cset w0, ne
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** X1 queda en 0x0000000000000005 y el estado es 0. Con movk x1, #5, X1 conserva 0xffff en los bits altos y el estado es 1.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### NZCV en A64

**Clave** `nzcv-a64`
**Definición** N indica el bit de signo del resultado, Z indica cero, C representa acarreo en suma o ausencia de préstamo en resta y V indica desbordamiento con signo. Las instrucciones que actualizan NZCV lo hacen según el ancho W o X de la operación.
**Búsqueda** nzcv a64, adds, subs, carry, overflow, flags, mrs nzcv
**Para recordar** Un mismo resultado puede tener C y V distintos.

#### Comparar acarreos y desbordamientos

**Clave** `c-v-y-nzcv`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Leer las cuatro banderas con MRS y verificar dos casos de 64 bits.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x1, #-1
    adds x2, x1, #1
    mrs x3, nzcv
    lsr x3, x3, #28
    cmp x3, #6
    cset w0, ne

    movz x1, #0x7fff, lsl #48
    movk x1, #0xffff, lsl #32
    movk x1, #0xffff, lsl #16
    movk x1, #0xffff
    adds x2, x1, #1
    mrs x3, nzcv
    lsr x3, x3, #28
    cmp x3, #9
    cinc w0, w0, ne
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La primera suma da Z y C, con NZCV = 0110. La segunda da N y V, con NZCV = 1001. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### MOVZ, MOVK, MOVN e inmediatos

**Clave** `inmediatos-a64`
**Definición** MOVZ coloca un bloque de 16 bits y pone el resto a cero. MOVK reemplaza un bloque y conserva los otros. MOVN escribe el complemento del bloque desplazado. El alias MOV se ensambla cuando la constante cabe en una codificación apropiada.
**Búsqueda** movz, movk, movn, inmediatos aarch64, constante 64 bits
**Para recordar** MOVK conserva los bloques de 16 bits que no seleccionas.

#### Construir una constante de 64 bits por partes

**Clave** `armar-constante`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Comparar el resultado de MOVZ y MOVK con una constante completa en memoria.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    movz x1, #0x1234, lsl #48
    movk x1, #0x5678
    ldr x2, =0x1234000000005678
    cmp x1, x2
    cset w0, ne
    movn x3, #0
    cmn x3, #1
    cinc w0, w0, ne
.Lsalir:
    mov x8, #93
    svc #0
.ltorg
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** X1 contiene 0x1234000000005678 y X3 contiene 0xffffffffffffffff. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### ADD, SUB, ADC y SBC

**Clave** `aritmetica-a64`
**Definición** ADD y SUB suman y restan. ADC suma el bit C. SBC calcula la resta menos (1 − C). ADDS y SUBS actualizan NZCV para poder encadenar operaciones de varias palabras.
**Búsqueda** add, sub, adc, sbc, aritmética a64, acarreo 128 bits
**Para recordar** En la resta, C = 1 significa que no hubo préstamo.

#### Propagar acarreo y préstamo entre palabras

**Clave** `propagar-carry`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Observar el bit que sale de la palabra baja usando dos operaciones de 64 bits.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x1, #-1
    adds x2, x1, #1
    adc x3, xzr, xzr
    cmp x3, #1
    cset w0, ne

    mov x1, #1
    subs x2, xzr, x1
    sbc x4, xzr, xzr
    cmn x4, #1
    cinc w0, w0, ne
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** ADC produce 1 en X3. Al restar 1 de 0, SBC produce −1 en X4. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### MUL, MADD y MSUB

**Clave** `multiplicacion-a64`
**Definición** MUL conserva la parte baja del producto para el ancho elegido. MADD suma ese producto a un acumulador y MSUB se lo resta. Para obtener la parte alta de una multiplicación de 64 bits existen SMULH y UMULH.
**Búsqueda** mul, madd, msub, multiplicación a64, acumular producto
**Para recordar** MSUB calcula acumulador menos producto.

#### Multiplicar y ajustar un acumulador

**Clave** `madd-msub`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Usar los tres mnemónicos con un resultado comprobable.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x1, #7
    mov x2, #3
    mul x3, x1, x2
    mov x4, #12
    madd x4, x1, x2, x4
    msub x0, x1, x2, x4
    cmp x3, #21
    csel x0, x0, xzr, eq
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** MUL obtiene 21, MADD obtiene 33 y MSUB devuelve 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### SDIV y UDIV

**Clave** `division-a64`
**Definición** SDIV interpreta operandos con signo y trunca hacia cero. UDIV interpreta operandos sin signo. A64 devuelve cociente cero cuando el divisor es cero. Para calcular el resto a partir del cociente se puede usar MSUB.
**Búsqueda** sdiv, udiv, división aarch64, divisor cero, resto, msub
**Para recordar** Comprueba el divisor en el programa si el cero debe ser un error.

#### Dividir un negativo y comprobar el divisor cero

**Clave** `division-y-resto`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Verificar cociente y resto con signo, además del resultado de UDIV entre cero.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x1, #-37
    mov x2, #3
    sdiv x3, x1, x2
    msub x4, x3, x2, x1
    cmn x3, #12
    cset w0, ne
    cmn x4, #1
    cinc w0, w0, ne
    udiv x5, x2, xzr
    cmp x5, #0
    cinc w0, w0, ne
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** −37 entre 3 da cociente −12 y resto −1. UDIV entre cero deja X5 en 0. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### AND, ORR, EOR y ANDS

**Clave** `logica-a64`
**Definición** AND filtra bits, ORR los activa y EOR los alterna. ANDS también escribe NZCV. TST es el alias de ANDS que descarta el resultado y conserva las banderas.
**Búsqueda** and, orr, eor, ands, tst, máscara a64
**Para recordar** Si solo importa comprobar una máscara, usa TST.

#### Componer y probar una máscara

**Clave** `componer-mascara`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Seleccionar, activar y alternar bits antes de comprobar el resultado.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x1, #0x33
    and x2, x1, #0xf
    orr x2, x2, #0x8
    eor x2, x2, #0x7
    ands xzr, x2, #0x4
    csel x0, x2, xzr, ne
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La máscara toma los valores 3, 11 y 12. ANDS detecta activo el bit 2 y la salida es 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### LSL, LSR, ASR y ROR

**Clave** `desplazamientos-a64`
**Definición** LSL desplaza hacia la izquierda. LSR desplaza a la derecha e inserta ceros. ASR desplaza a la derecha y replica el bit de signo. ROR gira a la derecha sin perder los bits que salen por el extremo.
**Búsqueda** lsl, lsr, asr, ror, desplazamiento lógico, desplazamiento aritmético
**Para recordar** La diferencia entre LSR y ASR se ve con un número negativo.

#### Desplazar el mismo patrón con y sin signo

**Clave** `distinguir-lsr-asr`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Comparar el desplazamiento de −8 y recuperar 12 después de una rotación.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x1, #-8
    lsr x2, x1, #1
    asr x3, x1, #1
    tbnz x2, #63, .Lerror
    cmn x3, #4
    b.ne .Lerror
    mov x1, #3
    lsl x2, x1, #3
    ror x0, x2, #1
    b .Lsalir
.Lerror:
    mov w0, #1
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** LSR deja a cero el bit 63. ASR conserva el signo y da −4. La rotación produce 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### CSEL y sus variantes

**Clave** `csel`
**Definición** CSEL elige uno de dos registros según NZCV. CSINC, CSINV y CSNEG transforman el segundo operando cuando la condición es falsa. La lectura de banderas ocurre después de una instrucción como CMP.
**Búsqueda** csel, csinc, csinv, csneg, selección condicional, mínimo máximo
**Para recordar** CSEL selecciona valores. No cambia el flujo como un salto.

#### Elegir el máximo sin saltar

**Clave** `seleccionar-maximo`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Seleccionar entre 7 y 12 mediante una comparación con signo.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x1, #7
    mov x2, #12
    cmp x1, x2
    csel x0, x2, x1, lt
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La comparación activa LT y CSEL elige 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### B.cond, CBZ/CBNZ y TBZ/TBNZ

**Clave** `saltos-a64`
**Definición** B.cond consulta NZCV. CBZ y CBNZ comparan un registro con cero sin actualizar banderas. TBZ y TBNZ examinan el bit que se indica como inmediato, también sin modificar NZCV.
**Búsqueda** b.eq, b.ne, b.cond, cbz, cbnz, tbz, tbnz, salto condicional a64
**Para recordar** B.EQ depende de Z. CBZ examina directamente el registro.

#### Elegir una ruta comprobando cero y bits

**Clave** `saltar-con-beq`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Aplicar las tres formas de salto en un recorrido con una única salida válida.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov w1, #0
    cmp w1, #0
    b.eq .Ldatos
    b .Lerror
.Ldatos:
    mov w0, #12
    cbz w0, .Lerror
    tbz w0, #2, .Lerror
    tbnz w0, #3, .Lsalir
.Lerror:
    mov w0, #1
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** B.EQ toma la ruta de datos. Los bits 2 y 3 están activos en 12 y se conserva ese valor al salir.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

## AArch64: memoria y ABI

**Clave** `aapcs64`

### Definición

**Clave** `definicion`
**Definición** AAPCS64 define cómo se pasan los argumentos, cómo se devuelve un resultado y qué estado conserva cada función. Un ensamblador y un compilador de C pueden intercambiar llamadas si respetan ese contrato.
**Búsqueda** aapcs64, abi arm64, convenio de llamada, argumentos x0, retorno x0
**Para recordar** La ABI es el contrato entre quien llama y quien implementa una función.

#### Llamar a una función hoja

**Clave** `llamar-funcion-hoja`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Pasar dos enteros en X0 y X1 y devolver la suma en X0.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #7
    mov x1, #5
    bl sumar
.Lsalir:
    mov x8, #93
    svc #0
sumar:
    add x0, x0, x1
    ret
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La función devuelve 12 en X0 y Linux observa el estado 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### LDR y STR por ancho

**Clave** `cargas-a64`
**Definición** LDR y STR transfieren 64 bits con un registro X y 32 bits con un registro W. LDRB/STRB y LDRH/STRH transfieren un byte o dos, respectivamente. El desplazamiento inmediato escalado de una carga depende del ancho.
**Búsqueda** ldr x, ldr w, str x, str w, ldrb, strb, tamaño de operandos
**Para recordar** El ancho de STR indica cuántos bytes cambian en memoria.

#### Cambiar la mitad baja de una palabra de 64 bits

**Clave** `almacenar-palabra-w`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Almacenar 32 bits y verificar la palabra completa antes y después.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adrp x1, dato
    add x1, x1, :lo12:dato
    ldr x2, [x1]
    ldr x3, =0x1122334455667788
    cmp x2, x3
    cset w0, ne
    mov w2, #12
    str w2, [x1]
    ldr x2, [x1]
    ldr x3, =0x112233440000000c
    cmp x2, x3
    cinc w0, w0, ne
.Lsalir:
    mov x8, #93
    svc #0
.ltorg
.data
.balign 8
dato: .xword 0x1122334455667788
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** STR W2 cambia los cuatro bytes bajos. LDR de 64 bits recupera 0x112233440000000c. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### LDRSW y extensiones

**Clave** `extension-a64`
**Definición** LDRSW lee 32 bits y extiende su signo a 64 bits. LDR con un destino W pone a cero la mitad alta de su registro X. SXTW y UXTW permiten escoger la extensión de un valor que ya está en un registro.
**Búsqueda** ldrsw, sxtw, uxtw, extensión de signo, extensión con ceros
**Para recordar** El mismo patrón de 32 bits puede representar un negativo o un entero positivo.

#### Leer −3 con signo y con extensión por cero

**Clave** `comparar-extension-de-signo`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Comparar la carga desde memoria con la extensión explícita de un registro W.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adrp x1, dato
    add x1, x1, :lo12:dato
    ldrsw x2, [x1]
    ldr w3, [x1]
    sxtw x4, w3
    uxtw x5, w3
    cmn x2, #3
    cset w0, ne
    cmp x2, x4
    cinc w0, w0, ne
    ldr x6, =0x00000000fffffffd
    cmp x5, x6
    cinc w0, w0, ne
.Lsalir:
    mov x8, #93
    svc #0
.ltorg
.section .rodata
.balign 4
dato: .word -3
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** X2 y X4 contienen −3. X5 contiene 4294967293. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### ADR y ADRP

**Clave** `adrp`
**Definición** ADR calcula una dirección relativa al PC y alcanza aproximadamente un MiB alrededor de la instrucción. ADRP calcula la base de una página de 4 KiB relativa a la página del PC. ADD con :lo12 incorpora los bits bajos del símbolo que resuelve el enlazador.
**Búsqueda** adrp, adr, lo12, página 4096, relocaciones aarch64
**Para recordar** ADRP aporta la página. ADD aporta el desplazamiento dentro de ella.

#### Cargar una palabra en otra sección

**Clave** `enlazar-pagina-y-desplazamiento`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Observar las reubicaciones de ADRP y ADD antes de ejecutar el ELF.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adr x3, .Lsalir
    adrp x1, dato
    add x1, x1, :lo12:dato
    ldr x0, [x1]
.Lsalir:
    mov x8, #93
    svc #0
.data
.balign 4096
.skip 16
dato: .xword 12
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-readelf -rW main.o &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El objeto contiene reubicaciones de página y de los 12 bits bajos. La carga enlazada devuelve 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### LDP y STP

**Clave** `pares`
**Definición** LDP y STP cargan y almacenan dos registros contiguos en memoria. Dos registros X ocupan 16 bytes. La actualización previa ajusta SP antes del acceso. La actualización posterior lo ajusta después.
**Búsqueda** ldp, stp, pares de registros, pre index, post index, pila arm64
**Para recordar** Una pareja X ocupa 16 bytes y permite conservar la alineación de SP.

#### Guardar y recuperar una pareja en la pila

**Clave** `guardar-dos-registros`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Observar el efecto de la actualización previa y posterior en SP.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x3, sp
    mov x0, #7
    mov x1, #5
    stp x0, x1, [sp, #-16]!
    mov x0, #0
    mov x1, #0
    ldp x0, x1, [sp], #16
    add x0, x0, x1
    cmp sp, x3
    csel x0, x0, xzr, eq
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** LDP restaura los dos valores y deja SP en su posición anterior. El estado de salida es 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### BL, BLR y RET

**Clave** `llamadas-a64`
**Definición** BL llama a una etiqueta y BLR llama a una dirección que se encuentra en un registro. Ambos escriben la dirección de retorno en X30. RET usa X30 por defecto. Una función que realiza otra llamada guarda su propio retorno si lo necesita después.
**Búsqueda** bl, blr, ret, x30, lr, función hoja, función anidada
**Para recordar** Guarda X30 antes de una llamada anidada si después vas a usar RET.

#### Encadenar una llamada directa y una indirecta

**Clave** `llamadas-anidadas-a64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Verificar el retorno al recuperar X30 de la pila.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #7
    mov x1, #5
    bl envoltura
.Lsalir:
    mov x8, #93
    svc #0
envoltura:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    adr x3, sumar
    blr x3
    ldp x29, x30, [sp], #16
    ret
sumar:
    add x0, x0, x1
    ret
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La llamada indirecta devuelve 12 y ambas funciones regresan a sus destinos.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### Argumentos y retorno AAPCS64

**Clave** `argumentos-a64`
**Definición** AAPCS64 usa X0–X7 para los primeros argumentos enteros de una función simple y X0 para devolver un entero de hasta 64 bits. Un noveno entero de 64 bits va en la pila en este caso. El tamaño y la clase del parámetro afectan el paso de agregados y valores de punto flotante.
**Búsqueda** x0 x7, noveno argumento, parámetros pila, retorno aapcs64
**Para recordar** Para nueve enteros de 64 bits, el noveno empieza en SP en la entrada de la función.

#### Leer el noveno argumento desde SP

**Clave** `noveno-argumento-en-pila`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Sumar el primero, el octavo y el noveno argumento.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #4
    mov x1, #0
    mov x2, #0
    mov x3, #0
    mov x4, #0
    mov x5, #0
    mov x6, #0
    mov x7, #3
    mov x9, #5
    sub sp, sp, #16
    str x9, [sp]
    bl seleccionar
    add sp, sp, #16
.Lsalir:
    mov x8, #93
    svc #0
seleccionar:
    ldr x9, [sp]
    add x0, x0, x7
    add x0, x0, x9
    ret
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El noveno argumento vale 5. La función devuelve 4 + 3 + 5 = 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### Registros preservados

**Clave** `preservacion-a64`
**Definición** AAPCS64 exige preservar los 64 bits de X19–X29 y el valor de SP. Los registros para argumentos y temporales tienen reglas distintas. X18 está reservado cuando la plataforma lo requiere.
**Búsqueda** callee saved, caller saved, x19 x29, x18, preservar 64 bits, aapcs64
**Para recordar** Recupera X19 completo si lo modificas, aunque tu cálculo use W19.

#### Preservar ambas mitades de X19

**Clave** `preservar-x19-completo`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Detectar un error que conserve solo los 32 bits bajos.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    ldr x19, =0x1234567800000015
    bl modificar
    ldr x1, =0x1234567800000015
    cmp x19, x1
    cset w0, ne
.Lsalir:
    mov x8, #93
    svc #0
modificar:
    stp x19, x30, [sp, #-16]!
    mov w19, #5
    ldp x19, x30, [sp], #16
    ret
.ltorg
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El X19 del llamador conserva 0x1234567800000015 y el estado es 0. Si después de LDP se añade mov w19, w19, el estado es 1.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### Pila y alineación de 16 bytes

**Clave** `pila-a64`
**Definición** AAPCS64 exige que SP esté alineado a 16 bytes en una interfaz pública y cuando la memoria se direcciona mediante SP. Se reserva espacio por múltiplos de 16 y se devuelve exactamente el espacio reservado antes de retornar.
**Búsqueda** sp alineado 16, stack align, marco aarch64, pila aapcs64
**Para recordar** Conserva SP al regresar y verifica SP mod 16 en cada llamada.

#### Comprobar SP antes y después de una llamada

**Clave** `comprobar-marco-alineado`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Verificar la alineación y el balance sin leer memoria con un SP desalineado.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x10, sp
    sub sp, sp, #16
    bl comprobar
    add sp, sp, #16
    cmp sp, x10
    mov sp, x10
    cinc w0, w0, ne
.Lsalir:
    mov x8, #93
    svc #0
comprobar:
    mov x9, sp
    tst x9, #15
    cset w0, ne
    ret
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** SP queda alineado dentro de la subrutina y el llamador recupera su valor inicial. El estado es 0.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### Funciones con C

**Clave** `c-a64`
**Definición** Un prototipo de C fija el ancho y el tipo de los argumentos de una función en ASM. Con uint64_t se comparan y devuelven los 64 bits. El ensamblador exporta el símbolo que usa el enlazador.
**Búsqueda** c aarch64, interoperabilidad c asm, uint64_t, entero exacto, > 2^53, aapcs64
**Para recordar** Usa uint64_t en la declaración si la función recibe y devuelve un entero sin signo de 64 bits.

#### Devolver y mostrar un entero mayor que 2^53

**Clave** `maximo-uint64-exacto`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Elegir un uint64_t en ASM y formatear sus dígitos en C.
**Requisitos** GCC y GNU Binutils cruzados para Linux AArch64 y QEMU user-mode. La receta no enlaza libc
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    bl main
    mov x8, #93
    svc #0

.global escribir
.type escribir, %function
escribir:
    uxtw x2, w1
    mov x1, x0
    mov w0, #1
    mov x8, #64
    svc #0
    ret
.size escribir, .-escribir
.section .note.GNU-stack,"",%progbits
```

```asm maximo.s
.arch armv8-a
.text
.global maximo_u64
.type maximo_u64, %function
maximo_u64:
    cmp x0, x1
    csel x0, x0, x1, hs
    ret
.size maximo_u64, .-maximo_u64
.section .note.GNU-stack,"",%progbits
```

```c main.c
#include <stdint.h>

extern uint64_t maximo_u64(uint64_t a, uint64_t b);
extern int escribir(const char *s, uint32_t n);

int main(void) {
    const uint64_t esperado = UINT64_C(9007199254741005);
    uint64_t valor = maximo_u64(UINT64_C(9007199254740999), esperado);
    if (valor != esperado)
        return 1;

    char buffer[21];
    uint32_t inicio = sizeof buffer - 1;
    buffer[inicio] = '\n';
    do {
        buffer[--inicio] = '0' + (valor % 10);
        valor /= 10;
    } while (valor);

    uint32_t longitud = sizeof buffer - inicio;
    return escribir(buffer + inicio, longitud) == longitud ? 0 : 2;
}
```

```bash
aarch64-linux-gnu-gcc -march=armv8-a -nostdlib -static -no-pie -ffreestanding -fno-builtin -fno-stack-protector -Wl,-e,_start -o main main.s maximo.s main.c &&
  qemu-aarch64 -cpu cortex-a53 ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** La salida es 9007199254741005 y el estado es 0. Los dígitos se calculan a partir de X0.
**Estado Linux** 0
**Salida Linux** "9007199254741005\n"
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

## Linux AArch64

**Clave** `linux-aarch64`

### Definición

**Clave** `definicion`
**Definición** Linux AArch64 ejecuta programas ELF de 64 bits. El enlazador fija el punto de entrada _start. En una aplicación con libc, el entorno de arranque llama a main y prepara servicios como la salida formateada.
**Búsqueda** arm64 linux, linux aarch64, _start, main, elf arm64, a64 syscall
**Para recordar** El proceso empieza en la dirección de entrada del ELF.

#### Salir desde _start en Linux AArch64

**Clave** `primer-proceso-elf64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Construir el programa mínimo sin libc.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov w0, #0
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Linux recibe el estado 0. El programa no escribe en stdout.
**Estado Linux** 0
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### ELF64 y herramientas cruzadas

**Clave** `elf64`
**Definición** GNU as convierte el fuente A64 en un objeto ELF64 relocatable. GNU ld enlaza los objetos y fija una dirección de entrada en el ejecutable. Con readelf se puede verificar la clase ELF64 y la máquina AArch64.
**Búsqueda** elf64 arm64, aarch64-linux-gnu-as, aarch64-linux-gnu-ld, readelf, objdump
**Para recordar** Comprueba clase, máquina y punto de entrada con readelf -h.

#### Inspeccionar el objeto y el ejecutable AArch64

**Clave** `inspeccionar-dos-elf64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Verificar que las dos etapas producen ELF64 de tipo distinto.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #12
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  aarch64-linux-gnu-readelf -h main.o main &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** main.o es ELF64 REL y main es ELF64 EXEC. Ambos indican AArch64. El ejecutable termina con estado 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### SVC y registros de syscall

**Clave** `svc-a64`
**Definición** Linux AArch64 recibe el número de syscall en X8, los argumentos en X0–X5 y el retorno en X0. SVC #0 entra al kernel. Una llamada directa puede devolver un código de error negativo, mientras que la interfaz de libc se encarga de errno.
**Búsqueda** svc #0, x8, x0 x5, syscall arm64, número de syscall, errno
**Para recordar** X8 contiene el número de syscall. Los argumentos empiezan en X0.

#### Comprobar el retorno de write antes de salir

**Clave** `observar-retorno-svc`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Escribir A64 seguido de un salto de línea y verificar cuántos bytes devolvió Linux.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov w0, #1
    adr x1, mensaje
    mov x2, #4
    mov x8, #64
    svc #0
    cmp x0, #4
    cset w0, ne
.Lsalir:
    mov x8, #93
    svc #0
mensaje: .ascii "A64\n"
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `salida`
**Resultado esperado** write devuelve 4 en X0. En stdout aparece A64 y el estado final es 0.
**Estado Linux** 0
**Salida Linux** "A64\n"
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### exit en AArch64

**Clave** `exit-a64`
**Definición** En Linux AArch64, la syscall exit tiene número 93 y usa X0 para el estado. La shell observa los ocho bits bajos del estado de un proceso finalizado normalmente. Para comprobar registros de 64 bits hay que comparar el valor dentro del proceso o escribir sus dígitos.
**Búsqueda** exit 93, x8 93, estado de salida 8 bits, status linux aarch64
**Para recordar** El estado de salida informa un byte. Un registro X conserva 64 bits.

#### Cambiar el inmediato y observar el estado

**Clave** `editar-suma-linux-a64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Usar exit de Linux AArch64 para comprobar una suma pequeña.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #7
    add x0, x0, #5
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El estado es 12. Cambia 5 por 9 para obtener 16.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### write en AArch64

**Clave** `write-a64`
**Definición** write, número 64, toma un descriptor en X0, una dirección en X1 y la longitud en bytes en X2. Devuelve la cantidad escrita o un error. La dirección señala memoria a través del puntero y los datos pueden contener bytes cero.
**Búsqueda** write 64, linux aarch64 stdout, x0 descriptor, x1 buffer, x2 length
**Para recordar** Escribe la longitud en bytes y comprueba el retorno de la syscall.

#### Escribir una cadena sin libc

**Clave** `escribir-arm64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Obtener la longitud por diferencia de etiquetas y verificar la escritura.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov w0, #1
    adr x1, mensaje
    mov x2, #mensaje_fin-mensaje
    mov x8, #64
    svc #0
    cmp x0, x2
    cset w0, ne
.Lsalir:
    mov x8, #93
    svc #0
mensaje: .ascii "ARM64\n"
mensaje_fin:
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `salida`
**Resultado esperado** stdout contiene ARM64 y un salto de línea. El estado es 0 si se escribieron los seis bytes.
**Estado Linux** 0
**Salida Linux** "ARM64\n"
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### read en AArch64

**Clave** `read-a64`
**Definición** read, número 63, toma un descriptor, un puntero a memoria escribible y un máximo de bytes. Devuelve en X0 cuántos bytes leyó. El cero indica fin de entrada y un valor negativo indica error.
**Búsqueda** read 63, stdin, eof, ingreso linux aarch64, buffer 8 bytes
**Para recordar** Usa la cantidad leída al escribir el buffer. read no añade un terminador.

#### Copiar a stdout hasta ocho bytes de stdin

**Clave** `leer-ocho-bytes`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Leer una vez y escribir solo los bytes que entregó la syscall.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov w0, #0
    adrp x1, buffer
    add x1, x1, :lo12:buffer
    mov x2, #8
    mov x8, #63
    svc #0
    cmp x0, #0
    b.lt .Lerror
    cbz x0, .Lsalir

    mov x2, x0
    mov w0, #1
    mov x8, #64
    svc #0
    cmp x0, x2
    cset w0, ne
    b .Lsalir
.Lerror:
    mov w0, #1
.Lsalir:
    mov x8, #93
    svc #0
.bss
.balign 8
buffer: .skip 8
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  printf 'ARM64\n' | qemu-aarch64 -cpu cortex-a53 ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Con entrada ARM64 seguida de salto de línea se escriben esos seis bytes y el estado es 0. Con EOF inmediato, stdout es vacío. Con diez bytes disponibles se copian los primeros ocho.
**Estado Linux** 0
**Salida Linux** "ARM64\n"
**Entrada Linux** "ARM64\n"
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### QEMU AArch64

**Clave** `qemu-a64`
**Definición** QEMU en modo usuario ejecuta un proceso Linux compilado para AArch64 sobre un host Linux. Traduce las instrucciones del programa y sus interacciones con el sistema. El modelo de CPU elegido afecta las instrucciones disponibles.
**Búsqueda** qemu-aarch64, cortex-a53, qemu user mode, emular linux arm64, qemu -strace
**Para recordar** Ejecuta el ELF64 con qemu-aarch64 y selecciona una CPU compatible.

#### Rastrear la salida de un proceso AArch64

**Clave** `rastrear-exit-aarch64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Ver la llamada exit y el estado observado por la shell.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #12
.Lsalir:
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 -strace ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El rastreo en stderr muestra exit(12). La shell recibe 12.
**Estado Linux** 12
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

### Proyecto equivalente ARM32 y ARM64

**Clave** `proyecto-a64`
**Definición** El proyecto de estadísticas conserva el mismo main.c, tipos y datos que la versión ARM32. En ARM64 cambian los registros del convenio, la alineación de la pila, las instrucciones de comparación y las syscalls de arranque y salida.
**Búsqueda** estadísticas arm64, proyecto aarch64, asm+c aapcs64, vector 12, make test, verificar abi
**Para recordar** Conserva la interfaz de C y cambia la implementación de las funciones y el arranque.

#### Construir y probar la biblioteca AArch64

**Clave** `estadisticas-a64`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Comprobar normal, vacío y unitario, la interfaz de C y la preservación de registros y SP.
**Requisitos** Make, GCC y GNU Binutils cruzados para Linux AArch64 y QEMU user-mode. La receta no enlaza libc
**Archivo** `arranque.s`
**Paquete** `estadisticas-a64.zip`

```asm
.arch armv8-a
.text
.global _start
_start:
    bl main
    mov x8, #93
    svc #0

.global escribir
.type escribir, %function
escribir:
    uxtw x2, w1
    mov x1, x0
    mov w0, #1
    mov x8, #64
    svc #0
    ret
.size escribir, .-escribir
.section .note.GNU-stack,"",%progbits
```

```c main.c
#include <stddef.h>
#include <stdint.h>

extern uint32_t suma_vector(const int32_t *v, uint32_t n);
extern int minimo_vector(const int32_t *v, uint32_t n, int32_t *salida);
extern uint32_t contar_positivos(const int32_t *v, uint32_t n);
extern uint32_t contar_iguales(const int32_t *v, uint32_t n, int32_t valor);
extern int verificar_abi(const int32_t *v, uint32_t n);
extern int escribir(const char *s, uint32_t n);

int main(void) {
    static const int32_t v[] = {-3, 7, 0, -1, 7, 2};
    static const int32_t unico[] = {42};
    const uint32_t n = sizeof v / sizeof v[0];
    uint32_t suma = suma_vector(v, n);
    int32_t minimo = 99;

    if (suma != 12 || !minimo_vector(v, n, &minimo) || minimo != -3 ||
        contar_positivos(v, n) != 3 || contar_iguales(v, n, 7) != 2 ||
        contar_iguales(v, n, 5) != 0)
        return 1;

    minimo = 99;
    if (suma_vector(NULL, 0) != 0 || minimo_vector(NULL, 0, &minimo) ||
        minimo != 99 || contar_positivos(NULL, 0) != 0 ||
        contar_iguales(NULL, 0, 7) != 0)
        return 1;

    if (suma_vector(unico, 1) != 42 || !minimo_vector(unico, 1, &minimo) ||
        minimo != 42 || contar_positivos(unico, 1) != 1 || contar_iguales(unico, 1, 42) != 1)
        return 1;

    if (verificar_abi(v, n) || verificar_abi(NULL, 0))
        return 2;

    // La semilla suma dos dígitos. Formatearlos sin libc ni división.
    char salida[] = {'0', '0', '\n'};
    while (suma >= 10) {
        suma -= 10;
        ++salida[0];
    }
    salida[1] += suma;
    return escribir(salida, sizeof salida) == sizeof salida ? 0 : 3;
}
```

```asm estadisticas.s
.arch armv8-a
.text

.global suma_vector
.type suma_vector, %function
suma_vector:
    stp x19, x30, [sp, #-16]!
    mov w19, #0
    cbz w1, .Lfin_suma
.Lsumar:
    ldr w2, [x0], #4
    add w19, w19, w2
    subs w1, w1, #1
    b.ne .Lsumar
.Lfin_suma:
    mov w0, w19
    ldp x19, x30, [sp], #16
    ret
.size suma_vector, .-suma_vector

.global minimo_vector
.type minimo_vector, %function
minimo_vector:
    cbz w1, .Lvacio
    ldr w3, [x0], #4
.Lminimo:
    subs w1, w1, #1
    b.eq .Lfin_minimo
    ldr w4, [x0], #4
    cmp w4, w3
    csel w3, w4, w3, lt
    b .Lminimo
.Lfin_minimo:
    str w3, [x2]
    mov w0, #1
    ret
.Lvacio:
    mov w0, #0
    ret
.size minimo_vector, .-minimo_vector

.global contar_positivos
.type contar_positivos, %function
contar_positivos:
    mov w3, #0
    cbz w1, .Lfin_positivos
.Lpositivos:
    ldr w4, [x0], #4
    cmp w4, #0
    cinc w3, w3, gt
    subs w1, w1, #1
    b.ne .Lpositivos
.Lfin_positivos:
    mov w0, w3
    ret
.size contar_positivos, .-contar_positivos

.global contar_iguales
.type contar_iguales, %function
contar_iguales:
    mov w3, #0
    cbz w1, .Lfin_iguales
.Liguales:
    ldr w4, [x0], #4
    cmp w4, w2
    cinc w3, w3, eq
    subs w1, w1, #1
    b.ne .Liguales
.Lfin_iguales:
    mov w0, w3
    ret
.size contar_iguales, .-contar_iguales
.section .note.GNU-stack,"",%progbits
```

```asm verificar-abi.s
.arch armv8-a
.text
.global verificar_abi
.type verificar_abi, %function
verificar_abi:
    stp x29, x30, [sp, #-16]!
    stp x27, x28, [sp, #-16]!
    stp x25, x26, [sp, #-16]!
    stp x23, x24, [sp, #-16]!
    stp x21, x22, [sp, #-16]!
    stp x19, x20, [sp, #-16]!

    mov x3, sp
    tst x3, #15
    b.ne .Lfallo
    // Arnés monohilo: conserva SP fuera de la pila probada.
    adrp x2, sp_guardado
    str x3, [x2, :lo12:sp_guardado]
    movz x19, #0x1234, lsl #48
    movk x19, #21
    mov x20, #22
    mov x21, #23
    mov x22, #24
    mov x23, #25
    mov x24, #26
    mov x25, #27
    mov x26, #28
    mov x27, #29
    mov x28, #30
    mov x29, #31
    bl suma_vector
    adrp x2, sp_guardado
    ldr x3, [x2, :lo12:sp_guardado]
    cmp sp, x3
    mov sp, x3
    b.ne .Lfallo

    movz x2, #0x1234, lsl #48
    movk x2, #21
    cmp x19, x2
    b.ne .Lfallo
    cmp x20, #22
    b.ne .Lfallo
    cmp x21, #23
    b.ne .Lfallo
    cmp x22, #24
    b.ne .Lfallo
    cmp x23, #25
    b.ne .Lfallo
    cmp x24, #26
    b.ne .Lfallo
    cmp x25, #27
    b.ne .Lfallo
    cmp x26, #28
    b.ne .Lfallo
    cmp x27, #29
    b.ne .Lfallo
    cmp x28, #30
    b.ne .Lfallo
    cmp x29, #31
    cset w0, ne
    b .Lregresar
.Lfallo:
    mov w0, #1
.Lregresar:
    ldp x19, x20, [sp], #16
    ldp x21, x22, [sp], #16
    ldp x23, x24, [sp], #16
    ldp x25, x26, [sp], #16
    ldp x27, x28, [sp], #16
    ldp x29, x30, [sp], #16
    ret
.size verificar_abi, .-verificar_abi

.bss
.balign 8
sp_guardado: .skip 8
.section .note.GNU-stack,"",%progbits
```

```makefile Makefile
ARM_CC ?= aarch64-linux-gnu-gcc
QEMU ?= qemu-aarch64
CPU_FLAGS := -march=armv8-a
CFLAGS := -g -Os -ffreestanding -fno-builtin -fno-pie -fno-stack-protector
LDFLAGS := -nostdlib -static -no-pie -Wl,-e,_start
OBJECTS := arranque.o main.o estadisticas.o verificar-abi.o

.PHONY: build test clean
build: vector64

vector64: $(OBJECTS)
	$(ARM_CC) $(CPU_FLAGS) $(LDFLAGS) -o $@ $(OBJECTS)

%.o: %.s
	$(ARM_CC) $(CPU_FLAGS) -g -c -o $@ $<

main.o: main.c
	$(ARM_CC) $(CPU_FLAGS) $(CFLAGS) -c -o $@ $<

test: vector64
	$(QEMU) -cpu cortex-a53 ./vector64

clean:
	rm -f vector64 $(OBJECTS)
```

```bash
make build && make test
# Después de guardar tus cambios al fuente:
make clean
```

**Tipo de resultado** `salida`
**Resultado esperado** La salida es 12 y el estado es 0. El programa comprueba suma, mínimo, conteos y preservación de X19–X29 y SP. El arnés comprueba los 64 bits de X19.
**Estado Linux** 0
**Salida Linux** "12\n"
**Evidencia** La receta permite comprobar el código enlazado y el resultado del proceso con QEMU en modo usuario.

## Bare metal y Cortex-M3

**Clave** `bare-metal`


### Definición

**Clave** `definicion`
**Definición** Un programa bare metal se hace cargo del arranque y de la memoria del microcontrolador. El laboratorio usa Cortex-M3, arquitectura ARMv7-M y código Thumb en la máquina Stellaris LM3S6965EVB de QEMU.
**Búsqueda** cortex-m3, armv7-m, bare metal, stellaris, lm3s6965, microcontrolador
**Para recordar** Descarga el ZIP de la ficha Arranque sin OS. Para cada ejercicio, sustituye ejercicio.s y recompila con make build.
**Ver también** `bare-metal/arranque`

#### Observar un resultado en SRAM

**Clave** `comprobar-definicion`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Publicar un valor observable desde el firmware.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    movs r0, #12
    bx lr
```

```bash
make build && make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** `resultado` contiene 12 en SRAM.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### Arranque sin OS

**Clave** `arranque`
**Definición** Al salir de reset, Cortex-M3 lee el MSP inicial y la dirección Thumb del manejador en las dos primeras palabras de la tabla. El manejador copia .data a SRAM, borra .bss y llama a ejercicio.
**Búsqueda** arranque cortex-m3, reset_handler, startup, proyecto armv7-m, firmware bare metal
**Para recordar** El proyecto usa flash de 256 KiB en 0x00000000 y SRAM de 64 KiB en 0x20000000. QEMU ejecuta la máquina Stellaris.

#### Construir y arrancar el firmware Cortex-M3

**Clave** `compilar-y-arrancar`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Enlazar la tabla de vectores y comprobar el estado del firmware desde reset.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB
**Archivo** `reset.s`
**Paquete** `arranque-cortex-m3.zip`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.section .isr_vector, "a", %progbits
.balign 128
.word __stack_top, Reset_Handler, Default_Handler, Default_Handler
.word Default_Handler, Default_Handler, Default_Handler, 0
.word 0, 0, 0, Servicio_Handler
.word Default_Handler, 0, Default_Handler, Default_Handler

.section .text.reset, "ax", %progbits
.global Reset_Handler
.type Reset_Handler, %function
.thumb_func
Reset_Handler:
    ldr r0, =__data_load
    ldr r1, =__data_start
    ldr r2, =__data_end
.Lcopiar:
    cmp r1, r2
    bhs .Lborrar_inicio
    ldr r3, [r0], #4
    str r3, [r1], #4
    b .Lcopiar

.Lborrar_inicio:
    ldr r1, =__bss_start
    ldr r2, =__bss_end
    movs r3, #0
.Lborrar:
    cmp r1, r2
    bhs .Lejecutar
    str r3, [r1], #4
    b .Lborrar

.Lejecutar:
    bl ejercicio
    ldr r1, =resultado
    str r0, [r1]
.global observar
observar:
    b observar

.type Default_Handler, %function
.thumb_func
Default_Handler:
    b Default_Handler

.weak Servicio_Handler
.thumb_set Servicio_Handler, Default_Handler

.bss
.balign 4
.global resultado
resultado:
    .space 4
```

```asm ejercicio.s
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    ldr r1, =semilla
    ldr r0, [r1]
    adds r0, #5
    bx lr

.data
.balign 4
.global semilla
semilla:
    .word 7
```

```ld memoria.ld
ENTRY(Reset_Handler)

MEMORY
{
    FLASH (rx)  : ORIGIN = 0x00000000, LENGTH = 256K
    SRAM  (rwx) : ORIGIN = 0x20000000, LENGTH = 64K
}

__stack_top = ORIGIN(SRAM) + LENGTH(SRAM);
__stack_limit = __stack_top - 1024;

SECTIONS
{
    .isr_vector ORIGIN(FLASH) : { KEEP(*(.isr_vector)) } > FLASH
    .text : { *(.text.reset) *(.text*) *(.rodata*) . = ALIGN(4); } > FLASH

    .data : {
        __data_start = .;
        *(.data*)
        . = ALIGN(4);
        __data_end = .;
    } > SRAM AT> FLASH
    __data_load = LOADADDR(.data);

    .bss (NOLOAD) : {
        __bss_start = .;
        *(.bss*) *(COMMON)
        . = ALIGN(4);
        __bss_end = .;
    } > SRAM
}
ASSERT(SIZEOF(.isr_vector) == 64, "Se requieren 16 vectores del núcleo")
ASSERT(__bss_end <= __stack_limit, "SRAM insuficiente para la pila")
```

```makefile Makefile
ARM_AS ?= arm-none-eabi-as
ARM_LD ?= arm-none-eabi-ld
QEMU ?= qemu-system-arm
GDB_PORT ?= 3333
ASFLAGS := -g -mcpu=cortex-m3 -mthumb
OBJECTS := reset.o ejercicio.o

.PHONY: build debug clean
build: firmware.elf

firmware.elf: $(OBJECTS) memoria.ld
	$(ARM_LD) -T memoria.ld -Map firmware.map -o $@ $(OBJECTS)

%.o: %.s
	$(ARM_AS) $(ASFLAGS) -o $@ $<

debug: firmware.elf
	$(QEMU) -M lm3s6965evb -display none -serial none -monitor none \
	  -kernel firmware.elf -S -gdb tcp:127.0.0.1:$(GDB_PORT)

clean:
	rm -f firmware.elf firmware.map $(OBJECTS)
```

```bash
make build
# En la primera terminal, inicia el emulador detenido en reset.
make debug

# En una segunda terminal, desde la misma carpeta.
gdb-multiarch -q firmware.elf
# En GDB:
# target remote 127.0.0.1:3333
# info registers sp pc
# hbreak *&observar
# continue
# x/1dw &resultado
```

**Tipo de resultado** `estado`
**Resultado esperado** El MSP arranca en `0x20010000`. El firmware copia `semilla=7`, pone a cero .bss y escribe `resultado=12`. Al cambiar el sumando de 5 a 9, escribe 16.
**Evidencia** Inspecciona los registros en reset y la SRAM al alcanzar observar. QEMU usa los vectores de la imagen cargada.


### Linker script y mapa de memoria

**Clave** `linker-script`
**Definición** El script de enlace asigna direcciones a las secciones del ELF. .data ocupa SRAM durante la ejecución y su contenido inicial vive en flash. .bss reserva SRAM y la inicializa Reset_Handler.
**Búsqueda** linker script, cortex-m3 linker script, memoria.ld, mapa de memoria, vma, lma, loadaddr
**Para recordar** VMA indica la dirección de ejecución y LMA la de carga. KEEP conserva la tabla de vectores.
**Ver también** `bare-metal/arranque`

#### Encontrar las direcciones de .data

**Clave** `comprobar-linker-script`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Ver una variable inicializada en flash y accesible en SRAM.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    ldr r1, =semilla
    ldr r0, [r1]
    adds r0, #5
    bx lr

.data
.balign 4
.global semilla
semilla:
    .word 42
```

```bash
make build
arm-none-eabi-objdump -h firmware.elf
make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** La VMA de .data es `0x20000000`, su LMA está en flash y `resultado` contiene 47.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### Tabla de vectores

**Clave** `vectores-excepcion`
**Definición** La primera entrada de la tabla contiene el MSP inicial. Las siguientes contienen direcciones de manejadores. El bit 0 de las direcciones válidas declara Thumb; las entradas reservadas se dejan en cero.
**Búsqueda** tabla de vectores, isr vector, thumb_func, vtor, vector de reset, msp
**Para recordar** Etiqueta el manejador con .thumb_func y referencia el símbolo directamente en .word.
**Ver también** `bare-metal/arranque`

#### Leer el bit Thumb del vector de reset

**Clave** `comprobar-vectores-excepcion`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Comprobar el bit inferior del puntero en la tabla.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    movs r1, #0
    ldr r0, [r1, #4]
    and r0, r0, #1
    bx lr
```

```bash
make build
arm-none-eabi-objdump -s -j .isr_vector firmware.elf
make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** La primera palabra es `0x20010000`, la segunda tiene el bit inferior a uno y `resultado` contiene 1.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### MMIO

**Clave** `mmio`
**Definición** Los registros de un dispositivo pueden ocupar direcciones del mapa de memoria. LDR y STR acceden al periférico con el ancho y los efectos que especifica su documentación.
**Búsqueda** mmio, e/s mapeada en memoria, systick, rvr, registro de recarga
**Para recordar** SysTick RVR en 0xE000E014 contiene un valor de recarga de 24 bits. El ejemplo solo lo lee y lo escribe.
**Ver también** `bare-metal/arranque`

#### Leer el valor de recarga de SysTick

**Clave** `comprobar-mmio`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Ver el efecto de una escritura en un registro MMIO.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    ldr r1, =0xe000e014
    movw r0, #999
    str r0, [r1]
    ldr r0, [r1]
    bx lr
```

```bash
make build && make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** `resultado` contiene 999.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### Polling

**Clave** `polling`
**Definición** El sondeo consulta un registro de estado hasta observar un evento o alcanzar un límite. COUNTFLAG de SysTick indica que el contador llegó a cero desde la última lectura de su registro de control.
**Búsqueda** polling, sondeo, countflag, wait, systick, timeout
**Para recordar** Leer el registro de control limpia COUNTFLAG. Usa un límite de intentos para que el ejemplo siempre termine.
**Ver también** `bare-metal/arranque`

#### Esperar un evento de SysTick con límite

**Clave** `comprobar-polling`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Observar el evento y apagar el contador.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    ldr r1, =0xe000e010
    movw r0, #999
    str r0, [r1, #4]
    movs r0, #0
    str r0, [r1, #8]
    movs r0, #5
    str r0, [r1]
    movw r2, #65535
.Lespera:
    ldr r3, [r1]
    tst r3, #0x10000
    bne .Levento
    subs r2, #1
    bne .Lespera
    movs r0, #0
    b .Ldetener
.Levento:
    movs r0, #1
.Ldetener:
    movs r2, #0
    str r2, [r1]
    bx lr
```

```bash
make build && make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** `resultado` contiene 1 si se observó COUNTFLAG o 0 si se agotó el límite. SysTick queda deshabilitado.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### Thumb-2 y formas .w

**Clave** `thumb-2`
**Definición** Thumb-2 combina codificaciones de 16 y 32 bits en el mismo estado Thumb. El sufijo .w selecciona una forma de 32 bits cuando está disponible.
**Búsqueda** thumb-2, thumb2, t32, .w, adds.w, registro alto, codificación ancha
**Para recordar** El ancho de instrucción y el estado de ejecución son conceptos distintos.
**Ver también** `bare-metal/arranque`

#### Sumar en un registro alto con ADDS.W

**Clave** `comprobar-thumb-2`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Reconocer la forma ancha en un desensamblado.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    mov.w r8, #7
    adds.w r8, r8, #5
    mov r0, r8
    bx lr
```

```bash
make build
arm-none-eabi-objdump -d ejercicio.o
make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** El desensamblado muestra ADDS.W de 32 bits y `resultado` contiene 12.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### IT, CBZ y CBNZ

**Clave** `control-thumb2`
**Definición** CBZ y CBNZ prueban un registro bajo y saltan hacia delante sin cambiar NZCV. IT permite condicionar una instrucción Thumb con las banderas producidas por una operación anterior.
**Búsqueda** it, cbz, cbnz, movlt, thumb-2, salto cero, rama condicional
**Para recordar** Usa CBZ y CBNZ para casos nulos y reserva IT para una instrucción breve.
**Ver también** `bare-metal/arranque`

#### Distinguir cero, positivo y negativo

**Clave** `comprobar-control-thumb2`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Clasificar un entero con instrucciones de control Thumb.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    movs r0, #0
    cbz r0, .Lcero
    cbnz r0, .Lsigno
.Lcero:
    movs r0, #0
    bx lr
.Lsigno:
    cmp r0, #0
    mov.w r0, #1
    it lt
    movlt.w r0, #2
    bx lr
```

```bash
make build && make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** `resultado` contiene 0. Reemplaza la primera instrucción por `movs r0, #7` para obtener 1 o por `mvn r0, #6` para obtener 2.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### MOVW y MOVT

**Clave** `movw-movt`
**Definición** MOVW coloca un inmediato de 16 bits en la mitad baja y limpia la alta. MOVT sustituye la mitad alta y conserva la baja.
**Búsqueda** movw, movt, thumb-2, inmediato de 32 bits, mitad alta, mitad baja
**Para recordar** Construye el inmediato colocando primero la mitad baja y después la alta.
**Ver también** `bare-metal/arranque`

#### Construir 0x12345678

**Clave** `comprobar-movw-movt`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Combinar dos inmediatos de 16 bits.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    movw r0, #0x5678
    movt r0, #0x1234
    bx lr
```

```bash
make build && make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** `resultado` contiene `0x12345678`.
**Evidencia** Al llegar a observar, usa `x/1wx &resultado` para leer los bits en hexadecimal.


### SDIV y UDIV

**Clave** `division-thumb2`
**Definición** SDIV divide enteros con signo y trunca hacia cero. UDIV interpreta los mismos bits como enteros sin signo. Ambas instrucciones están disponibles en Cortex-M3.
**Búsqueda** sdiv, udiv, división hardware, cociente, cortex-m3, thumb-2
**Para recordar** Comprueba el divisor antes de dividir. El ejemplo usa un divisor fijo de 3.
**Ver también** `bare-metal/arranque`

#### Comparar cocientes positivos y negativos

**Clave** `comprobar-division-thumb2`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Comprobar 7/3 con UDIV y −7/3 con SDIV.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    movs r0, #7
    movs r1, #3
    udiv r2, r0, r1
    cmp r2, #2
    bne .Lfallo
    rsbs r0, r0, #0
    sdiv r0, r0, r1
    bx lr
.Lfallo:
    movs r0, #0
    bx lr
```

```bash
make build && make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** `resultado` contiene −2 en decimal con signo y `0xfffffffe` en hexadecimal.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.


### Excepciones ARMv6 y Cortex-M

**Clave** `excepciones`
**Definición** ARM1176 usa vectores de instrucciones, modos de excepción y SPSR. Cortex-M3 usa una tabla de punteros, guarda un marco en la pila y coloca EXC_RETURN en LR al entrar al manejador.
**Búsqueda** excepción cortex-m3, excepciones armv6, svc, ipsr, exc_return, marco de excepción
**Para recordar** El manejador SVC del laboratorio toma el número de excepción de IPSR y lo escribe en la copia de R0 guardada en MSP.
**Ver también** `bare-metal/arranque`

#### Observar el marco de una excepción SVC

**Clave** `comprobar-excepciones`
**Perfil** `armv7m-thumb`
**Entorno** `stellaris-lm3s6965`
**Objetivo** Disparar y retornar de una excepción del firmware desde Thread con MSP.
**Requisitos** GNU Arm para bare metal y QEMU system-arm para Stellaris LM3S6965EVB. Guarda este archivo como ejercicio.s dentro del proyecto ZIP de «Arranque sin OS».
**Archivo** `ejercicio.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejercicio
.type ejercicio, %function
.thumb_func
ejercicio:
    svc #0
    bx lr

.global Servicio_Handler
.type Servicio_Handler, %function
.thumb_func
Servicio_Handler:
    mrs r0, ipsr
    str r0, [sp]
    bx lr
```

```bash
make build && make debug
```

**Tipo de resultado** `estado`
**Resultado esperado** `resultado` contiene 11, el número de excepción SVC. `BX LR` en el manejador restaura el marco y reanuda la instrucción siguiente al SVC.
**Evidencia** En GDB, conecta al emulador, detente en `observar` e inspecciona `resultado` con `x/1dw &resultado`.

## Raspberry Pi BCM2835

**Clave** `raspberry-pi`

### Definición

**Clave** `definicion`
**Definición** Este laboratorio usa Raspberry Pi Zero v1.3 y arranca código A32 directamente tras el firmware de la placa. El programa configura pila, vectores y periféricos del BCM2835.
**Búsqueda** raspberry pi zero, bcm2835, arm1176 bare metal, kernel.img
**Para recordar** La imagen se ejecuta a partir de la dirección de carga configurada para la placa.
**Ver también** `raspberry-pi/proyecto-led`

#### Desensamblar un arranque mínimo

**Clave** `inspeccionar-definicion`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Ver el bucle de espera que puede usar un programa bare metal.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global inicio
inicio:
    mov r0, #12
esperar:
    b esperar
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -d -r fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El desensamblador muestra MOV y un B sobre esperar.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### Modelo de placa y direcciones

**Clave** `placa`
**Definición** Raspberry Pi Zero v1.3 usa BCM2835. Las direcciones físicas ARM de GPIO, System Timer y controlador de interrupciones son 0x20200000, 0x20003000 y 0x2000B200.
**Búsqueda** raspberry pi zero v1.3, mapa bcm2835, 0x20200000, 0x20003000, 0x2000b200
**Para recordar** Para MMIO usa las direcciones físicas de la CPU de la placa seleccionada.
**Ver también** `raspberry-pi/proyecto-led`

#### Inspeccionar las bases MMIO

**Clave** `inspeccionar-placa`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Comprobar tres direcciones físicas del BCM2835 en el objeto.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.section .rodata
.global bases_arm
bases_arm:
    .word 0x20200000, 0x20003000, 0x2000b200
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -s -j .rodata fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** Las tres palabras little-endian son 00 00 20 20, 00 30 00 20 y 00 b2 00 20.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### Imagen y carga

**Clave** `imagen`
**Definición** El binario plano contiene bytes de carga. El ELF conserva símbolos y direcciones para depurar. El proyecto fija 0x8000 tanto en el enlazador como en config.txt.
**Búsqueda** kernel.img, kernel.elf, 0x8000, objcopy, bootcode.bin, start.elf, fixup.dat, microsd
**Para recordar** Conserva el ELF junto a la imagen y usa el firmware de la misma revisión.
**Ver también** `raspberry-pi/proyecto-led`

#### Extraer los bytes de arranque

**Clave** `inspeccionar-imagen`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Convertir una sección de un objeto mínimo en bytes planos.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.section .text.boot, "ax", %progbits
.global _start
_start:
    cpsid if
    b .
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objcopy -O binary -j .text.boot fragmento.o fragmento.bin
wc -c < fragmento.bin
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El objeto contiene símbolos y la salida plana contiene dos instrucciones A32 de cuatro bytes.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### GPIO y selección de función

**Clave** `gpio`
**Definición** Cada GPIO tiene un campo de tres bits en el registro GPFSEL correspondiente. GPIO17 está en GPFSEL1 y su valor 001 selecciona salida.
**Búsqueda** gpio, gpfsel1, gpio17, bits 23:21, máscara gpio
**Para recordar** Limpia los tres bits del campo y preserva los pines vecinos.
**Ver también** `raspberry-pi/proyecto-led`

#### Seleccionar GPIO17 como salida

**Clave** `inspeccionar-gpio`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Ver la secuencia de lectura, máscara y escritura de GPFSEL1.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
configurar_gpio17:
    ldr r0, =0x20200000
    ldr r1, [r0, #4]
    bic r1, r1, #(7 << 21)
    orr r1, r1, #(1 << 21)
    str r1, [r0, #4]
    bx lr
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -d -r fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El desensamblado mantiene los accesos a GPFSEL1 con desplazamiento 4.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### LED y pulsador

**Clave** `led-pulsador`
**Definición** GPIO17 en el pin 11 gobierna el LED externo. GPIO27 en el pin 13 lee el pulsador activo en bajo. GPSET0 y GPCLR0 modifican salidas por máscara.
**Búsqueda** gpio17 gpio27, pin 11, pin 13, led, pulsador, pull-up, gplev0, gpset0, gpclr0
**Para recordar** El cableado y el muestreo completo están en el proyecto LED temporizado.
**Ver también** `raspberry-pi/proyecto-led`

#### Leer el pulsador activo en bajo

**Clave** `inspeccionar-led-pulsador`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Reconocer que el nivel cero corresponde al botón pulsado.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
leer_gpio27:
    ldr r1, =0x20200000
    ldr r0, [r1, #0x34]
    tst r0, #(1 << 27)
    moveq r0, #1
    movne r0, #0
    bx lr
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -d -r fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El fragmento convierte el nivel bajo a 1 y el nivel alto a 0.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### System Timer

**Clave** `timer`
**Definición** CLO es la mitad baja del contador de microsegundos. El canal C1 compara con CLO. Al coincidir, el System Timer levanta la interrupción del canal.
**Búsqueda** system timer, clo, c1, compare, cs, irq 1, 500000, bcm2835
**Para recordar** Rearma C1 con el tiempo actual más el intervalo y reconoce el evento escribiendo un uno en CS.
**Ver también** `raspberry-pi/proyecto-led`

#### Programar un compare a medio segundo

**Clave** `inspeccionar-timer`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Inspeccionar el reconocimiento del match y la programación del siguiente.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
rearmar_c1:
    ldr r0, =0x20003000
    mov r1, #2
    str r1, [r0]
    ldr r1, [r0, #4]
    ldr r2, =500000
    add r1, r1, r2
    str r1, [r0, #0x10]
    bx lr
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -d -r fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El objeto contiene la base del System Timer y el intervalo de 500000 µs. La suma conserva los 32 bits de CLO.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### IRQ y FIQ

**Clave** `irq-fiq`
**Definición** IRQ y FIQ son rutas distintas de excepción. Las máscaras I y F del CPSR controlan su admisión. El controlador BCM2835 habilita fuentes concretas de IRQ.
**Búsqueda** irq, fiq, cpsid, cpsie, irq_pending_1, enable irqs 1, bcm2835
**Para recordar** Habilita la fuente del timer en el controlador y después libera solo la máscara I.
**Ver también** `raspberry-pi/proyecto-led`

#### Habilitar solo la IRQ del canal 1

**Clave** `inspeccionar-irq-fiq`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Identificar la máscara de IRQ1 y la apertura de I.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
habilitar_irq1:
    cpsid if
    ldr r0, =0x2000b200
    mov r1, #2
    str r1, [r0, #0x10]
    mcr p15, 0, r0, c7, c10, 4
    cpsie i
    bx lr
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -d -r fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** La secuencia escribe la máscara 2 en Enable IRQs 1 y ejecuta CPSIE I.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### CPSR/SPSR y contexto

**Clave** `contexto`
**Definición** Al entrar en IRQ, ARM1176 guarda CPSR en SPSR_irq y usa los registros bancados SP_irq y LR_irq. El manejador guarda los registros compartidos que modifica.
**Búsqueda** cpsr, spsr_irq, sp_irq, lr_irq, contexto, push, pop
**Para recordar** Guarda LR antes de cualquier BL y devuelve la CPU al estado anterior por el retorno de excepción.
**Ver también** `raspberry-pi/proyecto-led`

#### Guardar el contexto de una IRQ

**Clave** `inspeccionar-contexto`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Identificar el marco IRQ y la lectura de SPSR.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
marco_irq:
    push {r0-r3, r12, lr}
    mrs r0, spsr
    nop
    pop {r0-r3, r12, lr}
    subs pc, lr, #4
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -d -r fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El marco ocupa 24 bytes, y SUBS PC aplica el retorno de excepción.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### Vector de interrupción y retorno

**Clave** `vector-retorno`
**Definición** La entrada IRQ está a 0x18 de la base de vectores. En ARM1176, VBAR selecciona la tabla cuando SCTLR.V está a cero. SUBS PC, LR, #4 recupera CPSR desde SPSR_irq.
**Búsqueda** vector irq, vbar, 0x18, subs pc lr, arm1176, retorno de interrupción
**Para recordar** Cada LDR PC de la tabla carga el destino asociado sin mover el resto de registros.
**Ver también** `raspberry-pi/proyecto-led`

#### Inspeccionar la tabla y el retorno IRQ

**Clave** `inspeccionar-vector-retorno`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Encontrar el vector IRQ y su puntero a manejar_irq.
**Requisitos** GNU binutils para ARM bare metal
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.section .vectors, "ax", %progbits
.balign 32
tabla_vectores:
    .rept 8
    ldr pc, [pc, #24]
    .endr
    .word detener, detener, detener, detener
    .word detener, detener, manejar_irq, detener

.text
detener:
    b detener
manejar_irq:
    subs pc, lr, #4
```

```bash
arm-none-eabi-as -mcpu=arm1176jzf-s -o fragmento.o fragmento.s
arm-none-eabi-objdump -d -r fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** La séptima instrucción y el séptimo puntero corresponden a IRQ. El objeto registra los símbolos a resolver al enlazar.
**Evidencia** La inspección se hace sobre el objeto ensamblado.

### Proyecto LED temporizado

**Clave** `proyecto-led`
**Definición** La imagen configura GPIO17 y GPIO27, programa el canal 1 del System Timer y cambia el LED en el manejador IRQ. Se carga en Raspberry Pi Zero v1.3.
**Búsqueda** gpio17 gpio27 bcm2835, proyecto led temporizado, raspberry pi zero, kernel.img, irq timer
**Para recordar** Consulta README.md para el cableado y la preparación de la microSD.

#### Construir el proyecto Raspberry Pi Zero

**Clave** `construir-y-probar`
**Perfil** `armv6-a32`
**Entorno** `raspi-bcm2835`
**Objetivo** Construir el firmware y observar la respuesta del LED al timer y al pulsador.
**Requisitos** GNU binutils para ARM bare metal, GNU Make y una Raspberry Pi Zero v1.3 para la observación física
**Archivo** `start.s`
**Paquete** `raspi-bcm2835.zip`

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.section .text.boot, "ax", %progbits
.global _start
.type _start, %function
_start:
    cpsid if
    cps #0x12
    ldr sp, =__irq_stack_top
    cps #0x13
    ldr sp, =__svc_stack_top

    @ Seleccionar la tabla de excepciones de esta imagen.
    ldr r0, =tabla_vectores
    mcr p15, 0, r0, c12, c0, 0
    mrc p15, 0, r0, c1, c0, 0
    bic r0, r0, #0x2000
    mcr p15, 0, r0, c1, c0, 0
    mcr p15, 0, r0, c7, c5, 4

    ldr r0, =__bss_start
    ldr r1, =__bss_end
    mov r2, #0
.Lborrar:
    cmp r0, r1
    strlo r2, [r0], #4
    blo .Lborrar

    bl gpio_iniciar
    bl timer_iniciar
    cpsie i
.global en_espera
en_espera:
    @ CP15 Wait For Interrupt en ARM1176.
    mcr p15, 0, r0, c7, c0, 4
    b en_espera
.size _start, .-_start
.ltorg

.section .vectors, "ax", %progbits
.balign 32
.global tabla_vectores
tabla_vectores:
    .rept 8
    ldr pc, [pc, #24]
    .endr
    .word _start, detener, detener, detener
    .word detener, detener, manejar_irq, detener

.text
detener:
    b detener

.global manejar_irq
.type manejar_irq, %function
manejar_irq:
    push {r0-r3, r12, lr}
    ldr r0, =0x2000b204     @ IRQ_PENDING_1
    ldr r0, [r0]
    tst r0, #2
    beq irq_retorno

    bl timer_programar
    ldr r0, =ticks
    ldr r1, [r0]
    add r1, r1, #1
    str r1, [r0]
    bl gpio_actualizar

.global tick_actualizado
tick_actualizado:
.global irq_retorno
irq_retorno:
    pop {r0-r3, r12, lr}
    subs pc, lr, #4
.size manejar_irq, .-manejar_irq
.ltorg

.bss
.balign 4
.global ticks
ticks:
    .space 4
```

```asm gpio.s
.syntax unified
.cpu arm1176jzf-s
.arm
.equ GPIO_BASE, 0x20200000
.equ LED_MASK, 1 << 17
.equ BOTON_MASK, 1 << 27

.text
.global gpio_iniciar
.type gpio_iniciar, %function
gpio_iniciar:
    ldr r0, =GPIO_BASE
    mov r1, #LED_MASK
    str r1, [r0, #0x28]    @ GPCLR0: nivel bajo inicial
    ldr r1, [r0, #4]       @ GPFSEL1: GPIO17 ocupa los bits 23:21
    bic r1, r1, #(7 << 21)
    orr r1, r1, #(1 << 21)
    str r1, [r0, #4]
    ldr r1, [r0, #8]       @ GPFSEL2: GPIO27 ocupa los bits 23:21
    bic r1, r1, #(7 << 21)
    str r1, [r0, #8]
    mcr p15, 0, r0, c7, c10, 4
    bx lr
.size gpio_iniciar, .-gpio_iniciar

.global gpio_actualizar
.type gpio_actualizar, %function
gpio_actualizar:
    ldr r0, =GPIO_BASE
    ldr r1, [r0, #0x34]    @ GPLEV0
    tst r1, #BOTON_MASK
    ldr r2, =led_estado
    ldr r1, [r2]
    moveq r1, #1           @ Pulsado: el pull-up cae a GND
    eorne r1, r1, #1       @ Suelto: alternar el estado
    str r1, [r2]

    mov r2, #LED_MASK
    cmp r1, #0
    streq r2, [r0, #0x28]  @ GPCLR0
    strne r2, [r0, #0x1c]  @ GPSET0
    mcr p15, 0, r0, c7, c10, 4
    bx lr
.size gpio_actualizar, .-gpio_actualizar
.ltorg

.bss
.balign 4
.global led_estado
led_estado:
    .space 4
```

```asm timer.s
.syntax unified
.cpu arm1176jzf-s
.arm
.equ IRQ_BASE, 0x2000b200
.equ TIMER_BASE, 0x20003000
.equ INTERVALO_US, 500000
.equ MATCH_1, 1 << 1

.text
.global timer_iniciar
.type timer_iniciar, %function
timer_iniciar:
    push {r4, lr}
    ldr r4, =IRQ_BASE
    mov r0, #0
    str r0, [r4, #0x0c]    @ FIQ_CONTROL
    mvn r0, #0
    str r0, [r4, #0x1c]    @ Disable IRQs 1
    str r0, [r4, #0x20]    @ Disable IRQs 2
    str r0, [r4, #0x24]    @ Disable Basic IRQs
    mcr p15, 0, r0, c7, c10, 4
    bl timer_programar
    mov r0, #MATCH_1
    str r0, [r4, #0x10]    @ Enable IRQs 1
    mcr p15, 0, r0, c7, c10, 4
    pop {r4, pc}
.size timer_iniciar, .-timer_iniciar

.global timer_programar
.type timer_programar, %function
timer_programar:
    ldr r0, =TIMER_BASE
    mov r1, #MATCH_1
    str r1, [r0]           @ CS: escribir 1 limpia el match de C1
    ldr r1, [r0, #4]       @ CLO
    ldr r2, =INTERVALO_US
    add r1, r1, r2
    str r1, [r0, #0x10]    @ C1: suma módulo 2^32
    mcr p15, 0, r0, c7, c10, 4
    bx lr
.size timer_programar, .-timer_programar
.ltorg
```

```ld memory.ld
ENTRY(_start)

SECTIONS
{
    . = 0x00008000;
    .text.boot : { KEEP(*(.text.boot)) }
    .vectors ALIGN(32) : { KEEP(*(.vectors)) }
    .text : { *(.text*) *(.rodata*) }
    .data : { *(.data*) }
    .bss ALIGN(8) (NOLOAD) : {
        __bss_start = .;
        *(.bss*) *(COMMON)
        . = ALIGN(8);
        __bss_end = .;
    }
    .stacks ALIGN(8) (NOLOAD) : {
        . += 1024;
        __irq_stack_top = .;
        . += 4096;
        __svc_stack_top = .;
    }
}
ASSERT(_start == 0x8000, "El firmware debe arrancar en 0x8000")
ASSERT(SIZEOF(.vectors) == 64, "Se requieren ocho vectores y ocho destinos")
```

```makefile Makefile
ARM_AS ?= arm-none-eabi-as
ARM_LD ?= arm-none-eabi-ld
ARM_OBJCOPY ?= arm-none-eabi-objcopy
QEMU ?= qemu-system-arm
GDB_PORT ?= 3333
ASFLAGS := -g -mcpu=arm1176jzf-s
OBJECTS := start.o gpio.o timer.o

.PHONY: build debug clean
build: kernel.img

kernel.elf: $(OBJECTS) memory.ld
	$(ARM_LD) -T memory.ld -Map kernel.map -o $@ $(OBJECTS)

kernel.img: kernel.elf
	$(ARM_OBJCOPY) -O binary $< $@

%.o: %.s
	$(ARM_AS) $(ASFLAGS) -o $@ $<

debug: kernel.img
	$(QEMU) -M raspi0 -display none -serial none -monitor none \
	  -device loader,file=kernel.img,addr=0x8000,cpu-num=0,force-raw=on \
	  -S -gdb tcp:127.0.0.1:$(GDB_PORT)

clean:
	rm -f $(OBJECTS) kernel.elf kernel.img kernel.map
```

```text config.txt
kernel=kernel.img
kernel_address=0x8000
device_tree=
gpio=27=ip,np
```

```markdown README.md
# LED temporizado en Raspberry Pi Zero v1.3

La referencia es Raspberry Pi Zero v1.3 con BCM2835 y conector J8 de 40 pines montado. El programa usa ARM1176JZF-S en estado A32. El mapa físico de la CPU es GPIO 0x20200000, System Timer 0x20003000 y controlador de IRQ 0x2000B200.

## Construcción y carga

1. Instala GNU Make y binutils para ARM bare metal. En Debian o Ubuntu, el paquete se llama binutils-arm-none-eabi.
2. Ejecuta `make build`. Inspecciona `kernel.elf` con `arm-none-eabi-objdump -hf kernel.elf` y guarda `kernel.img` para la placa. La entrada está en `0x8000`.
3. Usa una microSD dedicada con una partición de arranque FAT32. Copia `bootcode.bin`, `start.elf` y `fixup.dat` de una misma revisión. Esta receta fija la [revisión 1.20230405 del firmware oficial](https://github.com/raspberrypi/firmware/tree/1.20230405/boot).
4. Copia también `config.txt` y `kernel.img` a la raíz de esa partición. Inserta la microSD con la placa apagada.

## Cableado en J8

Con la placa apagada, localiza el pin 1 en el esquema oficial y monta el circuito a 3.3 V. El LED y el pulsador comparten la tierra de la placa.

- GPIO17, pin 11. Lleva el pin a una resistencia de 1 kΩ en serie con el ánodo del LED. Conecta el cátodo a GND, pin 6.
- GPIO27, pin 13. Conecta ese nodo a 3.3 V, pin 1, por medio de una resistencia de 10 kΩ. Conecta el pulsador normalmente abierto entre el nodo y GND, pin 6. El botón suelto vale 1 y el botón pulsado vale 0.

Al encender, el LED externo inicia apagado. Cada coincidencia del canal 1 del System Timer produce una IRQ, incrementa `ticks` y consulta el pulsador. Suelto, el LED alterna cada medio segundo. Al pulsar, queda encendido en el siguiente tick. Al soltar, vuelve a alternar. Se espera un ciclo de aproximadamente un segundo con el pulsador suelto.

## Observación en placa

Registra la revisión de la placa y del firmware y el SHA-256 de `kernel.img`. Observa en GPIO17 al menos tres ciclos con el pulsador suelto y luego un ciclo de pulsación y liberación. Una sonda de 3.3 V en GPIO17 y GPIO27 permite guardar ambas señales. Los cambios de nivel esperados son la comprobación funcional del timer y del muestreo de botón.

## Depuración con QEMU

Ejecuta `make debug` en una terminal y `gdb-multiarch -q kernel.elf` en otra. En GDB, usa `target remote 127.0.0.1:3333`, `hbreak tick_actualizado` y `continue`. Lee `ticks` y `led_estado` con `x/1uw &ticks` y `x/1uw &led_estado`. El loader de QEMU carga la imagen directamente a `0x8000`. La prueba de cableado y niveles se realiza en la placa.

- [Esquema de Raspberry Pi Zero v1.3](https://pip-assets.raspberrypi.com/categories/579-raspberry-pi-zero/documents/RP-008366-DS-1-raspberry-pi-zero-reduced-schematics.pdf)
- [Manual de periféricos BCM2835](https://datasheets.raspberrypi.com/bcm2835/bcm2835-peripherals.pdf)
```

```bash
make build
arm-none-eabi-objdump -hf kernel.elf
# Copia los archivos de arranque según README.md.
# Para inspeccionar la imagen con GDB local, usa make debug.
```

**Tipo de resultado** `estado`
**Resultado esperado** El LED alterna cada medio segundo con el pulsador suelto. Al pulsar queda encendido en el siguiente tick y al soltar vuelve a alternar.
**Evidencia** Compara GPIO17 y GPIO27 en la placa. El depurador también permite seguir ticks y led_estado en el emulador.

## Arduino Due ATSAM3X8E

**Clave** `arduino-due`

### Definición

**Clave** `definicion`
**Definición** Arduino Due integra ATSAM3X8E con CPU Cortex-M3. Los programas usan Thumb y pueden acceder a los periféricos de la placa mediante MMIO.
**Búsqueda** arduino due, atsam3x8e, armv7-m, thumb-2, sam3x
**Para recordar** Identifica la placa y el microcontrolador antes de usar un mapa de pines.
**Ver también** `arduino-due/proyecto-due`

#### Ensamblar una función para Cortex-M3

**Clave** `comprobar-definicion`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Ensamblar una función para Cortex-M3.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.global ejemplo
.type ejemplo, %function
.thumb_func
ejemplo:
    movs r0, #12
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -dr fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El objeto contiene MOVS y BX LR en Thumb.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### Cortex-M3 y entorno Arduino

**Clave** `entorno`
**Definición** Arduino Due usa 84 MHz en el entorno Arduino. Este proyecto inicializa el cristal de 12 MHz y define sus propios vectores y su propio arranque. Arduino Uno clásico usa ATmega328P y código AVR.
**Búsqueda** arduino due uno, entorno arduino, sam-ba, startup, flash 0x80000, programación usb
**Para recordar** El ELF ubica símbolos y vectores. BOSSA escribe la imagen plana en la flash del SAM3X8E.
**Ver también** `arduino-due/proyecto-due`

#### Inspeccionar las bases de flash y SRAM0

**Clave** `comprobar-entorno`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Inspeccionar las bases de flash y SRAM0.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.section .rodata
.word 0x00080000, 0x20070000
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -s -j .rodata fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El objeto contiene las palabras 0x00080000 y 0x20070000 para flash y SRAM0.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### PIO

**Clave** `pio`
**Definición** Cada puerto PIO controla un grupo de pines. PIOB conduce PB27 para el LED L y PIOC consulta PC23 para el pulsador activo en bajo.
**Búsqueda** piob, pioc, pb27, pc23, gpio, d7 d13, per, pdsr, sodr, codr
**Para recordar** Configura salida con OER, entrada con ODR y escribe SODR/CODR con una máscara.
**Ver también** `arduino-due/proyecto-due`

#### Inspeccionar una lectura de PC23

**Clave** `comprobar-pio`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Inspeccionar una lectura de PC23.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.thumb_func
pin_pulsado:
    ldr r1, =0x400e1200
    ldr r0, [r1, #0x3c]
    tst r0, #(1 << 23)
    ite eq
    moveq r0, #1
    movne r0, #0
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -dr fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El fragmento lee PDSR de PIOC. Devuelve 1 cuando PC23 vale cero.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### SysTick

**Clave** `systick`
**Definición** SysTick es un contador descendente de 24 bits del Cortex-M3. El proyecto lo configura desde el reloj principal de 12 MHz y pide una interrupción cada milisegundo.
**Búsqueda** systick, reload, 11999, cortex-m3, tick, e000e010, timer core
**Para recordar** Con el reloj de la CPU seleccionado, LOAD vale frecuencia dividida por ticks por segundo menos uno.
**Ver también** `arduino-due/proyecto-due`

#### Programar un tick de un milisegundo

**Clave** `comprobar-systick`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Programar un tick de un milisegundo.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.thumb_func
preparar:
    ldr r0, =0xe000e010
    movs r1, #0
    str r1, [r0]
    movw r2, #11999
    str r2, [r0, #4]
    str r1, [r0, #8]
    movs r1, #7
    str r1, [r0]
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -dr fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El objeto configura LOAD con 11999 y CTRL con 7.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### NVIC y prioridades

**Clave** `nvic`
**Definición** PIOC usa la IRQ externa 13. El NVIC habilita esa línea y compara prioridades. Las excepciones del sistema tienen sus propios registros de prioridad.
**Búsqueda** nvic, irq13, pioc, iser, ipr, prioridades, shpr3, cortex-m3
**Para recordar** El firmware asigna 0x80 a PIOC y a SysTick para que ninguno interrumpa al otro.
**Ver también** `arduino-due/proyecto-due`

#### Habilitar IRQ13 en el NVIC

**Clave** `comprobar-nvic`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Habilitar IRQ13 en el NVIC.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.thumb_func
habilitar_pioc:
    ldr r0, =0xe000e40d
    movs r1, #0x80
    strb r1, [r0]
    ldr r0, =0xe000e100
    mov.w r1, #(1 << 13)
    str r1, [r0]
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -dr fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El código escribe un byte de prioridad y habilita IRQ13 con la máscara 0x2000.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### MSP/PSP, xPSR y EXC_RETURN

**Clave** `contexto-m`
**Definición** Thread puede usar MSP o PSP. Handler usa MSP. Al entrar en una excepción el hardware guarda un marco básico y carga EXC_RETURN en LR.
**Búsqueda** msp psp xpsr, exc_return, ipsr, frame, exception, cortex-m
**Para recordar** Conserva LR antes de BL. IPSR identifica la excepción activa.
**Ver también** `arduino-due/proyecto-due`

#### Inspeccionar registros del núcleo

**Clave** `comprobar-contexto-m`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Inspeccionar registros del núcleo.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.thumb_func
estado_nucleo:
    mrs r0, msp
    mrs r1, psp
    mrs r2, ipsr
    mov r3, lr
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -dr fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El objeto contiene lecturas separadas de MSP, PSP e IPSR.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### Rutina de excepción

**Clave** `handler`
**Definición** El PIOC registra flancos del pulsador en ISR. El manejador reconoce el evento al leer ISR y comprueba la máscara de PC23 antes de iniciar el antirrebote.
**Búsqueda** pioc_handler, isr, antirrebote, reconocimiento, flanco, pc23, bx lr
**Para recordar** Una bandera de otro pin no constituye una pulsación en D7.
**Ver también** `arduino-due/proyecto-due`

#### Separar el evento de PC23 de otros eventos PIO

**Clave** `comprobar-handler`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Separar el evento de PC23 de otros eventos PIO.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.text
.thumb_func
reconocer_pioc:
    ldr r0, =0x400e1200
    ldr r0, [r0, #0x4c]
    tst r0, #(1 << 23)
    ite ne
    movne r0, #1
    moveq r0, #0
    bx lr
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -dr fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El fragmento lee ISR y calcula el indicador correspondiente a PC23.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### Temporizadores y RTC

**Clave** `temporizadores`
**Definición** El Timer Counter sirve para medir intervalos y capturar o comparar señales. El RTC conserva los campos de hora y calendario con el reloj lento.
**Búsqueda** tc0 rtc, timer counter, captura comparación, hora fecha, sam3x, 40080000
**Para recordar** Para intervalos del proyecto usa SysTick. Para hora de calendario consulta el RTC.
**Ver también** `arduino-due/proyecto-due`

#### Inspeccionar las bases de TC0 y RTC

**Clave** `comprobar-temporizadores`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Inspeccionar las bases de TC0 y RTC.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.section .rodata
.word 0x40080000, 0x400e1a60
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -s -j .rodata fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** Aparecen las bases del bloque TC0 y del RTC.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### DMA introductorio

**Clave** `dma`
**Definición** El controlador DMAC mueve datos entre direcciones sin una instrucción de la CPU por cada palabra. La CPU define el ancho, el incremento, la cantidad y la señal de finalización.
**Búsqueda** dma dmac, sam3x, irq39, descriptor, origen destino, transferencias
**Para recordar** Separa los búferes, la configuración del canal y la comprobación de fin.
**Ver también** `arduino-due/proyecto-due`

#### Preparar los búferes de una transferencia

**Clave** `comprobar-dma`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Preparar los búferes de una transferencia.
**Requisitos** GNU Arm para Cortex-M3
**Archivo** `fragmento.s`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.section .rodata
.balign 4
origen: .word 12, 9, 7, 5
.bss
.balign 4
destino: .space 16
```

```bash
arm-none-eabi-as -mcpu=cortex-m3 -mthumb -o fragmento.o fragmento.s
arm-none-eabi-objdump -h -s -j .rodata fragmento.o
arm-none-eabi-objdump -h -j .bss fragmento.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** El objeto declara cuatro palabras alineadas y reserva 16 bytes para un futuro destino.
**Evidencia** Inspecciona el objeto ensamblado. El proyecto enlazado muestra el uso de estos registros en la placa.


### Proyecto pulsador y LED

**Clave** `proyecto-due`
**Definición** En Arduino Due, la IRQ de PC23 inicia el antirrebote. SysTick valida la pulsación y alterna el LED integrado en PB27 mientras el parpadeo está habilitado.
**Búsqueda** atsam3x8e pulsador pc23, arduino due, proyecto led, pioc irq13, systick, d7 d13, due.bin
**Para recordar** Consulta README.md para la carga. El pulsador inicia una sola transición aunque se mantenga presionado.

#### Construir el proyecto de Arduino Due

**Clave** `comprobar-proyecto-due`
**Perfil** `armv7m-thumb`
**Entorno** `arduino-due`
**Objetivo** Construir el proyecto de Arduino Due.
**Requisitos** GNU Arm para Cortex-M3 y GNU Make. Arduino Due para observar el resultado físico
**Archivo** `start.s`
**Paquete** `arduino-due.zip`

```asm
.syntax unified
.cpu cortex-m3
.thumb
.section .isr_vector, "a", %progbits
.balign 256
.word __stack_top, Reset_Handler, Default_Handler, Default_Handler
.word Default_Handler, Default_Handler, Default_Handler, 0
.word 0, 0, 0, Default_Handler
.word Default_Handler, 0, Default_Handler, SysTick_Handler
.rept 13
.word Default_Handler
.endr
.word PIOC_Handler
.rept 31
.word Default_Handler
.endr

.section .text.reset, "ax", %progbits
.global Reset_Handler
.type Reset_Handler, %function
.thumb_func
Reset_Handler:
    cpsid i
    ldr r0, =0x400e1a54       @ WDT_MR
    movs r1, #1
    lsls r1, r1, #15
    str r1, [r0]

    ldr r0, =0xe000ed08       @ SCB_VTOR
    ldr r1, =0x00080000       @ tabla en flash
    str r1, [r0]
    dsb
    isb
    ldr r0, =__data_load
    ldr r1, =__data_start
    ldr r2, =__data_end
.Lcopiar:
    cmp r1, r2
    bhs .Ldatos
    ldr r3, [r0], #4
    str r3, [r1], #4
    b .Lcopiar

.Ldatos:
    ldr r0, =__bss_start
    ldr r1, =__bss_end
    movs r2, #0
.Lborrar:
    cmp r0, r1
    bhs .Liniciar
    str r2, [r0], #4
    b .Lborrar
.Liniciar:
    bl reloj_iniciar
    bl pio_iniciar
    bl systick_iniciar
    dsb
    cpsie i
.global en_espera
en_espera:
    wfi
    b en_espera
.size Reset_Handler, .-Reset_Handler

.type reloj_iniciar, %function
.thumb_func
reloj_iniciar:
    ldr r0, =0x400e0600       @ PMC
    ldr r1, [r0, #0x20]       @ CKGR_MOR: conservar el RC y la selección actual
    bic r1, r1, #0x00ff0000
    bic r1, r1, #0x0000ff00
    ldr r3, =0x00370801       @ KEY, MOSCXTST y MOSCXTEN
    orrs r1, r1, r3
    str r1, [r0, #0x20]
.Lxtal:
    ldr r2, [r0, #0x68]       @ PMC_SR
    tst r2, #1                 @ MOSCXTS
    beq .Lxtal

    ldr r3, [r0, #0x30]       @ PMC_MCKR
    bic r3, r3, #3
    orr r3, r3, #1            @ CSS = MAIN_CLK, conservar divisores
    str r3, [r0, #0x30]
.Lmain:
    ldr r2, [r0, #0x68]
    tst r2, #8                 @ MCKRDY
    beq .Lmain

    orr r1, r1, #0x01000000   @ MOSCSEL: cristal de la placa
    str r1, [r0, #0x20]
.Lseleccion:
    ldr r2, [r0, #0x68]
    tst r2, #0x00010000        @ MOSCSELS
    beq .Lseleccion
.Lsin_divisor:
    tst r2, #8
    bne .Laplicar
    ldr r2, [r0, #0x68]
    b .Lsin_divisor
.Laplicar:
    movs r1, #1
    str r1, [r0, #0x30]       @ MAIN_CLK / 1, 12 MHz
.Llisto:
    ldr r2, [r0, #0x68]
    tst r2, #8
    beq .Llisto
    bx lr
.size reloj_iniciar, .-reloj_iniciar

.type Default_Handler, %function
.thumb_func
Default_Handler:
    b Default_Handler
.ltorg
```

```asm pio.s
.syntax unified
.cpu cortex-m3
.thumb
.equ PIOB_BASE, 0x400e1000
.equ PIOC_BASE, 0x400e1200
.equ LED, 1 << 27              @ D13 / PB27
.equ BOTON, 1 << 23            @ D7 / PC23
.equ IRQ_PIOC, 1 << 13
.equ ESTABLE_MS, 30

.text
.global pio_iniciar
.type pio_iniciar, %function
.thumb_func
pio_iniciar:
    ldr r0, =0x400e0610        @ PMC_PCER0
    movw r1, #0x3000          @ PIOB y PIOC
    str r1, [r0]

    ldr r0, =PIOB_BASE
    mov.w r1, #LED
    str r1, [r0]              @ PER
    str r1, [r0, #0x34]       @ CODR: nivel inicial bajo
    str r1, [r0, #0x10]       @ OER

    ldr r0, =PIOC_BASE
    mov.w r1, #BOTON
    str r1, [r0, #0x44]       @ IDR
    str r1, [r0]              @ PER
    str r1, [r0, #0x14]       @ ODR: entrada
    str r1, [r0, #0x64]       @ PUER
    str r1, [r0, #0xb0]       @ AIMER
    str r1, [r0, #0xc0]       @ ESR
    str r1, [r0, #0xd0]       @ FELLSR

    ldr r0, =0xe000e40d       @ prioridad NVIC IRQ13
    movs r1, #0x80
    strb r1, [r0]
    ldr r0, =0xe000e100       @ NVIC_ISER0
    mov.w r1, #IRQ_PIOC
    str r1, [r0]

    ldr r0, =activo
    movs r1, #1
    str r1, [r0]
    b boton_armar

.global PIOC_Handler
.type PIOC_Handler, %function
.thumb_func
PIOC_Handler:
    ldr r0, =PIOC_BASE
    ldr r1, [r0, #0x4c]       @ ISR: lectura reconoce las fuentes
    tst r1, #BOTON
    beq .Lirq_ret
    mov.w r1, #BOTON
    str r1, [r0, #0x44]       @ deshabilitar el pin durante el antirrebote
    ldr r0, =fase_boton
    movs r1, #1
    str r1, [r0]
    ldr r0, =muestras
    movs r1, #0
    str r1, [r0]
.Lirq_ret:
    dsb
    bx lr
.size PIOC_Handler, .-PIOC_Handler

.type boton_armar, %function
.thumb_func
boton_armar:
    ldr r0, =fase_boton
    movs r1, #0
    str r1, [r0]
    ldr r0, =muestras
    str r1, [r0]
    ldr r0, =PIOC_BASE
    ldr r2, [r0, #0x4c]       @ limpiar eventos acumulados mientras estaba desarmado
    ldr r2, =0xe000e280       @ NVIC_ICPR0
    mov.w r1, #IRQ_PIOC
    str r1, [r2]
    mov.w r1, #BOTON
    str r1, [r0, #0x40]       @ IER
    bx lr

.global boton_muestrear
.type boton_muestrear, %function
.thumb_func
boton_muestrear:
    ldr r0, =fase_boton
    ldr r1, [r0]              @ 0 armado, 1 validar pulsación, 2 aguardar liberación
    cbz r1, .Lsalir
    ldr r2, =PIOC_BASE
    ldr r2, [r2, #0x3c]       @ PDSR
    tst r2, #BOTON
    beq .Lbajo
    cmp r1, #1
    beq boton_armar            @ pulso demasiado breve
    b .Lcontar
.Lbajo:
    cmp r1, #1
    beq .Lcontar
    ldr r2, =muestras
    movs r3, #0
    str r3, [r2]              @ mantener pulsado reinicia la cuenta de liberación
    bx lr
.Lcontar:
    ldr r2, =muestras
    ldr r3, [r2]
    adds r3, #1
    str r3, [r2]
    cmp r3, #ESTABLE_MS
    blo .Lsalir
    cmp r1, #2
    beq boton_armar

    movs r1, #2
    str r1, [r0]
    movs r3, #0
    str r3, [r2]
    ldr r0, =activo
    ldr r1, [r0]
    eor r1, r1, #1
    str r1, [r0]
    cbnz r1, .Lsalir
    ldr r0, =PIOB_BASE
    mov.w r1, #LED
    str r1, [r0, #0x34]       @ al pausar, apagar también un LED que estaba alto
.Lsalir:
    bx lr
.size boton_muestrear, .-boton_muestrear
.ltorg

.bss
.balign 4
.global activo, fase_boton
activo: .space 4
fase_boton: .space 4
muestras: .space 4
```

```asm systick.s
.syntax unified
.cpu cortex-m3
.thumb
.equ SYSTICK, 0xe000e010
.equ PIOB_BASE, 0x400e1000
.equ LED, 1 << 27
.equ TIEMPO_LED_MS, 250

.text
.global systick_iniciar
.type systick_iniciar, %function
.thumb_func
systick_iniciar:
    ldr r0, =0xe000ed23       @ prioridad de SysTick (SHPR3)
    movs r1, #0x80           @ igual a PIOC: no se interrumpen mutuamente
    strb r1, [r0]
    ldr r0, =SYSTICK
    movs r1, #0
    str r1, [r0]             @ detener mientras se programa
    movw r2, #11999          @ 12 MHz / 1000 - 1
    str r2, [r0, #4]         @ LOAD
    str r1, [r0, #8]         @ VAL
    movs r1, #7              @ CLKSOURCE | TICKINT | ENABLE
    str r1, [r0]
    bx lr

.global SysTick_Handler
.type SysTick_Handler, %function
.thumb_func
SysTick_Handler:
    push {r4, lr}            @ LR contiene EXC_RETURN
    ldr r0, =milis
    ldr r1, [r0]
    adds r1, #1
    str r1, [r0]
    bl boton_muestrear
    ldr r0, =activo
    ldr r0, [r0]
    cbz r0, .Lret

    ldr r0, =cuenta_led
    ldr r1, [r0]
    adds r1, #1
    cmp r1, #TIEMPO_LED_MS
    blo .Lguardar
    movs r1, #0
    ldr r2, =PIOB_BASE
    ldr r3, [r2, #0x38]      @ ODSR: latch de salida de PB27
    mov.w r4, #LED
    tst r3, r4
    ite eq
    streq r4, [r2, #0x30]    @ SODR
    strne r4, [r2, #0x34]    @ CODR
.Lguardar:
    str r1, [r0]
.Lret:
    dsb
    pop {r4, pc}
.size SysTick_Handler, .-SysTick_Handler
.ltorg

.bss
.balign 4
.global milis
milis: .space 4
cuenta_led: .space 4
```

```ld memory.ld
ENTRY(Reset_Handler)
MEMORY
{
    FLASH (rx)  : ORIGIN = 0x00080000, LENGTH = 512K
    SRAM0 (rwx) : ORIGIN = 0x20070000, LENGTH = 64K
}
__stack_top = ORIGIN(SRAM0) + LENGTH(SRAM0);

SECTIONS
{
    .isr_vector ORIGIN(FLASH) : { KEEP(*(.isr_vector)) } > FLASH
    .text : { *(.text.reset) *(.text*) *(.rodata*) . = ALIGN(4); } > FLASH
    .data : {
        __data_start = .;
        *(.data*)
        . = ALIGN(4);
        __data_end = .;
    } > SRAM0 AT> FLASH
    __data_load = LOADADDR(.data);
    .bss (NOLOAD) : {
        __bss_start = .;
        *(.bss*) *(COMMON)
        . = ALIGN(4);
        __bss_end = .;
    } > SRAM0
}
ASSERT(SIZEOF(.isr_vector) == 244, "Se requieren 61 entradas de vector")
ASSERT(__bss_end <= __stack_top - 2048, "SRAM insuficiente para la pila")
```

```makefile Makefile
ARM_AS ?= arm-none-eabi-as
ARM_LD ?= arm-none-eabi-ld
ARM_OBJCOPY ?= arm-none-eabi-objcopy
ASFLAGS := -g -mcpu=cortex-m3 -mthumb
OBJECTS := start.o pio.o systick.o

.PHONY: build clean
build: due.bin

due.elf: $(OBJECTS) memory.ld
	$(ARM_LD) -T memory.ld -Map due.map -o $@ $(OBJECTS)

due.bin: due.elf
	$(ARM_OBJCOPY) -O binary $< $@

%.o: %.s
	$(ARM_AS) $(ASFLAGS) -o $@ $<

clean:
	rm -f $(OBJECTS) due.elf due.bin due.map
```

```markdown README.md
# Pulsador y LED en Arduino Due

La referencia es Arduino Due con ATSAM3X8E. Este firmware arranca en Thumb desde la flash en 0x00080000, usa SRAM0 a partir de 0x20070000 y configura el cristal de 12 MHz como reloj principal. El LED integrado **L** está en D13 / PB27. D7 / PC23 recibe el pulsador activo en bajo.

## Compilar y cargar

1. Con Arm GNU Toolchain 13.3.Rel1 en PATH y GNU Make ejecuta `make build`. Obtendrás `due.elf` para depurar y `due.bin` para grabar. `arm-none-eabi-objdump -hf due.elf` permite revisar las secciones. [Toolchain de Arm](https://developer.arm.com/downloads/-/arm-gnu-toolchain-downloads)
2. Usa el puerto USB de programación. Instala Arduino SAM Boards 1.6.12, que trae BOSSA `1.6.1-arduino`. Cierra el monitor serie e identifica el puerto asignado a la placa antes de grabar. La grabación sustituye su programa. [Índice oficial de paquetes](https://downloads.arduino.cc/packages/package_index.json)
3. Abre y cierra el puerto a 1200 baudios para entrar a SAM-BA. En Linux, con el puerto ya identificado en la variable `puerto`, ejecuta `stty -F "$puerto" 1200 hupcl`. En macOS, el equivalente usa `stty -f "$puerto" 1200 hupcl`. Espera a que el puerto esté disponible y confirma de nuevo su nombre.
4. Con el `bossac` de Arduino en PATH, ejecuta `bossac --port="${puerto##*/}" -U false -e -w -v -b due.bin -R`. El programador verifica la escritura, selecciona arranque desde flash y reinicia la placa. [Receta de carga oficial](https://github.com/arduino/ArduinoCore-sam/blob/master/platform.txt#L512-L526)

## Conexión

Con la placa apagada, conecta un pulsador normalmente abierto entre D7 / PC23 y GND. El firmware habilita el pull-up de PC23. La entrada trabaja a 3.3 V. Usa el LED integrado D13 / PB27 como salida. [Pinout oficial](https://docs.arduino.cc/resources/pinouts/A000056-full-pinout.pdf)

## Resultado esperado

Al arrancar, el LED cambia de estado cada 250 ms con el cristal de 12 MHz. Pulsa D7 durante más de 30 ms para pausar y apagar el LED. Mantener el botón presionado conserva el estado. Después de una liberación estable, la siguiente pulsación reanuda el parpadeo.

Para documentar la prueba física, registra la versión de placa, el hash de `due.bin`, un ciclo inicial de parpadeo y dos pulsaciones largas separadas por más de 30 ms de liberación. Con un depurador conectado al puerto SWD/JTAG puedes observar `milis`, `fase_boton`, `activo` y los manejadores `SysTick_Handler` y `PIOC_Handler`.
```

```bash
make build
arm-none-eabi-objdump -hf due.elf
# Carga due.bin según el README.md del proyecto.
```

**Tipo de resultado** `estado`
**Resultado esperado** D13 alterna cada 250 ms. Una pulsación estable pausa y apaga el LED. La siguiente pulsación tras soltar reanuda el parpadeo.
**Evidencia** El procedimiento de observación y el puerto de programación están en README.md.


## Extensiones y rendimiento

**Clave** `extensiones`

### Definición

**Clave** `definicion`
**Definición** VFP y FP escalar operan con valores de coma flotante. Advanced SIMD (NEON) opera en varios carriles de un vector. Los accesos exclusivos y las barreras controlan aspectos distintos de la concurrencia. La ISA y las extensiones de la CPU determinan qué instrucciones admite cada perfil.
**Búsqueda** extensiones ARM, rendimiento, VFP, punto flotante, NEON, SIMD, atomics, barreras
**Para recordar** Declara la CPU, las extensiones y el entorno antes de ensamblar. Comprueba los resultados antes de medir el rendimiento.
**Ver también** `extensiones/vfp`, `extensiones/neon`, `extensiones/exclusivos`, `extensiones/rendimiento`

#### Identificar los bits de un valor FP

**Clave** `identificar-bits-fp`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Mover 1.0 de un registro FP a uno entero sin convertir su valor numérico.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53 y FP.
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    fmov s0, #1.0
    fmov w1, s0
    mov w2, #0x3f800000
    cmp w1, w2
    cset w0, ne
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** W1 contiene 0x3f800000, la representación de 1.0 en precisión simple. El estado es 0.
**Estado Linux** 0
**Evidencia** El estado comprueba la representación copiada por FMOV. Una conversión a entero daría 1.

### VFP y coma flotante

**Clave** `vfp`
**Definición** En A32, VFPv2 ofrece operaciones escalares de precisión simple y doble. ARM1176JZF-S incorpora VFPv2. Sus registros S tienen 32 bits y sus registros D, 64 bits. En este perfil, D0–D15 comparten almacenamiento con S0–S31.
**Búsqueda** vfpv2, ARM1176JZF-S, vadd.f64, vcmp, vmrs, fpscr, coma flotante
**Para recordar** VCMP escribe sus indicadores en FPSCR. VMRS los copia a APSR para que una condición A32 pueda usarlos.
**Nota** VFPv2 requiere que el entorno habilite la unidad. En Linux la prepara el kernel. El ejemplo es A32 escalar. Cortex-M0 y Cortex-M3 carecen de esta FPU. La convención de llamada para argumentos FP depende de la ABI.
**Ver también** `aapcs32/abi-float`, `extensiones/fp-a64`

#### Sumar dos dobles en ARM1176

**Clave** `sumar-dobles`
**Perfil** `armv6-a32`
**Entorno** `linux-eabi`
**Objetivo** Sumar 1.5 y 2.25 en D2 y comparar el resultado con 3.75.
**Requisitos** GNU Binutils para Linux ARM EABI y QEMU user-mode con CPU ARM1176 y VFPv2.
**Archivo** `main.s`

```asm
.syntax unified
.cpu arm1176jzf-s
.fpu vfpv2
.arm
.text
.global _start
_start:
    vldr d0, uno
    vldr d1, dos
    vldr d3, referencia
    vadd.f64 d2, d0, d1
    vcmp.f64 d2, d3
    vmrs APSR_nzcv, FPSCR
    mov r0, #0
    movne r0, #1
    mov r7, #1
    svc #0

.balign 8
uno:        .double 1.5
dos:        .double 2.25
referencia: .double 3.75
```

```bash
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -mfpu=vfpv2 -o main.o main.s &&
  arm-linux-gnueabi-ld -e _start -o main main.o &&
  { qemu-arm -cpu arm1176 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** D2 contiene 3.75 y el proceso termina con estado 0. Con VSUB en lugar de VADD, D2 contiene −0.75 y el estado es 1.
**Estado Linux** 0
**Evidencia** Los tres valores son fracciones binarias exactas. La comparación y el código de salida comprueban el resultado del programa enlazado.

### FP escalar A64

**Clave** `fp-a64`
**Definición** En A64, una operación FP escalar puede usar S para 32 bits o D para 64 bits. Son vistas bajas de los registros V de 128 bits. FADD, FSUB, FMUL y FDIV especifican su precisión mediante los operandos.
**Búsqueda** FP escalar, fmul, fmov, fcmp, FPCR, FPSR, aarch64, precisión simple
**Para recordar** FCMP actualiza NZCV directamente. Una comparación con NaN es no ordenada y requiere que se interpreten las condiciones de coma flotante.
**Nota** El ejemplo presupone FP habilitado. FPCR controla, entre otros comportamientos, el modo de redondeo. FPSR registra estados de excepción.
**Ver también** `extensiones/vfp`, `extensiones/neon`, `aarch64/nzcv-a64`

#### Multiplicar en precisión simple

**Clave** `multiplicar-escalares`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Calcular 1.5 × 2.25 en S2 y compararlo con 3.375.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53 y FP.
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    fmov s0, #1.5
    fmov s1, #2.25
    fmul s2, s0, s1
    fmov s3, #3.375
    fcmp s2, s3
    cset w0, ne
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** S2 contiene 3.375. El estado es 0. Cambiar FMUL por FADD da 3.75 y el estado es 1.
**Estado Linux** 0
**Evidencia** El programa comprueba un caso exacto de precisión simple con FCMP y el estado de salida.

### Advanced SIMD (NEON)

**Clave** `neon`
**Definición** Advanced SIMD aplica una operación a varios carriles en una instrucción. En A64, V0.4S representa cuatro carriles de 32 bits del registro V0. ADD con esta forma suma enteros por carril con resultado modular. FADD interpreta los carriles como números de coma flotante.
**Búsqueda** simd neon carriles, advanced simd, v0.4s, vector de cuatro elementos, aarch64
**Para recordar** Comprueba todos los carriles. El ancho del vector y el tamaño de cada elemento son parte de la instrucción.
**Nota** La receta requiere Advanced SIMD. La disponibilidad de VFPv2 en el ARM1176 solo permite las operaciones de coma flotante de ese perfil. En AArch64, Linux expone FP y ASIMD mediante HWCAP para detectar capacidades en tiempo de ejecución.
**Ver también** `extensiones/fp-a64`, `extensiones/acceso-eficiente`, `extensiones/rendimiento`

#### Sumar y verificar cuatro carriles

**Clave** `sumar-cuatro-carriles`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Sumar dos vectores de cuatro palabras y comprobar los cuatro elementos de la salida.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53 y Advanced SIMD.
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adr x1, a
    adr x2, b
    ldr q0, [x1]
    ldr q1, [x2]
    add v2.4s, v0.4s, v1.4s

    adr x1, referencia
    ldr q3, [x1]
    cmeq v3.4s, v2.4s, v3.4s
    uminv s3, v3.4s
    fmov w3, s3
    cmn w3, #1
    cset w0, ne
    mov x8, #93
    svc #0

.section .rodata
.balign 16
a:          .word 1, 2, 3, 4
b:          .word 10, 20, 30, 40
referencia: .word 11, 22, 33, 44
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** V2.4S contiene [11, 22, 33, 44]. CMEQ genera cuatro máscaras y UMINV comprueba que todas sean 0xffffffff. El estado es 0. Cambiar la referencia de un solo carril hace que el estado sea 1.
**Estado Linux** 0
**Evidencia** El oráculo revisa cada elemento antes de convertir las máscaras en un estado de salida.

### Cargas y almacenes exclusivos

**Clave** `exclusivos`
**Definición** En A64, LDAXR carga un dato y establece una reserva de acceso exclusivo con semántica acquire. STLXR intenta el almacén con semántica release y escribe 0 si tuvo éxito o 1 si falló. Con una operación de lectura, modificación y escritura, se vuelve a cargar y calcular al reintentar.
**Búsqueda** ldaxr stlxr, ldxr stxr, clrex, atómicos, monitor exclusivo, read modify write, concurrencia
**Para recordar** Comprueba el registro de estado del almacén. Una reserva puede perderse y el reintento empieza con otra carga exclusiva.
**Nota** Usa memoria normal compartida y alineada al ancho del acceso. CLREX abandona la reserva del contexto que ejecuta la instrucción. El perfil de esta receta usa el par exclusivo de Armv8-A, sin depender de las instrucciones atómicas LSE de Armv8.1-A.
**Ver también** `extensiones/barreras`, `extensiones/acceso-eficiente`, `aapcs64/argumentos-a64`

#### Forzar un fallo y volver a incrementar

**Clave** `reintentar-incremento`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Observar que STLXR falla tras CLREX, comprobar que respetó el valor anterior y llamar a una rutina que reintenta hasta actualizarlo.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adr x0, contador
    ldaxr w1, [x0]
    add w1, w1, #1
    clrex
    stlxr w2, w1, [x0]
    cmp w2, #1
    b.ne .Lerror
    ldr w1, [x0]
    cmp w1, #41
    b.ne .Lerror

    bl incrementar
    adr x0, contador
    ldr w1, [x0]
    cmp w1, #42
    cset w0, ne
    b .Lsalir
.Lerror:
    mov w0, #1
.Lsalir:
    mov x8, #93
    svc #0

.data
.balign 4
contador: .word 41
```

```asm incrementar.s
.arch armv8-a
.text
.global incrementar
.type incrementar, %function
incrementar:
.Lreintentar:
    ldaxr w1, [x0]
    add w1, w1, #1
    stlxr w2, w1, [x0]
    cbnz w2, .Lreintentar
    ret
.size incrementar, .-incrementar
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-as -march=armv8-a -o incrementar.o incrementar.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o incrementar.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El primer STLXR devuelve 1 y el contador sigue en 41. La rutina hace un almacén exclusivo exitoso y el contador queda en 42. El proceso termina con estado 0.
**Estado Linux** 0
**Evidencia** CLREX vuelve reproducible el caso de reserva perdida en un solo hilo. La rutina también puede vincularse con hilos POSIX para comprobar el total de incrementos bajo concurrencia.

### Barreras DMB, DSB e ISB

**Clave** `barreras`
**Definición** DMB ordena accesos a memoria según el dominio y tipo de acceso especificados. DSB exige además que los accesos pertinentes hayan completado antes de continuar. ISB sincroniza la ejecución de instrucciones posteriores con el contexto actualizado de la CPU.
**Búsqueda** dmb dsb isb, memory barrier, dmb ish, inner shareable, orden de memoria, sincronización
**Para recordar** Elige la barrera según qué debe observarse y en qué dominio. ISH indica el dominio interno compartido.
**Nota** Para publicar hacia otro núcleo en memoria normal compartida, un emisor puede escribir el dato, ejecutar DMB ISH y publicar la marca. Un receptor que lee la marca publicada ejecuta DMB ISH antes de leer el dato. LDAR y STLR permiten expresar el acquire y release de la marca en A64. Una barrera por sí sola no convierte una actualización de varios pasos en atómica.
**Ver también** `extensiones/exclusivos`, `bare-metal/mmio`

#### Recorrer el patrón de publicación

**Clave** `publicar-con-dmb`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Escribir el dato antes de publicar una marca y leerlo después de comprobar la marca.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adr x1, datos
    mov w2, #42
    str w2, [x1]
    dmb ish
    mov w2, #1
    str w2, [x1, #4]

    ldr w2, [x1, #4]
    cmp w2, #1
    b.ne .Lerror
    dmb ish
    ldr w2, [x1]
    cmp w2, #42
    cset w0, ne
    b .Lsalir
.Lerror:
    mov w0, #1
.Lsalir:
    mov x8, #93
    svc #0

.data
.balign 4
datos: .word 0, 0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La marca vale 1, el dato leído vale 42 y el estado es 0.
**Estado Linux** 0
**Evidencia** Ambos papeles se ejecutan en un solo hilo para comprobar el resultado del ejemplo. La observación del orden entre núcleos requiere un experimento concurrente y un análisis del modelo de memoria.

### Alineación y acceso eficiente

**Clave** `acceso-eficiente`
**Definición** Una dirección se alinea a N bytes cuando es múltiplo de N. En A64, LDP carga dos elementos consecutivos. El ancho de los registros seleccionados determina el ancho de cada elemento.
**Búsqueda** alineación, balign, ldp, acceso eficiente, layout, dirección alineada, memoria normal
**Para recordar** Respeta los requisitos de la instrucción y del tipo de memoria. Diseña el acceso alrededor del tamaño y la disposición de los datos.
**Nota** A64 admite muchos accesos desalineados a memoria normal según su configuración. Los accesos exclusivos necesitan alineación natural y los accesos a memoria de dispositivo pueden fallar si están desalineados. Una alineación mayor elegida por el programa puede ayudar a controlar qué límites atraviesa el dato. Su efecto en el tiempo depende del procesador y del patrón de acceso.
**Ver también** `direccionamiento/alineacion`, `aapcs64/pares`, `extensiones/rendimiento`

#### Alinear y cargar dos palabras

**Clave** `cargar-par-alineado`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Comprobar una dirección alineada a 16 bytes y cargar de ella las dos palabras con LDP.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adr x1, par
    tst x1, #15
    b.ne .Lerror
    ldp w2, w3, [x1]
    add w2, w2, w3
    cmp w2, #42
    cset w0, ne
    b .Lsalir
.Lerror:
    mov w0, #1
.Lsalir:
    mov x8, #93
    svc #0

.section .rodata
.byte 0
.balign 16
par: .word 17, 25
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** LDP carga 17 y 25, cuya suma es 42. El estado es 0. Si desplazas X1 un byte, el programa devuelve 1 antes de LDP.
**Estado Linux** 0
**Evidencia** La prueba comprueba tanto la condición de alineación elegida como el contenido cargado. Los 16 bytes son una decisión de este ejemplo.

### Medición y límites del simulador

**Clave** `rendimiento`
**Definición** El recuento de instrucciones y el tiempo medido responden a preguntas distintas. El primero describe el recorrido ejecutado. El segundo depende, entre otros factores, de la implementación de la CPU, la memoria, el sistema y las entradas.
**Búsqueda** ciclos simulador qemu, instrucción, benchmark, perf stat, rendimiento, medir en hardware
**Para recordar** Comprueba la equivalencia primero. Compara el tiempo o los ciclos con repeticiones sobre el sistema que se quiere caracterizar.
**Nota** QEMU sirve para reproducir el resultado y examinar el flujo. Sus tiempos, y los de la vista previa de AllDoc, no representan los ciclos de un procesador físico. En hardware, mide cada variante por separado con la misma entrada y los mismos ajustes de compilación. Registra el modelo de CPU, el tamaño del vector y la variabilidad entre repeticiones. Usa el PMU para ciclos e instrucciones si el sistema ofrece los contadores. Las cuatro palabras de esta receta sirven para comprobar el algoritmo. Para medir, usa un trabajo que se distinga del coste de iniciar el proceso.
**Ver también** `extensiones/acceso-eficiente`, `extensiones/neon`, `linux-aarch64/qemu-a64`

#### Comparar dos recorridos con la misma suma

**Clave** `comparar-recorridos`
**Perfil** `armv8a-a64`
**Entorno** `linux-aarch64`
**Objetivo** Sumar cuatro palabras de una en una y luego por pares. Comparar ambos resultados e inspeccionar cómo cambia el cuerpo de cada bucle.
**Requisitos** GNU Binutils para Linux AArch64 y QEMU user-mode con CPU Cortex-A53.
**Archivo** `main.s`

```asm
.arch armv8-a
.text
.global _start
_start:
    adr x1, datos
    mov w2, #4
    bl sumar_escalar
    mov w19, w0

    adr x1, datos
    mov w2, #2
    bl sumar_pares
    cmp w0, w19
    b.ne .Lerror
    cmp w0, #10
    cset w0, ne
    b .Lsalir
.Lerror:
    mov w0, #1
.Lsalir:
    mov x8, #93
    svc #0

sumar_escalar:
    mov w0, #0
.Luno:
    ldr w3, [x1], #4
    add w0, w0, w3
    subs w2, w2, #1
    b.ne .Luno
    ret

sumar_pares:
    mov w0, #0
.Ldos:
    ldp w3, w4, [x1], #8
    add w0, w0, w3
    add w0, w0, w4
    subs w2, w2, #1
    b.ne .Ldos
    ret

.section .rodata
.balign 16
datos: .word 1, 2, 3, 4
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s &&
  aarch64-linux-gnu-ld -e _start -o main main.o &&
  aarch64-linux-gnu-objdump -d main &&
  { qemu-aarch64 -cpu cortex-a53 ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Ambos recorridos suman 10 y el estado es 0. En el desensamblado se ven 4 instrucciones por vuelta escalar (4 vueltas) y 5 por vuelta por pares (2 vueltas). El recuento de 16 y 10 corresponde solo al cuerpo de cada bucle.
**Estado Linux** 0
**Evidencia** El programa compara ambos resultados con una referencia. El recuento se deduce del desensamblado y del número de iteraciones de esta entrada fija.


## Fuentes

- [Arm Instruction Set Reference Guide, ADD](https://documentation-service.arm.com/static/6245c734b059dc5ff9a8bdab#page=172)
- [GNU as 2.44, directivas de ARM](https://sourceware.org/binutils/docs-2.44/as/ARM-Directives.html)
- [QEMU, emulación en modo usuario](https://www.qemu.org/docs/master/user/main.html)
- [SDD de ASM ARM](asm-arm-sdd.md)
- [Arm, guía de Cortex-M0 DUI0497A](https://developer.arm.com/documentation/dui0497/a/)
- [Arm1176JZF-S Technical Reference Manual](https://developer.arm.com/documentation/ddi0301/latest/)
- [GNU as 2.44, pseudoinstrucciones ARM](https://sourceware.org/binutils/docs-2.44/as/ARM-Opcodes.html)
- [Arm, resumen de instrucciones de Cortex-M0](https://documentation-service.arm.com/static/5e8e294afd977155116a6a5b?token=#page=36)
- [Arm, transferencias múltiples A32 y T32](https://documentation-service.arm.com/static/5e7b6a6216d2907d594035c4?token=#page=178)
- [Arm, AAPCS32](https://github.com/ARM-software/abi-aa/blob/main/aapcs32/aapcs32.rst). Registros preservados, alineación en interfaces públicas, parámetros, agregados y PCS VFP.
- [GCC, opciones de ARM](https://gcc.gnu.org/onlinedocs/gcc/ARM-Options.html). Selección de CPU, estado y convención de punto flotante.
- [QEMU user 8.2, implementación de GDB](https://github.com/qemu/qemu/blob/v8.2.0/gdbstub/user.c). Conexión por socket Unix para inspeccionar el ELF Linux.
- [QtARMSim 2.0.4](https://pypi.org/project/qtarmsim/2.0.4/). Instalación y backend integrado.
- [Introducción a la arquitectura de computadores con QtARMSim y Arduino](https://lorca.act.uji.es/libro/introARM/introARM_2020.pdf). Capítulo 2 y apéndice C sobre la simulación, la parada con WFI y las rutinas del firmware.
- [Linux, tabla de syscalls ARM](https://github.com/torvalds/linux/blob/master/arch/arm/tools/syscall.tbl). Números de exit, read, write y getpid.
- [Arm, A64 ISA](https://developer.arm.com/documentation/102374/latest/). Anchura de registros, efectos de W y X, condiciones, cargas y saltos.
- [Arm, AAPCS64](https://github.com/ARM-software/abi-aa/blob/main/aapcs64/aapcs64.rst). Argumentos, preservación de X19–X29 y alineación de SP.
- [GNU as 2.43, directivas de AArch64](https://sourceware.org/binutils/docs-2.43/as/AArch64-Directives.html). Selección de arquitectura para las recetas.
- [Linux, tabla genérica de syscalls que usa AArch64](https://github.com/torvalds/linux/blob/master/include/uapi/asm-generic/unistd.h). read 63, write 64 y exit 93.

- [Arm, Cortex-M3 Devices Generic User Guide](https://developer.arm.com/documentation/dui0552/latest/). Reset, tabla de vectores, SysTick, excepciones y Thumb-2.
- [Texas Instruments, memoria del LM3S6965](https://www.ti.com/lit/ds/symlink/lm3s6965.pdf#page=72). Mapa de flash y SRAM aplicado al laboratorio.
- [QEMU, Stellaris LM3S6965EVB](https://www.qemu.org/docs/master/system/arm/stellaris.html). Máquina para observar el arranque y el resultado.

- [BCM2835 ARM Peripherals](https://datasheets.raspberrypi.com/bcm2835/bcm2835-peripherals.pdf). Mapa ARM de GPIO, IRQ y System Timer.
- [Raspberry Pi Zero, esquema oficial v1.3](https://pip-assets.raspberrypi.com/categories/579-raspberry-pi-zero/documents/RP-008366-DS-1-raspberry-pi-zero-reduced-schematics.pdf). Conector J8 y GPIO.
- [Raspberry Pi, archivos y configuración de arranque](https://www.raspberrypi.com/documentation/computers/config_txt.html). Nombre de kernel y firmware para Zero.
- [ARM1176JZF-S, descripción de VBAR](https://documentation-service.arm.com/static/5e8e294efd977155116a6ca3#page=230). Selección de base de vectores mediante CP15.

- [Microchip SAM3X/SAM3A, Atmel-11057C](https://ww1.microchip.com/downloads/en/DeviceDoc/Atmel-11057-32-bit-Cortex-M3-Microcontroller-SAM3X-SAM3A_Datasheet.pdf). Mapa de memoria, PMC, PIO, TC, RTC y DMAC del SAM3X8E.
- [Arduino Due, pinout oficial](https://docs.arduino.cc/resources/pinouts/A000056-full-pinout.pdf). D7/PC23 y D13/PB27.
- [ArduinoCore-sam, carga BOSSA](https://github.com/arduino/ArduinoCore-sam/blob/master/platform.txt#L512-L526). Parámetros de escritura y reinicio.

- [Arm, Cortex-A53 Technical Reference Manual](https://developer.arm.com/documentation/ddi0500/latest/). Perfil Armv8-A de referencia y unidades de coma flotante y Advanced SIMD.
- [Arm, ARM1176JZF-S Technical Reference Manual](https://developer.arm.com/documentation/ddi0301/latest/). VFPv2 en el ARM1176JZF-S.
- [Arm, referencia rápida de NEON](https://developer.arm.com/community/arm-community-blogs/b/operating-systems-blog/posts/arm-neon-programming-quick-reference). Carriles y sintaxis vectorial A64.
- [Arm, modelo de memoria Armv8-A](https://developer.arm.com/documentation/102376/latest/). Orden, dominios, barreras y accesos exclusivos.
- [Linux, HWCAP en AArch64](https://docs.kernel.org/arch/arm64/elf_hwcaps.html). Detección de FP y ASIMD en espacio de usuario.
- [QEMU, recuento de instrucciones en TCG](https://www.qemu.org/docs/master/devel/tcg-icount.html). Diferencia entre recuento de instrucciones y ciclos físicos.
