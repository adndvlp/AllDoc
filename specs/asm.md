# ASM x86/x64

## Transferencia y direccionamiento

**Clave** `transferencia`

### Definición

**Clave** `definicion`
**Definición** Las instrucciones de transferencia copian datos entre registros y memoria, o cargan un valor inmediato. El modo de direccionamiento indica cómo se calcula la dirección de un operando en memoria.
**Búsqueda** ensamblador, asm, x86, x64, amd64, ia-32, nasm, transferencia, direccionamiento
**Para recordar** `[dato]` designa el contenido de memoria en la dirección de `dato`. La etiqueta identifica la dirección.

#### Leer un valor de memoria

**Clave** `leer-memoria`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer los cuatro bytes de `dato` en `EDI` y usar el valor como estado de salida.
**Archivo** `main.asm`

```nasm
bits 64
default rel
global _start

section .rodata
dato: dd 7

section .text
_start:
    mov edi, [dato]
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado de salida: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado de salida 7. El propio programa no escribe en stdout.

### MOV

**Clave** `mov`
**Definición** `MOV destino, fuente` copia el valor del operando fuente al destino y conserva los flags de estado.
**Búsqueda** mov, copiar, mover, eax, rax, registros, operandos, zero extension, nasm
**Para recordar** En x86-64, escribir en `EAX` pone a cero los 32 bits altos de `RAX`.
**Nota** El `MOV` general admite un registro o memoria como destino y un registro, memoria o un inmediato como fuente, según la forma. Una copia entre dos ubicaciones de memoria requiere un registro intermedio. Especifica el tamaño con `byte`, `word`, `dword` o `qword` si no se deduce del otro operando.

#### Escritura de EAX en modo de 64 bits

**Clave** `escritura-eax-64`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar qué ocurre con la parte alta de `RAX` al escribir `EAX`.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov rax, -1
    mov eax, 42
    mov rdi, rax
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado de salida: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado de salida 42. Para observar `RAX = 0x000000000000002a` antes de que cambie, abre `gdb ./main` y usa `break _start`, `run`, dos veces `si` y `p/x $rax`.

## Fuentes

- [Intel 64 and IA-32 Architectures Software Developer’s Manual, revisión 093](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html), vol. 1, registros generales, y vol. 2, `MOV`.
- [NASM 3.02, sintaxis y referencias a memoria](https://www.nasm.us/doc/nasm03.html).
