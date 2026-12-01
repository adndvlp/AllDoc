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
