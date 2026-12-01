# ASM ARM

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
**Evidencia** La ficha muestra estados esperados. El paso `printf` de la receta los hace visibles en la terminal.

## Fuentes

- [Arm Instruction Set Reference Guide, ADD](https://documentation-service.arm.com/static/6245c734b059dc5ff9a8bdab#page=172)
- [GNU as 2.44, directivas de ARM](https://sourceware.org/binutils/docs-2.44/as/ARM-Directives.html)
- [QEMU, emulación en modo usuario](https://www.qemu.org/docs/master/user/main.html)
- [SDD de ASM ARM](asm-arm-sdd.md)
