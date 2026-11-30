# ASM x86/x64

## Fundamentos

**Clave** `fundamentos`

### Definición

**Clave** `definicion`
**Definición** El ensamblador expresa instrucciones de una arquitectura con mnemónicos y permite nombrar direcciones y datos con etiquetas.
**Búsqueda** ensamblador x86, lenguaje ensamblador, assembly, código máquina, isa
**Para recordar** NASM convierte el texto en bytes. La CPU ejecuta los bytes de las instrucciones.

#### Terminar un proceso con un estado conocido

**Clave** `estado-de-proceso`
**Perfil** `nasm-linux-x64`
**Objetivo** Identificar las instrucciones que cargan los argumentos de una llamada y la instrucción que la solicita.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov edi, 7
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado de salida: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado de salida 7.

### CPU, ISA y código máquina

**Clave** `cpu-isa`
**Definición** La ISA define las instrucciones, registros y efectos que un programa puede observar. Distintos procesadores pueden implementar la misma ISA.
**Búsqueda** cpu, procesador, arquitectura del conjunto de instrucciones, isa, opcode, mnemónico, código máquina
**Para recordar** El mnemónico indica la operación. Los operandos también influyen en su codificación.

#### Inspeccionar los bytes de dos instrucciones

**Clave** `bytes-mov-ret`
**Perfil** `nasm-linux-x64`
**Objetivo** Ver la codificación de `mov eax, 42` y `ret` en un archivo de bytes.
**Archivo** `main.asm`

```nasm
bits 64
mov eax, 42
ret
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `b8 2a 00 00 00 c3`. Los primeros cinco bytes codifican `mov eax, 42` y `c3` codifica `ret`.

### x86, IA-32 y x86-64

**Clave** `arquitecturas`
**Definición** x86 es una familia de arquitecturas. IA-32 designa el perfil de 32 bits y x86-64, conocido también como AMD64 o Intel 64, lo amplía con registros y direccionamiento de 64 bits.
**Búsqueda** x86, x64, amd64, intel 64, ia-32, i386, elf32, elf64, 32 bits, 64 bits
**Para recordar** Confirma la arquitectura del objeto y la ABI del programa antes de enlazar o ejecutar.
**Nota** `EAX` y este par de instrucciones existen en ambos perfiles. NASM selecciona el modo de codificación predeterminado a partir del formato ELF.

#### Obtener dos objetos de la misma fuente

**Clave** `comparar-clases-elf`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar la clase y arquitectura de dos objetos ensamblados para perfiles distintos.
**Archivo** `main.asm`

```nasm
section .text
global valor
valor:
    mov eax, 42
    ret
```

```bash
nasm -f elf32 main.asm -o ia32.o &&
  nasm -f elf64 main.asm -o x64.o &&
  readelf -h ia32.o x64.o
```

**Tipo de resultado** `salida`
**Resultado esperado** `ia32.o` indica `ELF32` e `Intel 80386`. `x64.o` indica `ELF64` y `Advanced Micro Devices X86-64` con la salida de GNU readelf en inglés.

### Modos y privilegios

**Clave** `modos`
**Definición** El modo de ejecución define las reglas de decodificación y direccionamiento. El nivel de privilegio determina qué operaciones puede realizar el código.
**Búsqueda** modo real, modo protegido, modo largo, modo compatibilidad, ring 3, ring 0, kernel, usuario, syscall, cpl
**Para recordar** En Linux x86-64 un programa de usuario solicita servicios del kernel con `syscall` y la ABI de Linux.
**Nota** El modo largo incluye el modo de 64 bits y el de compatibilidad. En Linux, el código de usuario suele ejecutarse en nivel 3 y el kernel en nivel 0.

#### Solicitar al kernel terminar el proceso

**Clave** `salida-desde-usuario`
**Perfil** `nasm-linux-x64`
**Objetivo** Llamar a `exit` desde un ejecutable de usuario de Linux x86-64.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o && ld -m elf_x86_64 -o main main.o && ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado de salida 0. La llamada `exit` finaliza el proceso de este ejemplo.

### Binario y hexadecimal

**Clave** `bases`
**Definición** Binario y hexadecimal representan números en bases 2 y 16. Un dígito hexadecimal representa cuatro bits.
**Búsqueda** binario, hexadecimal, decimal, base 2, base 16, 0x, 0b, conversión
**Para recordar** Dos dígitos hexadecimales representan un byte. `00101010` en binario equivale a `2a` en hexadecimal.

#### Guardar 42 escrito en tres bases

**Clave** `tres-literales-mismo-byte`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar tres literales equivalentes y comprobar los bytes que producen.
**Archivo** `main.asm`

```nasm
db 0b00101010, 0x2A, 42
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `2a 2a 2a`. Cada expresión genera un byte con el mismo valor.

### Byte, word, dword y qword

**Clave** `tamanos`
**Definición** En NASM, `byte`, `word`, `dword` y `qword` representan tamaños de 8, 16, 32 y 64 bits, respectivamente.
**Búsqueda** byte, word, dword, qword, tamaño de dato, ancho, db, dw, dd, dq
**Para recordar** `DB`, `DW`, `DD` y `DQ` emiten 1, 2, 4 y 8 bytes por valor entero, respectivamente.

#### Medir cuatro tamaños de dato

**Clave** `sumar-tamanos`
**Perfil** `nasm-linux-x64`
**Objetivo** Emitir el valor 1 en cada ancho y medir cuántos bytes ocupa el conjunto.
**Archivo** `main.asm`

```nasm
db 1
dw 1
dd 1
dq 1
```

```bash
nasm -f bin main.asm -o main.bin && wc -c < main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `15` bytes en total.

### Enteros con y sin signo

**Clave** `enteros`
**Definición** Un patrón de bits puede representar un entero sin signo o uno con signo en complemento a dos. Para 8 bits, los rangos son 0 a 255 y −128 a 127, respectivamente.
**Búsqueda** signed, unsigned, entero con signo, entero sin signo, complemento a dos, rangos, 0xff
**Para recordar** Los bits de `0xff` se leen como 255 sin signo y como −1 con signo en 8 bits.

#### Comparar el patrón de −1 con el de 255

**Clave** `mismo-patron-ff`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar las dos interpretaciones de un byte y comparar su representación.
**Archivo** `main.asm`

```nasm
db -1, 255
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `ff ff`. Ambas expresiones generan el mismo patrón de 8 bits.

### Little-endian

**Clave** `little-endian`
**Definición** En x86, un dato de varios bytes se guarda con el byte menos significativo en la dirección más baja.
**Búsqueda** little-endian, endianness, orden de bytes, byte menos significativo, memoria, x86
**Para recordar** El valor hexadecimal `0x12345678` aparece en memoria como `78 56 34 12` al leer direcciones ascendentes.

#### Leer los bytes de un dword

**Clave** `orden-dword`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar un dato de 32 bits y observar el orden de sus cuatro bytes.
**Archivo** `main.asm`

```nasm
dd 0x12345678
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `78 56 34 12` del primer byte al último.

## Herramientas

**Clave** `herramientas`

### Definición

**Clave** `definicion`
**Definición** NASM ensambla el código fuente y el enlazador GNU ld combina objetos y resuelve referencias para formar un ejecutable. El cargador de Linux prepara el proceso a partir de ese archivo.
**Búsqueda** herramientas asm, toolchain, nasm, linker, cargador, objeto, ejecutable, elf64
**Para recordar** Guarda por separado la fuente `main.asm`, el objeto `main.o` y el ejecutable `main`.

#### Distinguir el objeto del ejecutable

**Clave** `objeto-y-ejecutable`
**Perfil** `nasm-linux-x64`
**Objetivo** Construir ambos archivos y comparar su tipo en el encabezado ELF.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  readelf -h main.o main
```

**Tipo de resultado** `salida`
**Resultado esperado** El encabezado de `main.o` identifica un objeto reubicable (`REL`) y el de `main` un ejecutable (`EXEC`).

### Instalación y versiones

**Clave** `instalacion`
**Definición** Para seguir las fichas iniciales usa GNU/Linux x86-64 con NASM, GNU Binutils y GDB. Binutils incluye `ld`, `objdump` y `readelf`.
**Búsqueda** instalar nasm, apt, debian, ubuntu, binutils, gdb, versiones, linux, wsl, macos
**Para recordar** Registra `uname -m`, `nasm -v` y `ld --version` cuando compartas un resultado.
**Nota** En Debian o Ubuntu usa los comandos del ejemplo. En Windows x86-64 puedes usar WSL con una distribución Linux x86-64. En macOS prepara una máquina virtual o emulador con Linux x86-64 para ejecutar estos ELF.

#### Preparar las herramientas y ensamblar un archivo mínimo

**Clave** `instalar-y-comprobar`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar las versiones instaladas y que NASM acepta una fuente en formato ELF64.
**Archivo** `main.asm`

```nasm
section .text
    nop
```

```bash
sudo apt update &&
  sudo apt install nasm binutils gdb &&
  uname -m && nasm -v && ld --version && gdb --version &&
  nasm -f elf64 main.asm -o main.o
```

**Tipo de resultado** `salida`
**Resultado esperado** `uname -m` muestra `x86_64`, las herramientas imprimen sus versiones y NASM genera `main.o`.

### NASM

**Clave** `nasm`
**Definición** NASM ensambla código x86 en sintaxis Intel. La opción `-f` fija el formato de salida y `-o` fija el nombre del archivo.
**Búsqueda** nasm, netwide assembler, sintaxis intel, ensamblador, -f, -o, listado, -l
**Para recordar** Usa `-f elf64` para un objeto de Linux x86-64 y `-l` para obtener un listado con bytes y líneas de fuente.

#### Generar un listado con los opcodes

**Clave** `listado-nasm`
**Perfil** `nasm-linux-x64`
**Objetivo** Relacionar dos líneas de código con sus bytes de instrucción en `main.lst`.
**Archivo** `main.asm`

```nasm
bits 64
section .text
    mov eax, 42
    ret
```

```bash
nasm -f elf64 -l main.lst main.asm -o main.o && cat main.lst
```

**Tipo de resultado** `salida`
**Resultado esperado** El listado muestra `B82A000000` en la línea de `mov eax, 42` y `C3` en la de `ret`.

### Ensamblado y enlace

**Clave** `ensamblado-enlace`
**Definición** El objeto puede registrar referencias que necesitan ajuste. El enlazador asigna direcciones a las secciones y aplica esos ajustes, llamados relocaciones.
**Búsqueda** ensamblado y enlace, ld, linker, relocación, .o, ejecutable, símbolos, elf64
**Para recordar** Mira las relocaciones del objeto con `readelf -r`. Enlaza con `ld -m elf_x86_64` para este perfil.

#### Enlazar una referencia a .rodata

**Clave** `resolver-relocacion-local`
**Perfil** `nasm-linux-x64`
**Objetivo** Inspeccionar la referencia pendiente del objeto y ejecutar el programa enlazado.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
valor: dd 9

section .text
_start:
    mov edi, [rel valor]
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  readelf -r main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado de salida: %s\n' "$?"; }
```

**Tipo de resultado** `salida`
**Resultado esperado** `readelf` muestra una relocación de `.text` hacia `.rodata`. El ejecutable enlazado termina con estado 9.

### Primer programa

**Clave** `primer-programa`
**Definición** Un ejecutable independiente puede empezar en `_start`, pedir a Linux que escriba un mensaje con `write` y terminar el proceso con `exit`.
**Búsqueda** primer programa asm, hola mundo asm, hello world, hola asm, hello64, nasm linux, write, exit
**Para recordar** En Linux x86-64, `write` es la llamada 1 y `exit` la 60. El número de llamada va en `EAX`.
**Nota** `write` usa `RDI` para el descriptor de stdout, `RSI` para la dirección del mensaje y `RDX` para la longitud. Aquí basta escribir en `EDI` y `EDX` porque los valores son pequeños y esas escrituras ponen a cero la mitad alta. `exit` usa el estado que se carga en `EDI`. El ejemplo supone que la escritura breve termina correctamente.

#### Imprimir Hola, ASM

**Clave** `hola-asm-elf64`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar, enlazar y ejecutar un saludo de Linux x86-64 sin biblioteca C.
**Archivo** `main.asm`

```nasm
bits 64
default rel
global _start

section .rodata
    msg db 'Hola, ASM', 10
    len equ $ - msg

section .text
_start:
    mov eax, 1
    mov edi, 1
    lea rsi, [rel msg]
    mov edx, len
    syscall

    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `Hola, ASM` seguido de un salto de línea en stdout y estado de salida 0.

### GDB

**Clave** `gdb`
**Definición** GDB permite detener un programa en una instrucción, ejecutarlo paso a paso e inspeccionar registros o memoria.
**Búsqueda** gdb, depurar asm, debug, breakpoint, break _start, si, stepi, registros, dwarf
**Para recordar** `si` avanza una instrucción y `p/x $edi` muestra `EDI` en hexadecimal.

#### Inspeccionar el registro después de una instrucción

**Clave** `paso-y-registro`
**Perfil** `nasm-linux-x64`
**Objetivo** Detenerse en `_start`, ejecutar `mov edi, 42` y leer el registro actualizado.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov edi, 42
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'break _start' -ex run -ex si -ex 'p/x $edi' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** GDB se detiene en `_start`. Después de `si`, `p/x $edi` muestra `0x2a`.

### objdump y readelf

**Clave** `inspeccion`
**Definición** `objdump -d` desensambla las secciones de código. `readelf` inspecciona la estructura ELF, incluidos encabezados, secciones, símbolos y relocaciones.
**Búsqueda** objdump, readelf, desensamblar, desensamblado, encabezados elf, secciones, símbolos, intel
**Para recordar** Usa `objdump -d -M intel` para ver mnemónicos y `readelf -h -S` para identificar el formato y las secciones.

#### Leer el encabezado y desensamblar .text

**Clave** `leer-elf-y-desensamblar`
**Perfil** `nasm-linux-x64`
**Objetivo** Confirmar el formato ELF64 y recuperar las instrucciones de un objeto.
**Archivo** `main.asm`

```nasm
section .text
global valor
valor:
    mov eax, 42
    ret
```

```bash
nasm -f elf64 main.asm -o main.o &&
  readelf -h -S main.o &&
  objdump -d -M intel main.o
```

**Tipo de resultado** `salida`
**Resultado esperado** El encabezado muestra `ELF64`, la tabla incluye `.text` y el desensamblado contiene `mov eax,0x2a` y `ret`.

### Diagnósticos

**Clave** `diagnosticos`
**Definición** El ensamblador detecta errores de sintaxis y referencias que faltan en la fuente. El enlazador informa de referencias externas que siguen sin definición. Un fallo al ejecutar se observa después de construir el programa.
**Búsqueda** diagnóstico nasm, symbol not defined, símbolo no definido, error de ensamblado, error de enlace, undefined reference
**Para recordar** Empieza por el primer error y confirma si lo emitió `nasm`, `ld` o el programa.
**Nota** En este caso define `dato` en una sección y vuelve a ensamblar. Para un símbolo de otro objeto declara `extern` y pasa el objeto que lo define al enlazador.

#### Identificar un símbolo que falta

**Clave** `simbolo-no-definido`
**Perfil** `nasm-linux-x64`
**Objetivo** Reconocer el archivo, la línea y el símbolo que el ensamblador no puede resolver.
**Archivo** `main.asm`

```nasm
bits 64
section .text
    mov eax, [rel dato]
```

```bash
nasm -f elf64 main.asm -o main.o
```

**Tipo de resultado** `error-ensamblado`
**Resultado esperado** NASM devuelve un estado distinto de 0 e identifica `dato` como símbolo sin definición en la línea 3.

## Sintaxis

**Clave** `sintaxis`

### Definición

**Clave** `definicion`
**Definición** Una línea de NASM puede declarar una etiqueta, una instrucción o directiva con sus operandos y un comentario iniciado por `;`.
**Búsqueda** sintaxis nasm, línea asm, mnemónico, etiqueta, directiva, comentario, operandos intel
**Para recordar** Distingue las instrucciones que emiten código, como `mov`, de las directivas que organizan la salida, como `section`.

#### Leer los campos de una línea NASM

**Clave** `campos-de-una-linea`
**Perfil** `nasm-linux-x64`
**Objetivo** Ver una etiqueta, un mnemónico, dos operandos y un comentario en un listado.
**Archivo** `main.asm`

```nasm
section .text
valor: mov eax, 42  ; cargar un entero
       ret
```

```bash
nasm -f elf64 -l main.lst main.asm -o main.o && cat main.lst
```

**Tipo de resultado** `salida`
**Resultado esperado** El listado conserva `valor:` y el comentario, y muestra `B82A000000` como bytes de la instrucción.

### Instrucciones y operandos

**Clave** `operandos`
**Definición** Una instrucción combina un mnemónico con la forma de operandos que admite. En `mov` y `add` de NASM se escribe primero el destino.
**Búsqueda** instrucción y operandos, destino fuente, orden intel, inmediato, registro, mov, add
**Para recordar** En `add eax, 5`, `EAX` recibe la suma. `5` es un inmediato codificado en la instrucción.

#### Sumar un inmediato a un registro

**Clave** `sumar-a-eax`
**Perfil** `nasm-linux-x64`
**Objetivo** Cargar 10, añadir 5 y devolver el contenido de `EAX` como estado del proceso.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov eax, 10
    add eax, 5
    mov edi, eax
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado de salida: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado de salida 15.

### Etiquetas y comentarios

**Clave** `etiquetas`
**Definición** Una etiqueta nombra una posición del programa. NASM interpreta una etiqueta que empieza con punto como local a la última etiqueta no local.
**Búsqueda** etiqueta asm, etiquetas locales, dos puntos, punto, ;, comentario, salto, símbolo
**Para recordar** Pon `:` al declarar una etiqueta para distinguirla de un mnemónico mal escrito. Usa `;` para anotar el código hasta el final de la línea.

#### Saltar a una etiqueta local

**Clave** `saltar-a-etiqueta-local`
**Perfil** `nasm-linux-x64`
**Objetivo** Usar `.salir` como destino y comprobar que el salto omite una asignación.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    xor edi, edi
    jmp .salir    ; continuar en _start.salir
    mov edi, 99
.salir:
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o && ld -m elf_x86_64 -o main main.o && ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** Estado de salida 0. `jmp .salir` omite la asignación de 99.

### Literales y expresiones

**Clave** `literales`
**Definición** NASM admite literales numéricos y cadenas. Las expresiones que puede resolver al ensamblar sirven, por ejemplo, para calcular el tamaño del texto emitido.
**Búsqueda** literal, expresión, nasm equ, $, longitud, cadena, número, db
**Para recordar** Con `EQU` puedes definir una constante. `$ - mensaje` mide los bytes entre la etiqueta y la posición actual.

#### Calcular la longitud de una cadena

**Clave** `longitud-con-equ`
**Perfil** `nasm-linux-x64`
**Objetivo** Emitir el texto y un byte adicional con su longitud calculada por NASM.
**Archivo** `main.asm`

```nasm
mensaje: db 'ASM', 10
longitud equ $ - mensaje
db longitud
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `41 53 4d 0a 04`. El último byte es 4, que cuenta los tres caracteres ASCII y el salto de línea.

### BITS y DEFAULT REL

**Clave** `bits-default`
**Definición** `BITS` fija el modo para el que NASM codifica las instrucciones. En modo de 64 bits, `DEFAULT REL` selecciona por defecto direccionamiento relativo a `RIP` para referencias de memoria sin registros como `[dato]`.
**Búsqueda** bits 64, bits 32, default rel, default abs, rip, direccionamiento relativo, referencia de memoria
**Para recordar** `BITS 64` es una directiva de ensamblado. El modo real de ejecución lo establece el entorno que carga el programa.
**Nota** Puedes solicitar explícitamente `rel` o `abs` dentro de los corchetes. Las referencias con prefijo de segmento `FS` o `GS` se controlan aparte. `lea` calcula la dirección indicada por el operando.

#### Inspeccionar una dirección relativa a RIP

**Clave** `direccion-rip-por-defecto`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar que `[dato]` usa una referencia relativa a `RIP` con `DEFAULT REL`.
**Archivo** `main.asm`

```nasm
bits 64
default rel

section .rodata
dato: dd 7

section .text
    lea rax, [dato]
    ret
```

```bash
nasm -f elf64 main.asm -o main.o &&
  objdump -d -M intel main.o && readelf -r main.o
```

**Tipo de resultado** `salida`
**Resultado esperado** La instrucción `lea` usa `rip` como base y el objeto contiene una relocación hacia `.rodata`.

### global y extern

**Clave** `global-extern`
**Definición** `global` publica un símbolo definido en este objeto. `extern` declara un símbolo cuya definición aportará otro objeto o biblioteca al enlazar.
**Búsqueda** global, extern, símbolo global, símbolo externo, UND, exportar función, importar símbolo, linker
**Para recordar** Enlaza este objeto con el que define el símbolo externo. Confirma la visibilidad y las referencias con `readelf`.

#### Inspeccionar un símbolo definido y otro pendiente

**Clave** `simbolos-del-objeto`
**Perfil** `nasm-linux-x64`
**Objetivo** Ver el símbolo global `calcular` y la referencia externa `sumar` antes del enlace.
**Archivo** `main.asm`

```nasm
bits 64
section .text
global calcular
extern sumar
calcular:
    jmp sumar
```

```bash
nasm -f elf64 main.asm -o main.o && readelf -s -r main.o
```

**Tipo de resultado** `salida`
**Resultado esperado** `calcular` figura como `GLOBAL` en `.text`. `sumar` figura como `UND` y aparece como destino de una relocación.

### section y punto de entrada

**Clave** `secciones`
**Definición** `section` selecciona dónde emite NASM los bytes. En el ejecutable, el enlazador fija la dirección de entrada que el cargador transfiere al programa.
**Búsqueda** section, .text, .data, .rodata, .bss, entry point, punto de entrada, _start, ld -e
**Para recordar** Una etiqueta global puede servir de entrada. `ld -e entrada` la selecciona explícitamente.
**Nota** `.text` contiene código, `.rodata` datos de solo lectura y `.data` datos inicializados modificables. Los segmentos del ejecutable indican al cargador cómo mapearlos.

#### Enlazar con un punto de entrada explícito

**Clave** `elegir-entrada`
**Perfil** `nasm-linux-x64`
**Objetivo** Seleccionar `entrada`, comprobar el encabezado y ejecutar el binario resultante.
**Archivo** `main.asm`

```nasm
bits 64
global entrada

section .data
estado: dd 0

section .text
entrada:
    mov edi, [rel estado]
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -e entrada -o main main.o &&
  readelf -h -s main && ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** La dirección de entrada del encabezado coincide con el valor del símbolo `entrada`. El programa termina con estado 0.

## Registros y flags

**Clave** `registros`

### Definición

**Clave** `definicion`
**Definición** Los registros contienen estado de la CPU. Los de propósito general admiten datos y direcciones, mientras registros como `RIP` y `RFLAGS` describen el flujo de ejecución y su estado.
**Búsqueda** registros x86, flags, estado de cpu, registros de propósito general, registro de estado
**Para recordar** Consulta el valor de un registro después de la instrucción que lo escribe.

#### Seguir dos valores en el depurador

**Clave** `ver-eax-y-ebx`
**Perfil** `nasm-linux-x64`
**Objetivo** Copiar un valor de `EAX` a `EBX` y comprobar que cambiar la copia conserva el original.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 7
    mov ebx, eax
    add ebx, 5
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $eax' \
    -ex 'p/x $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0x7` y `EBX = 0xc`.

### Registros generales

**Clave** `gpr`
**Definición** En modo de 64 bits hay 16 registros generales de 64 bits. Se pueden usar como operandos de tamaño completo o mediante vistas de 32, 16 y 8 bits.
**Búsqueda** gpr, rax, rbx, rcx, rdx, rsi, rdi, r8, r15, registros generales, 16 registros
**Para recordar** Las instrucciones y la ABI pueden reservar usos concretos. `RSP` es el puntero de pila.
**Nota** Los registros son `RAX`, `RBX`, `RCX`, `RDX`, `RSI`, `RDI`, `RBP`, `RSP` y `R8` a `R15`.

#### Conservar los operandos y calcular en R12

**Clave** `resultado-en-r12`
**Perfil** `nasm-linux-x64`
**Objetivo** Usar `R12` como destino de una suma y observar los tres registros.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov rax, 10
    mov rbx, 20
    mov r12, rax
    add r12, rbx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x $rbx' \
    -ex 'p/x $r12' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RAX = 0xa`, `RBX = 0x14` y `R12 = 0x1e`.

### RAX, EAX, AX, AH y AL

**Clave** `subregistros`
**Definición** `EAX` y `AX` son los 32 y 16 bits bajos de `RAX`. `AH` y `AL` son los bytes alto y bajo de `AX`, respectivamente.
**Búsqueda** rax eax ax ah al, subregistros asm, 8 bits, 16 bits, 32 bits, zero extension, mitad alta
**Para recordar** En modo de 64 bits, escribir `EAX` pone a cero la mitad alta de `RAX`. Escribir `AX`, `AH` o `AL` conserva los bits fuera de la parte escrita.
**Nota** `AH` tiene una restricción de codificación cuando la instrucción lleva REX.

#### Comparar las escrituras parciales con EAX

**Clave** `escribir-subregistros`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar una copia después de escribir `AX`, otra después de escribir `AL` y `AH`, y examinar `RAX` al final.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov rax, 0x1122334455667788
    mov ax, 0xbbcc
    mov rbx, rax
    mov al, 0xaa
    mov ah, 0x99
    mov rcx, rax
    mov eax, 42
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rcx' \
    -ex 'p/x $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RBX = 0x112233445566bbcc`, `RCX = 0x11223344556699aa` y `RAX = 0x000000000000002a`. GDB puede omitir los ceros a la izquierda.

### R8–R15 y REX

**Clave** `rex`
**Definición** El prefijo REX amplía la codificación para acceder a registros `R8` a `R15` y, en las instrucciones que lo admiten, seleccionar operandos de 64 bits con `REX.W`.
**Búsqueda** rex, rex.w, r8b, r8d, r15, registros extendidos, ah, bh, ch, dh, spl
**Para recordar** Las formas `AH`, `BH`, `CH` y `DH` quedan fuera de las codificaciones con REX.
**Nota** Para pasar del byte de un registro extendido a `AH`, usa dos instrucciones con `AL` de intermediario.

#### Mover un byte de R8B a AH

**Clave** `byte-rex-en-dos-pasos`
**Perfil** `nasm-linux-x64`
**Objetivo** Usar `AL` en una instrucción con REX y luego en otra que puede codificar `AH`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r8d, 0x2a
    xor eax, eax
    mov al, r8b
    mov ah, al
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $r8' \
    -ex 'p/x $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `R8 = 0x2a` y `RAX = 0x2a2a`. `AH` y `AL` contienen ambos `0x2a`.

### RIP y EIP

**Clave** `rip-eip`
**Definición** `RIP` es el puntero de instrucción de 64 bits. En IA-32, ese papel lo desempeña `EIP` con 32 bits.
**Búsqueda** rip, eip, instruction pointer, contador de programa, pc, x/i, próxima instrucción
**Para recordar** Cuando el depurador se detiene antes de una instrucción, `x/i $rip` muestra la instrucción pendiente.
**Nota** Para una dirección relativa a `RIP`, la base que usa la CPU es la dirección inmediatamente posterior a la instrucción codificada.

#### Consultar la instrucción que sigue

**Clave** `identificar-proxima-instruccion`
**Perfil** `nasm-linux-x64`
**Objetivo** Detenerse en `observar` y desensamblar la instrucción señalada por `RIP`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov edi, 7
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'set disassembly-flavor intel' \
    -ex 'x/i $rip' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `x/i $rip` muestra `mov eax,0x3c` con el modo Intel. La dirección concreta depende del enlace y del entorno.

### RSP y RBP

**Clave** `rsp-rbp`
**Definición** `RSP` apunta a la cima de la pila. Una función puede usar `RBP` como referencia estable dentro de su marco.
**Búsqueda** rsp, rbp, stack pointer, base pointer, pila, frame pointer, push
**Para recordar** En modo de 64 bits, `push 7` reserva ocho bytes en la pila y guarda el valor en la nueva cima.
**Nota** El ejemplo copia la cima inicial a `RBP` para medir el cambio. Un marco de función completo sigue las reglas de la ABI.

#### Medir el espacio de un PUSH

**Clave** `medir-push-en-pila`
**Perfil** `nasm-linux-x64`
**Objetivo** Inspeccionar la diferencia entre `RBP` y `RSP` y el dato guardado en la cima.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov rbp, rsp
    push 7
observar:
    add rsp, 8
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d ($rbp - $rsp)' \
    -ex 'x/gx $rsp' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RBP - RSP` vale `8` y el qword que muestra `x/gx $rsp` vale `0x0000000000000007`.

### RFLAGS y EFLAGS

**Clave** `flags`
**Definición** `RFLAGS` contiene bits de estado y control. `EFLAGS` designa sus 32 bits bajos, donde viven flags de estado como `CF`, `ZF` y `OF`.
**Búsqueda** rflags, eflags, bandera, flag, pushfq, estado, zf, cf, mov conserva flags
**Para recordar** Comprueba los flags que una instrucción define. `MOV` conserva los flags de estado.

#### Leer dos flags después de un MOV

**Clave** `ver-flags-conservados`
**Perfil** `nasm-linux-x64`
**Objetivo** Fijar `ZF` y `CF`, copiar un valor con `MOV` y aislar ambos bits en el depurador.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    xor eax, eax
    stc
    mov ebx, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x ($eflags & 0x41)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EFLAGS & 0x41` vale `0x41`. Siguen activos `CF` (bit 0) y `ZF` (bit 6).

### CF y OF

**Clave** `carry-overflow`
**Definición** En una suma, `CF` señala un acarreo que excede el ancho del valor sin signo. `OF` señala un resultado que excede el rango con signo del mismo ancho.
**Búsqueda** cf, of, carry, overflow, acarreo, desbordamiento, add, signed, unsigned
**Para recordar** El mismo `ADD` produce ambos indicadores. Interpreta el que corresponda al tipo de cálculo.

#### Distinguir acarreo y desbordamiento de 8 bits

**Clave** `cf-of-en-ocho-bits`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar los flags de dos sumas y leer solo los bits de `CF` y `OF`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov al, 0x7f
    add al, 1
    pushfq
    pop rcx
    mov al, 0xff
    add al, 1
    pushfq
    pop rdx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x ($rcx & 0x801)' \
    -ex 'p/x ($rdx & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `0x7f + 1` produce `CF=0` y `OF=1` (máscara `0x800`). `0xff + 1` produce `CF=1` y `OF=0` (máscara `0x1`).

### ZF, SF, PF y AF

**Clave** `flags-estado`
**Definición** En `ADD`, `ZF` indica resultado cero, `SF` refleja el bit de signo, `PF` indica paridad par del byte bajo y `AF` refleja el acarreo entre los bits 3 y 4.
**Búsqueda** zf, sf, pf, af, zero flag, sign flag, parity flag, auxiliary carry, acarreo auxiliar
**Para recordar** `PF` mira ocho bits, aunque la operación tenga un ancho mayor.

#### Inspeccionar dos patrones de flags

**Clave** `mascara-zf-sf-pf-af`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar los cuatro bits de estado tras obtener `0x00` y `0x80` en `AL`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov al, 0xff
    add al, 1
    pushfq
    pop rcx
    mov al, 0x7f
    add al, 1
    pushfq
    pop rdx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x ($rcx & 0xd4)' \
    -ex 'p/x ($rdx & 0xd4)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Para `0x00`, `ZF`, `PF` y `AF` están activos (`0x54`). Para `0x80`, están activos `SF` y `AF` (`0x90`).

### Registros de segmento

**Clave** `segmentos`
**Definición** `CS`, `SS`, `DS`, `ES`, `FS` y `GS` contienen selectores de segmento. En el modo de 64 bits se usan bases cero para `CS`, `SS`, `DS` y `ES` al formar direcciones lineales.
**Búsqueda** segmentación, selector de segmento, cs, ss, ds, es, fs, gs, fs_base, gs_base, tls
**Para recordar** En modo de 64 bits, `FS` y `GS` pueden aportar una base distinta de cero. Linux puede usar `FS` para datos locales al hilo.
**Nota** El selector y la base son partes distintas del estado de segmentación.

#### Leer los selectores de un proceso de usuario

**Clave** `inspeccionar-selectores`
**Perfil** `nasm-linux-x64`
**Objetivo** Consultar los registros de segmento del proceso propio desde GDB.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    xor edi, edi
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'info registers cs ss fs gs' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** GDB muestra los selectores `CS`, `SS`, `FS` y `GS`. Los valores dependen del entorno.

## Datos y memoria

**Clave** `memoria`

### Definición

**Clave** `definicion`
**Definición** La memoria direccionable se organiza en bytes. Una instrucción de acceso combina una dirección con un ancho de lectura o escritura.
**Búsqueda** memoria x86, dato, dirección, ancho, bytes, leer memoria, escribir memoria
**Para recordar** La misma dirección puede usarse con anchos distintos. El ancho determina cuántos bytes modifica una escritura.

#### Cambiar un dword y leerlo como bytes

**Clave** `escribir-y-leer-dword`
**Perfil** `nasm-linux-x64`
**Objetivo** Modificar cuatro bytes en `.data` y comparar su interpretación como entero con su orden en memoria.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .data
valor: dd 7

section .text
_start:
    lea rbx, [rel valor]
    mov dword [rbx], 42
    mov eax, [rbx]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $eax' \
    -ex 'x/4bx $rbx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0x2a`. Los cuatro bytes desde `RBX` son `2a 00 00 00`.

### .text, .data, .rodata y .bss

**Clave** `secciones-memoria`
**Definición** `.text` contiene código, `.data` datos inicializados modificables, `.rodata` datos de solo lectura y `.bss` espacio de datos que empieza a cero al cargar el programa.
**Búsqueda** .text, .data, .rodata, .bss, secciones memoria, progbits, nobits, elf64
**Para recordar** El objeto describe secciones. El ejecutable describe segmentos con los permisos que usa el cargador.

#### Encontrar las cuatro secciones en un ELF

**Clave** `inspeccionar-cuatro-secciones`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar un archivo con código, datos de solo lectura, datos modificables y espacio reservado.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
mensaje: db "ASM", 10

section .data
valor: dd 7

section .bss
buffer: resd 1

section .text
_start:
    mov eax, [rel valor]
    mov [rel buffer], eax
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o && readelf -SW main.o
```

**Tipo de resultado** `salida`
**Resultado esperado** `.text` aparece con `AX`, `.rodata` con `A`, `.data` con `WA` y `.bss` como `NOBITS` con `WA`.

### DB, DW, DD y DQ

**Clave** `datos-inicializados`
**Definición** Estas pseudoinstrucciones de NASM emiten datos inicializados. Para cada entero, `DB`, `DW`, `DD` y `DQ` ocupan 1, 2, 4 y 8 bytes, respectivamente.
**Búsqueda** db, dw, dd, dq, datos inicializados, byte, word, dword, qword, little endian
**Para recordar** Cada valor ocupa su ancho y se deposita en orden little-endian.

#### Ver juntos los cuatro anchos

**Clave** `bytes-de-los-tamanos`
**Perfil** `nasm-linux-x64`
**Objetivo** Emitir un valor distinto por ancho y leer sus bytes en orden.
**Archivo** `main.asm`

```nasm
db 0x12
dw 0x3456
dd 0x789abcde
dq 0x1122334455667788
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** Los 15 bytes son `12 56 34 de bc 9a 78 88 77 66 55 44 33 22 11`.

### RESB, RESW, RESD y RESQ

**Clave** `reserva`
**Definición** `RESB`, `RESW`, `RESD` y `RESQ` reservan una cantidad de elementos de 1, 2, 4 y 8 bytes, respectivamente.
**Búsqueda** resb, resw, resd, resq, reserva, .bss, nobits, espacio no inicializado
**Para recordar** El argumento indica el número de elementos. `resd 3` reserva 12 bytes.

#### Medir una reserva en .bss

**Clave** `medir-bss`
**Perfil** `nasm-linux-x64`
**Objetivo** Inspeccionar el tamaño y tipo de la sección sin escribir un inicializador.
**Archivo** `main.asm`

```nasm
section .bss
bytes: resb 2
palabra: resw 1
doble: resd 1
cuadruple: resq 1
```

```bash
nasm -f elf64 main.asm -o main.o && readelf -SW main.o
```

**Tipo de resultado** `salida`
**Resultado esperado** `.bss` tiene tipo `NOBITS` y tamaño `0x10` (16 bytes). El ELF registra ese espacio sin almacenar en el archivo 16 bytes de inicialización.

### EQU, $ y $$

**Clave** `constantes`
**Definición** `EQU` define una constante sin emitir espacio de almacenamiento. `$` representa la posición actual de ensamblado y `$$` el inicio de la sección en curso.
**Búsqueda** equ, $, $$, constantes nasm, contador de posición, longitud, desplazamiento de sección
**Para recordar** `$ - etiqueta` mide desde la etiqueta. `$ - $$` mide desde el comienzo de la sección.

#### Emitir la longitud y el desplazamiento

**Clave** `comparar-dolar-y-doble-dolar`
**Perfil** `nasm-linux-x64`
**Objetivo** Medir un bloque precedido por un byte extra y comprobar qué distancia calcula cada expresión.
**Archivo** `main.asm`

```nasm
section .text
    db 0xaa
bloque: db 1, 2, 3
longitud equ $ - bloque
desplazamiento equ $ - $$
    db longitud, desplazamiento
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `aa 01 02 03 03 04`. El bloque ocupa 3 bytes y la posición de medición está en el desplazamiento 4 de la sección.

### TIMES

**Clave** `times`
**Definición** El prefijo `TIMES` repite una instrucción o pseudoinstrucción el número de veces indicado por una expresión que NASM puede resolver al ensamblar.
**Búsqueda** times, nasm times, repetir, relleno, padding, repetición de datos
**Para recordar** `times 3 db 0` agrega tres bytes cero durante el ensamblado.

#### Insertar tres bytes de relleno

**Clave** `repetir-tres-ceros`
**Perfil** `nasm-linux-x64`
**Objetivo** Separar dos valores visibles con exactamente tres bytes cero.
**Archivo** `main.asm`

```nasm
db 'A'
times 3 db 0
db 'Z'
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `41 00 00 00 5a`.

### Alineación

**Clave** `alineacion`
**Definición** Alinear un dato o instrucción significa situar su dirección en un múltiplo de un tamaño, por ejemplo cuatro u ocho bytes.
**Búsqueda** align, alineación, relleno, padding, frontera, múltiplo, potencia de dos
**Para recordar** `align 4, db 0` agrega el relleno necesario para llegar al siguiente desplazamiento múltiplo de cuatro en la sección.
**Nota** Para que también quede alineada la dirección final, la base que asigna el enlazador debe respetar la alineación de la sección.

#### Alinear un byte en una frontera de cuatro

**Clave** `relleno-hasta-frontera`
**Perfil** `nasm-linux-x64`
**Objetivo** Emitir un byte inicial y localizar el siguiente dato a partir de los bytes de relleno.
**Archivo** `main.asm`

```nasm
section .text
    db 0xaa
    align 4, db 0
alineado: db 0xbb
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `aa 00 00 00 bb`. `0xbb` está en el desplazamiento 4.

### Direcciones virtuales y permisos

**Clave** `permisos`
**Definición** Cada proceso usa direcciones virtuales. Los mapeos de memoria registran qué intervalos se pueden leer, escribir o ejecutar.
**Búsqueda** dirección virtual, permisos, r-xp, r--p, rw-p, mapeo, segmentos elf, readelf, proc maps
**Para recordar** En Linux, `/proc/PID/maps` muestra los permisos vigentes de los mapeos del proceso.

#### Relacionar dos símbolos con sus mapeos

**Clave** `permisos-de-dos-datos`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar la dirección de un dato de solo lectura con la de un dato modificable sin escribir en ninguno.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
solo_lectura: dd 7

section .data
modificable: dd 42

section .text
_start:
    lea rax, [rel solo_lectura]
    lea rbx, [rel modificable]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  readelf -lW main &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x $rbx' \
    -ex 'info proc mappings' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Las direcciones en `RAX` y `RBX` caen en mapeos del ejecutable. En el enlace habitual de GNU ld, el primero permite lectura y el segundo permite lectura y escritura.

### ASCII, UTF-8 y terminadores

**Clave** `texto`
**Definición** ASCII asigna valores de siete bits a un conjunto básico de caracteres. UTF-8 conserva esos valores y usa secuencias de varios bytes para otros valores Unicode.
**Búsqueda** ascii, utf-8, terminador nulo, nul, cadenas, bytes unicode, longitud
**Para recordar** Cuenta bytes cuando pases una longitud de memoria. El cero final es un byte adicional si usas un terminador.

#### Guardar A y é con terminador

**Clave** `ascii-utf8-y-nul`
**Perfil** `nasm-linux-x64`
**Objetivo** Emitir ambos valores en UTF-8 y separar los bytes del texto del terminador.
**Archivo** `main.asm`

```nasm
db 'A', 0xc3, 0xa9, 0
```

```bash
nasm -f bin main.asm -o main.bin && od -An -t x1 main.bin
```

**Tipo de resultado** `salida`
**Resultado esperado** `41 c3 a9 00`. El texto usa tres bytes. El último byte `00` actúa como terminador.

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

#### Intentar una copia directa entre dos ubicaciones de memoria

**Clave** `dos-operandos-en-memoria`
**Perfil** `nasm-linux-x64`
**Objetivo** Aislar la restricción de operandos indicando de forma explícita un ancho de 32 bits.
**Archivo** `main.asm`

```nasm
bits 64
section .text
    mov dword [rax], [rbx]
```

```bash
nasm -f elf64 main.asm -o main.o
```

**Tipo de resultado** `error-ensamblado`
**Resultado esperado** NASM rechaza la combinación de dos operandos explícitos de memoria. El diagnóstico señala la línea 3 y el ensamblador termina con estado distinto de cero.

#### Copiar el dword mediante un registro

**Clave** `copia-con-registro`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer desde `RBX` a `ECX` y usar `ECX` para escribir en la dirección que contiene `RAX`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
origen: dd 0x12345678

section .data
destino: dd 0

section .text
_start:
    lea rbx, [rel origen]
    lea rax, [rel destino]
    mov ecx, [rbx]
    mov [rax], ecx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $ecx' \
    -ex 'x/4bx $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `ECX = 0x12345678` y los bytes escritos en el destino son `78 56 34 12`.

### MOVZX

**Clave** `movzx`
**Definición** `MOVZX` copia un byte o una palabra a un registro más ancho y rellena con ceros los bits añadidos.
**Búsqueda** movzx, zero extend, zero extension, extensión con ceros, byte sin signo, ampliar operando
**Para recordar** Con `movzx eax, byte [dato]` se amplía a 32 bits y la escritura de `EAX` limpia la mitad alta de `RAX`.
**Nota** `MOVZX` conserva los flags de estado. Para pasar de 32 a 64 bits con extensión por ceros, basta usar `MOV` con un destino de 32 bits en modo de 64 bits.

#### Leer 0x80 como byte sin signo

**Clave** `byte-sin-signo`
**Perfil** `nasm-linux-x64`
**Objetivo** Partir de todos los bits de `RAX` en uno y observar qué bits quedan tras `MOVZX`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
dato: db 0x80

section .text
_start:
    mov rax, -1
    movzx eax, byte [rel dato]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RAX = 0x0000000000000080`, que representa 128.

### MOVSX y MOVSXD

**Clave** `movsx-movsxd`
**Definición** `MOVSX` amplía un byte o una palabra replicando su bit de signo. En modo de 64 bits, `MOVSXD` permite ampliar un dword con signo a un registro de 64 bits.
**Búsqueda** movsx, movsxd, sign extend, sign extension, extensión de signo, byte con signo, dword con signo
**Para recordar** El ancho del destino fija dónde termina la extensión. Una escritura de 32 bits limpia la mitad alta del registro de 64 bits.
**Nota** `MOVSX` y `MOVSXD` conservan los flags de estado.

#### Comparar la extensión con destino de 32 y de 64 bits

**Clave** `byte-y-dword-con-signo`
**Perfil** `nasm-linux-x64`
**Objetivo** Extender `0x80` a 64 y 32 bits, y ampliar el dword `0x80000000` a 64 bits.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
signo8: db 0x80
signo32: dd 0x80000000

section .text
_start:
    movsx rax, byte [rel signo8]
    movsxd rbx, dword [rel signo32]
    movsx ecx, byte [rel signo8]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x $rbx' \
    -ex 'p/x $rcx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RAX = 0xffffffffffffff80`, `RBX = 0xffffffff80000000` y `RCX = 0x00000000ffffff80`. GDB puede omitir los ceros a la izquierda.

### LEA

**Clave** `lea`
**Definición** `LEA` calcula la dirección efectiva del operando fuente y la escribe en un registro. El cálculo de dirección no lee el dato almacenado allí.
**Búsqueda** lea, load effective address, dirección efectiva, puntero, calcular dirección asm, lea vs mov
**Para recordar** `lea rax, [rbx + 4]` deja una dirección. `mov ecx, [rax]` lee los cuatro bytes que empiezan en esa dirección.
**Nota** La fuente se escribe como un operando de memoria y `LEA` conserva los flags de estado.

#### Separar el cálculo de dirección de la lectura

**Clave** `direccion-y-lectura`
**Perfil** `nasm-linux-x64`
**Objetivo** Calcular la dirección del segundo dword, cargar su valor y observar los ocho bytes originales.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
valores: dd 7, 42

section .text
_start:
    lea rbx, [rel valores]
    lea rax, [rbx + 4]
    mov ecx, [rax]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x ($rax - $rbx)' \
    -ex 'p/x $ecx' \
    -ex 'x/8bx $rbx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RAX - RBX = 0x4` y `ECX = 0x2a`. Desde `RBX` aparecen los bytes `07 00 00 00 2a 00 00 00`.

### XCHG

**Clave** `xchg`
**Definición** `XCHG` intercambia los valores de dos operandos del mismo ancho. Permite dos registros o un registro y una ubicación de memoria.
**Búsqueda** xchg, intercambiar registros, swap, exchange, mover valores
**Para recordar** Cada operando recibe el valor que el otro tenía antes del intercambio.
**Nota** `XCHG` conserva los flags de estado. La forma con memoria activa el protocolo de bloqueo implícito de la CPU. El ejemplo usa dos registros.

#### Intercambiar EAX y EBX

**Clave** `intercambiar-dos-registros`
**Perfil** `nasm-linux-x64`
**Objetivo** Asignar valores distintos a los dos registros y observarlos después de `XCHG`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 7
    mov ebx, 42
    xchg eax, ebx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $eax' \
    -ex 'p/x $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0x2a` y `EBX = 0x7`.

### Inmediato y registro

**Clave** `inmediato-registro`
**Definición** Un inmediato es un valor codificado en la instrucción. Un operando registro toma el valor que tiene ese registro al ejecutar la instrucción.
**Búsqueda** inmediato, registro, mov eax, literal, immediate, copia de registros
**Para recordar** Después de copiar un registro, una escritura posterior al origen deja intacta la copia.

#### Copiar un inmediato y después un registro

**Clave** `copiar-sin-vincular`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar 42 en `EAX`, copiarlo a `EBX` y después cambiar solo `EAX`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 42
    mov ebx, eax
    mov eax, 7
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $eax' \
    -ex 'p/x $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0x7` y `EBX = 0x2a`.

### Indirecto [reg]

**Clave** `indirecto`
**Definición** Con `[reg]`, el registro proporciona la dirección del acceso a memoria. El otro operando o un prefijo de tamaño determina cuántos bytes se leen o escriben.
**Búsqueda** indirecto, [reg], [rbx], puntero, dereferencia, corchetes, memoria por registro
**Para recordar** `RBX` contiene la dirección. El valor obtenido por `mov eax, [rbx]` sale de cuatro bytes en esa dirección.

#### Leer un dato a través de un puntero

**Clave** `cargar-desde-registro`
**Perfil** `nasm-linux-x64`
**Objetivo** Cargar en `RBX` la dirección del dato y comparar la lectura en `EAX` con los bytes de memoria.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
valor: dd 0x12345678

section .text
_start:
    lea rbx, [rel valor]
    mov eax, [rbx]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $eax' \
    -ex 'x/4bx $rbx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0x12345678`. `x/4bx $rbx` muestra `78 56 34 12`.

### Base, índice, escala y desplazamiento

**Clave** `base-indice`
**Definición** Una dirección efectiva puede sumar una base, un índice multiplicado por 1, 2, 4 u 8 y un desplazamiento constante en bytes.
**Búsqueda** base índice escala desplazamiento, sib, rbx + rcx*4, indexado, arreglo dword, dirección efectiva
**Para recordar** En un arreglo de dwords, una escala 4 convierte el índice de elemento en un desplazamiento en bytes.
**Nota** En esta forma de 64 bits, `RSP` puede actuar como base. El campo de índice no permite `RSP`.

#### Sumar un índice escalado y un desplazamiento

**Clave** `elegir-dword-indexado`
**Perfil** `nasm-linux-x64`
**Objetivo** Con un índice de 1 y desplazamiento adicional de 4, leer el dword situado ocho bytes después de la base.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
valores: dd 8, 21, 42, 47

section .text
_start:
    lea rbx, [rel valores]
    mov ecx, 1
    mov eax, [rbx + rcx*4 + 4]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rcx' \
    -ex 'p/x $eax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RCX = 0x1` y `EAX = 0x2a`. La suma `1 × 4 + 4` elige el tercer elemento.

### Relativo a RIP

**Clave** `rip-relativo`
**Definición** En modo de 64 bits, una referencia relativa a `RIP` suma un desplazamiento con signo de 32 bits a la dirección de la instrucción siguiente.
**Búsqueda** rip relativo, direccionamiento relativo a rip, rel, [rel dato], pcrel, reubicación, r_x86_64_pc32
**Para recordar** `[rel dato]` solicita la forma relativa a `RIP`. El enlace resuelve el desplazamiento cuando el símbolo está en otra sección.
**Nota** En esta forma se usa un desplazamiento constante codificado junto a la instrucción.

#### Relacionar el desplazamiento, la relocación y el dato

**Clave** `relocacion-rip`
**Perfil** `nasm-linux-x64`
**Objetivo** Inspeccionar el objeto y después leer el dato mediante una instrucción relativa a `RIP` en el ejecutable.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
dato: dd 0x12345678

section .text
_start:
    mov ebx, [rel dato]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  objdump -d -M intel main.o && readelf -r main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `objdump` muestra una referencia con base `rip`, `readelf` muestra una relocación `R_X86_64_PC32` hacia `.rodata` y, tras enlazar, `RBX = 0x12345678`.

### Tamaño de operando

**Clave** `tamano-operando`
**Definición** El tamaño de un acceso puede inferirse de un registro como `AL` o `EAX`. Cuando una escritura a memoria tiene como fuente solo un inmediato, especifica un ancho aceptado por la instrucción.
**Búsqueda** tamaño de operando, operation size not specified, byte, word, dword, qword, operand size, inmediato a memoria
**Para recordar** `mov byte [destino], 7` escribe un byte. `mov dword [destino], 7` escribe cuatro.

#### Ensamblar una escritura de ancho ambiguo

**Clave** `inmediato-sin-ancho`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar por qué el valor inmediato por sí solo permite más de un ancho.
**Archivo** `main.asm`

```nasm
bits 64
section .data
destino: db 0, 0xaa

section .text
    mov [rel destino], 7
```

```bash
nasm -f elf64 main.asm -o main.o
```

**Tipo de resultado** `error-ensamblado`
**Resultado esperado** NASM informa que falta especificar el tamaño de la operación en la línea 6.

#### Escribir un byte explícito y conservar el vecino

**Clave** `escribir-solo-un-byte`
**Perfil** `nasm-linux-x64`
**Objetivo** Especificar `byte` y comprobar los dos bytes contiguos después de la escritura.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .data
destino: db 0, 0xaa

section .text
_start:
    lea rax, [rel destino]
    mov byte [rax], 7
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/2bx $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Los bytes en el destino son `07 aa`. El segundo byte conserva `0xaa`.

## Aritmética entera

**Clave** `aritmetica`

### Definición

**Clave** `definicion`
**Definición** La aritmética entera opera con un ancho fijo. Un resultado grande queda reducido a los bits que caben en el destino, y los flags permiten interpretar algunos desbordamientos.
**Búsqueda** aritmética entera, ancho fijo, módulo, bits de resultado, cf, of, desbordamiento asm
**Para recordar** El ancho fija el patrón de salida. La interpretación con o sin signo determina qué flag interesa.

#### Sumar en un byte

**Clave** `limite-del-byte`
**Perfil** `nasm-linux-x64`
**Objetivo** Sumar 250 y 10 en ocho bits y comprobar qué cabe en el destino.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 250
    add al, 10
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0x04` y `CF=1`. El resultado sin signo completo es 260 y el byte conserva `260 mod 256`.

### ADD

**Clave** `add`
**Definición** `ADD destino, fuente` suma ambos operandos y escribe la suma en el destino con el ancho de la instrucción.
**Búsqueda** add, suma asm, sumar, cf, of, carry, overflow, 0x7f, 0xff
**Para recordar** `CF` indica acarreo sin signo y `OF` desbordamiento con signo. Pueden tomar valores distintos.
**Nota** `ADD` define `CF`, `OF`, `SF`, `ZF`, `AF` y `PF`. La fuente admite un inmediato o un registro, y una de las posiciones puede ser memoria en las formas que lo permiten.

#### Comparar el acarreo y el desbordamiento en ocho bits

**Clave** `sumar-en-ocho-bits`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar el byte y los flags de dos sumas antes de inspeccionarlos.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x7f
    add al, 1
    mov ebx, eax
    pushfq
    pop r8
    mov eax, 0xff
    add al, 1
    mov ecx, eax
    pushfq
    pop r9
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x ($r8 & 0x801)' \
    -ex 'p/x $rcx' \
    -ex 'p/x ($r9 & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `0x7f + 1` da `0x80` con `CF=0, OF=1` y máscara `0x800`. `0xff + 1` da `0x00` con `CF=1, OF=0` y máscara `0x1`.

### ADC

**Clave** `adc`
**Definición** `ADC destino, fuente` suma el destino, la fuente y el `CF` de entrada antes de guardar el resultado.
**Búsqueda** adc, add with carry, sumar con acarreo, propagar cf, suma de partes
**Para recordar** Coloca `ADC` después de la suma de la parte baja. Las instrucciones intermedias deben conservar `CF`.
**Nota** `MOV` conserva el acarreo entre ambas instrucciones. Al terminar, `ADC` actualiza los mismos flags de estado que `ADD`.

#### Usar el acarreo de una suma previa

**Clave** `sumar-acarreo-anterior`
**Perfil** `nasm-linux-x64`
**Objetivo** Hacer que una suma de 32 bits acarree y añadir ese 1 a 10.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0xffffffff
    add eax, 1
    mov ebx, 10
    adc ebx, 0
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/d $ebx' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0`, `EBX = 11` y el nuevo `CF=0`.

### SUB

**Clave** `sub`
**Definición** `SUB destino, fuente` resta la fuente al destino y almacena el resultado en el destino.
**Búsqueda** sub, resta asm, restar, préstamo, borrow, carry, signed
**Para recordar** En `SUB`, `CF=1` señala que el minuendo sin signo era menor que el sustraendo.
**Nota** `SUB` define `CF`, `OF`, `SF`, `ZF`, `AF` y `PF`. Una resta con signo fuera de rango se señala con `OF`.

#### Restar 5 a 2 en ocho bits

**Clave** `resta-con-prestamo`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar el byte obtenido y los flags de acarreo y desbordamiento.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 2
    sub al, 5
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0xfd`, cuyo valor con signo es -3. La máscara `0x801` deja `0x1`, con `CF=1` y `OF=0`.

### SBB

**Clave** `sbb`
**Definición** `SBB destino, fuente` resta al destino la fuente y el `CF` de entrada.
**Búsqueda** sbb, subtract with borrow, resta con préstamo, borrow, multiprecisión
**Para recordar** En una resta por partes, usa `SUB` en la parte baja y `SBB` en la siguiente parte.
**Nota** `SBB` actualiza los mismos flags que `SUB`. El `CF` resultante es el préstamo de salida.

#### Propagar un préstamo a la parte alta

**Clave** `resta-de-dos-dwords`
**Perfil** `nasm-linux-x64`
**Objetivo** Restar 1 a `0x0000000200000000` con dos registros de 32 bits.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0
    mov edx, 2
    sub eax, 1
    sbb edx, 0
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rdx' \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EDX = 0x1` y `EAX = 0xffffffff`, con `CF=0` al finalizar.

### INC y DEC

**Clave** `inc-dec`
**Definición** `INC` incrementa un registro o una ubicación de memoria en uno. `DEC` la decrementa en uno.
**Búsqueda** inc, dec, incrementar, decrementar, cf conservado, contador, overflow
**Para recordar** `INC` y `DEC` conservan `CF`. Para actualizar el acarreo usa `ADD` o `SUB` con 1.
**Nota** Aunque conservan `CF`, estas instrucciones definen `OF`, `SF`, `ZF`, `AF` y `PF`.

#### Cruzar los extremos con signo y conservar CF

**Clave** `cruzar-limite-del-byte`
**Perfil** `nasm-linux-x64`
**Objetivo** Incrementar `0x7f` y decrementar el resultado después de fijar el acarreo inicial.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x7f
    stc
    inc al
    mov ebx, eax
    pushfq
    pop r8
    dec al
    pushfq
    pop r9
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x ($r8 & 0x801)' \
    -ex 'p/x $rax' \
    -ex 'p/x ($r9 & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Tras `INC`, el byte es `0x80`. Tras `DEC`, vuelve a `0x7f`. Ambos resultados dejan `CF=1` y `OF=1` (máscara `0x801`).

### NEG

**Clave** `neg`
**Definición** `NEG` resta el operando de cero y guarda en el mismo sitio el opuesto en complemento a dos.
**Búsqueda** neg, negar entero, complemento a dos, mínimo con signo, cf, of, 0x80
**Para recordar** Para un operando distinto de cero, `NEG` deja `CF=1`. Negar el mínimo con signo conserva su patrón y activa `OF`.
**Nota** `NEG` define `OF`, `SF`, `ZF`, `AF` y `PF` además de `CF`. Aquí se observan solo `CF` y `OF`.

#### Negar el mínimo con signo y el cero

**Clave** `negar-minimo-y-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Contrastar ambos casos con operandos de ocho bits.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x80
    neg al
    mov ebx, eax
    pushfq
    pop r8
    xor eax, eax
    neg al
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x ($r8 & 0x801)' \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Negar `0x80` produce `0x80` con `CF=1` y `OF=1`. Negar cero produce cero con `CF=0` y `OF=0`.

### MUL

**Clave** `mul`
**Definición** `MUL` multiplica sin signo un operando explícito por el acumulador implícito y entrega un producto de ancho doble.
**Búsqueda** mul, multiplicar sin signo, unsigned, edx:eax, rdx:rax, producto ancho doble
**Para recordar** Para un operando dword, el producto completo queda en `EDX:EAX`. `CF` y `OF` señalan si la mitad alta es distinta de cero.
**Nota** Para byte, el producto queda en `AX`. Para word o qword queda en `DX:AX` o `RDX:RAX`. Los flags `SF`, `ZF`, `AF` y `PF` quedan indefinidos.

#### Leer un producto que ocupa dos dwords

**Clave** `producto-sin-signo-en-dos-partes`
**Perfil** `nasm-linux-x64`
**Objetivo** Multiplicar `0xffffffff` por dos y observar las dos mitades.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0xffffffff
    mov ecx, 2
    mul ecx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rdx' \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EDX:EAX = 0x00000001:0xfffffffe`. `CF=1` y `OF=1`.

### IMUL

**Clave** `imul`
**Definición** `IMUL` multiplica con signo. La forma de un operando conserva un producto de ancho doble. Las formas de dos y tres operandos escriben la parte baja en el destino.
**Búsqueda** imul, multiplicar con signo, signed, tres operandos, truncar producto, cf, of
**Para recordar** En la forma truncada, `CF` y `OF` señalan que el producto completo con signo no cabe en el destino.
**Nota** `SF`, `ZF`, `AF` y `PF` quedan indefinidos. En la forma de tres operandos el último es un inmediato.

#### Detectar un producto con signo fuera del rango de EAX

**Clave** `producto-truncado-a-dword`
**Perfil** `nasm-linux-x64`
**Objetivo** Multiplicar `0x40000000` por dos con tres operandos y observar los flags definidos.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x40000000
    imul eax, eax, 2
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0x80000000` y `CF=1` y `OF=1`. El producto positivo 2147483648 excede el máximo con signo de 32 bits.

### DIV

**Clave** `div`
**Definición** `DIV` divide sin signo un dividendo implícito de ancho doble por un divisor de registro o memoria.
**Búsqueda** div, división sin signo, unsigned, cociente, resto, edx:eax, divide error, #de
**Para recordar** Con `div ecx` el dividendo está en `EDX:EAX`, el cociente queda en `EAX` y el resto en `EDX`.
**Nota** Para dividir un valor sin signo que cabe en `EAX`, pon `EDX` a cero. Un divisor cero o un cociente fuera de rango genera `#DE`. Los flags de estado de `DIV` quedan indefinidos.

#### Dividir diecisiete entre cinco sin signo

**Clave** `dividir-diecisiete`
**Perfil** `nasm-linux-x64`
**Objetivo** Preparar `EDX:EAX` para el valor 17 y leer cociente y resto después de la división.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 17
    xor edx, edx
    mov ecx, 5
    div ecx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d $edx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 3` y `EDX = 2`. Se cumple `17 = 5 × 3 + 2`.

### IDIV

**Clave** `idiv`
**Definición** `IDIV` divide con signo un dividendo de ancho doble. El cociente se trunca hacia cero y el resto tiene el signo del dividendo cuando es distinto de cero.
**Búsqueda** idiv, división con signo, signed, cociente, resto, cdq, divisor cero, #de, sigfpe, división negativa
**Para recordar** Usa `CDQ` para preparar `EDX:EAX` a partir de un entero con signo de 32 bits. Con `idiv ecx`, el cociente queda en `EAX` y el resto en `EDX`.
**Nota** La CPU genera `#DE` si el divisor es cero o si el cociente no cabe en el destino con signo. `IDIV` deja indefinidos los flags de estado.

#### Dividir -17 entre 5

**Clave** `dividir-menos-diecisiete`
**Perfil** `nasm-linux-x64`
**Objetivo** Extender -17 con `CDQ` y leer los dos resultados con signo.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, -17
    cdq
    mov ecx, 5
    idiv ecx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d (int) $eax' \
    -ex 'p/d (int) $edx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Cociente -3 y resto -2. Se cumple `-17 = 5 × (-3) + (-2)`.

#### Observar la excepción de divisor cero

**Clave** `divisor-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Detener en GDB un programa de ejemplo que divide por cero.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov eax, 17
    cdq
    xor ecx, ecx
    idiv ecx
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' \
    -ex 'handle SIGFPE stop print nopass' \
    -ex 'run' \
    -ex 'x/i $pc' ./main
```

**Tipo de resultado** `error-ejecucion`
**Resultado esperado** La instrucción `idiv ecx` produce `#DE`. Linux entrega `SIGFPE` al proceso y GDB muestra la instrucción que falló.

#### Observar la excepción de cociente fuera de rango

**Clave** `cociente-fuera-de-rango`
**Perfil** `nasm-linux-x64`
**Objetivo** Dividir el mínimo con signo de 32 bits entre -1 y detenerse en la instrucción que lo intenta.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov eax, 0x80000000
    cdq
    mov ecx, -1
    idiv ecx
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' \
    -ex 'handle SIGFPE stop print nopass' \
    -ex 'run' \
    -ex 'x/i $pc' ./main
```

**Tipo de resultado** `error-ejecucion`
**Resultado esperado** El cociente matemático 2147483648 excede el rango de `EAX` con signo. `IDIV` produce `#DE` y GDB se detiene por `SIGFPE`.

### CBW, CWDE y CDQE

**Clave** `extension-acumulador`
**Definición** `CBW` extiende el signo de `AL` a `AX`. `CWDE` lo extiende de `AX` a `EAX` y `CDQE`, de `EAX` a `RAX`.
**Búsqueda** cbw, cwde, cdqe, extensión del acumulador, extender signo, al ax eax rax
**Para recordar** La anchura crece dentro del acumulador. Para preparar la mitad alta del dividendo usa `CWD`, `CDQ` o `CQO`.
**Nota** Las tres instrucciones conservan los flags de estado. En modo de 64 bits, `CWDE` escribe `EAX` y limpia la parte alta de `RAX`.

#### Ampliar el mismo número tres veces

**Clave** `ampliar-al-a-rax`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar las representaciones intermedias de -128 en 16 y 32 bits y observar la final de 64.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x80
    cbw
    movzx ebx, ax
    cwde
    mov ecx, eax
    cdqe
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rcx' \
    -ex 'p/x $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 0xff80` guarda la vista de 16 bits y `ECX = 0xffffff80` la de 32. `RAX = 0xffffffffffffff80`.

### CWD, CDQ y CQO

**Clave** `extension-dividendo`
**Definición** `CWD`, `CDQ` y `CQO` copian el signo del acumulador a la mitad alta de `DX:AX`, `EDX:EAX` o `RDX:RAX`, según el ancho.
**Búsqueda** cwd, cdq, cqo, dividir, dividir con signo, extender dividendo, edx:eax, rdx:rax
**Para recordar** Elige la extensión del mismo ancho que el divisor. La parte baja conserva su valor.
**Nota** Cada instrucción conserva los flags de estado. En el ejemplo `0x8000` es negativo en 16 bits y positivo en 32.

#### Comparar qué bit de signo se replica

**Clave** `replicar-signo-del-dividendo`
**Perfil** `nasm-linux-x64`
**Objetivo** Inspeccionar una extensión desde AX, otra desde EAX y otra desde RAX.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x8000
    xor edx, edx
    cwd
    movzx ebx, dx
    cdq
    mov ecx, edx
    mov rax, -1
    cqo
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rcx' \
    -ex 'p/x $rdx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `CWD` produce `DX = 0xffff` (copia en `EBX`), `CDQ` produce `EDX = 0` (copia en `ECX`) y `CQO` produce `RDX = 0xffffffffffffffff`.

### Aritmética multiprecisión

**Clave** `multiprecision`
**Definición** Un entero de más de 64 bits puede repartirse en palabras de 64 bits. Suma o resta desde la parte menos significativa y propaga el acarreo o préstamo a la siguiente.
**Búsqueda** multiprecisión asm, aritmética grande, 128 bits, adc, sbb, carry chain, suma por partes
**Para recordar** Para sumar, usa `ADD` en la parte baja y `ADC` en las partes siguientes. Para restar usa `SUB` y `SBB`.
**Nota** En el ejemplo, cada operando tiene dos qwords. `CF` después de la última instrucción indica un acarreo fuera de los 128 bits.

#### Sumar dos enteros de 128 bits

**Clave** `suma-de-128-bits`
**Perfil** `nasm-linux-x64`
**Objetivo** Forzar un acarreo en el qword bajo y sumarlo al qword alto.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov rax, -1
    mov edx, 1
    mov ebx, 1
    mov ecx, 2
    add rax, rbx
    adc rdx, rcx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rdx' \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RDX:RAX = 0x0000000000000004:0x0000000000000000`, con `CF=0` al terminar.

## Operaciones de bits

**Clave** `bits`

### Definición

**Clave** `definicion`
**Definición** Las operaciones de bits tratan un valor como un conjunto de posiciones binarias. Permiten elegir, combinar, invertir o mover bits dentro de un ancho.
**Búsqueda** operaciones de bits, bitwise, máscara, flags, desplazamiento, rotación, operaciones lógicas
**Para recordar** Numera desde cero el bit menos significativo. Fija el ancho antes de interpretar el resultado.

#### Extraer los cuatro bits bajos

**Clave** `extraer-nibble-bajo`
**Perfil** `nasm-linux-x64`
**Objetivo** Aplicar una máscara que conserva las posiciones 0 a 3.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0xae
    and al, 0x0f
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0x0e`. Los cuatro bits altos quedan a cero.

### AND

**Clave** `and`
**Definición** `AND` produce un 1 en cada posición donde ambos operandos tienen un 1.
**Búsqueda** and, y lógico, bitwise and, máscara, limpiar bits, intersección
**Para recordar** Un 1 en la máscara conserva el bit del destino. Un 0 lo limpia.
**Nota** `AND` limpia `CF` y `OF` y define `SF`, `ZF` y `PF` según el resultado. `AF` queda indefinido.

#### Conservar los bits que coinciden

**Clave** `filtrar-bits`
**Perfil** `nasm-linux-x64`
**Objetivo** Aplicar `0xaa` a `0xf0` y comprobar los bits restantes y el acarreo.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0xf0
    stc
    and al, 0xaa
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0xa0`. La máscara de `CF` y `OF` da cero.

### OR

**Clave** `or`
**Definición** `OR` produce un 1 en cada posición donde al menos uno de los operandos tiene un 1.
**Búsqueda** or, o lógico, bitwise or, activar bits, máscara, unión
**Para recordar** Un 1 en la máscara activa el bit del destino. Un 0 lo conserva.
**Nota** `OR` limpia `CF` y `OF`, define `SF`, `ZF` y `PF` según el resultado y deja `AF` indefinido.

#### Activar los bits cero y dos

**Clave** `activar-dos-bits`
**Perfil** `nasm-linux-x64`
**Objetivo** Combinar `0xa0` con una máscara que añade los bits 0 y 2.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0xa0
    or al, 0x05
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0xa5` y `CF=0` y `OF=0`.

### XOR

**Clave** `xor`
**Definición** `XOR` produce un 1 en las posiciones donde los dos operandos difieren.
**Búsqueda** xor, o exclusivo, bitwise xor, alternar bits, limpiar eax, zero idiom
**Para recordar** `xor eax, eax` deja `RAX` a cero en modo de 64 bits.
**Nota** `XOR` limpia `CF` y `OF`, define `SF`, `ZF` y `PF` según el resultado y deja `AF` indefinido.

#### Comparar dos patrones y limpiar EAX

**Clave** `diferencias-y-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar los bits distintos en EBX y observar RAX después de hacer XOR consigo mismo.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0b0011
    xor al, 0b0101
    mov ebx, eax
    xor eax, eax
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x40)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 0x6`, `RAX = 0` y `ZF=1`.

### NOT

**Clave** `not`
**Definición** `NOT` invierte todos los bits del operando y guarda el resultado en el mismo lugar.
**Búsqueda** not, complemento a uno, invertir bits, bitwise not, flags conservados
**Para recordar** `NOT` conserva los flags. Invertir todos los bits es el complemento a uno.

#### Invertir un patrón y observar CF

**Clave** `invertir-byte`
**Perfil** `nasm-linux-x64`
**Objetivo** Invertir los bits de 0x55 con un acarreo previamente fijado.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x55
    stc
    not al
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0xaa` y `CF=1` se conserva.

### SHL y SAL

**Clave** `shl-sal`
**Definición** `SHL` y `SAL` desplazan bits a la izquierda y rellenan por la derecha con ceros. Ambos nombres designan la misma operación.
**Búsqueda** shl, sal, shift left, desplazamiento izquierda, mover bits, acarreo
**Para recordar** Con un desplazamiento de 1, `CF` recibe el bit alto que salió y `OF` resulta del XOR entre `CF` y el nuevo bit alto.
**Nota** El conteo se reduce a sus 5 bits bajos, o 6 si el operando es de 64 bits. Un conteo enmascarado de cero conserva los flags. Para un conteo distinto de cero, `SF`, `ZF` y `PF` dependen del resultado y `AF` queda indefinido. `OF` se define para 1 y `CF` queda indefinido si el conteo alcanza el ancho del destino.

#### Comparar SHL y SAL con un paso

**Clave** `desplazar-81-a-la-izquierda`
**Perfil** `nasm-linux-x64`
**Objetivo** Desplazar 0x81 con ambos mnemónicos y leer los flags de la segunda instrucción.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x81
    mov ebx, eax
    shl al, 1
    sal bl, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x $rbx' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL` y `BL` quedan en `0x02`. El bit alto que salió deja `CF=1` y el nuevo bit alto cero deja `OF=1`.

### SHR

**Clave** `shr`
**Definición** `SHR` desplaza bits a la derecha y rellena con ceros por la izquierda. Sirve para desplazar una cantidad sin signo.
**Búsqueda** shr, shift right, desplazamiento lógico derecha, unsigned, división por dos
**Para recordar** Con un desplazamiento de 1, `CF` recibe el bit bajo que salió y `OF` copia el bit alto anterior.
**Nota** El conteo enmascarado de cero conserva los flags. Para un conteo distinto de cero, `SF`, `ZF` y `PF` dependen del resultado y `AF` queda indefinido. `OF` se define para 1 y `CF` queda indefinido si el conteo alcanza el ancho.

#### Desplazar 0x81 sin signo

**Clave** `desplazar-81-a-la-derecha`
**Perfil** `nasm-linux-x64`
**Objetivo** Ver qué bits conserva el resultado cuando el extremo alto se rellena con cero.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x81
    shr al, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0x40`, `CF=1` y `OF=1`.

### SAR

**Clave** `sar`
**Definición** `SAR` desplaza bits a la derecha replicando el bit de signo por la izquierda.
**Búsqueda** sar, arithmetic shift right, desplazamiento aritmético, signo, negativo, floor
**Para recordar** Para un negativo, desplazar a la derecha equivale a dividir por una potencia de dos redondeando hacia abajo. `IDIV` trunca hacia cero.
**Nota** Con un paso, `CF` recibe el bit bajo anterior y `OF` queda en cero. Para conteo distinto de cero, `SF`, `ZF` y `PF` dependen del resultado y `AF` queda indefinido.

#### Desplazar -5 sin perder el signo

**Clave** `desplazar-negativo`
**Perfil** `nasm-linux-x64`
**Objetivo** Aplicar `SAR` a un byte con signo y contrastarlo con el truncado de una división.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0xfb
    sar al, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/d (signed char) $al' \
    -ex 'p/x ($eflags & 0x801)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** -5 desplazado un bit da -3, con patrón `0xfd`. `CF=1` y `OF=0`. Dividir -5 entre 2 con `IDIV` daría -2.

### ROL y ROR

**Clave** `rol-ror`
**Definición** `ROL` gira a la izquierda y `ROR` gira a la derecha. Los bits que salen por un extremo vuelven por el otro.
**Búsqueda** rol, ror, rotate, rotación, girar, bits circulares, cf
**Para recordar** Con un giro de un paso, `CF` recibe el bit que salió. El valor anterior de `CF` queda fuera del giro.
**Nota** Las rotaciones dejan `SF`, `ZF`, `AF` y `PF` intactos. `OF` se define para el giro de un paso.

#### Girar 0x81 a la izquierda y devolverlo

**Clave** `girar-en-ocho-bits`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar el resultado intermedio de ROL y aplicar ROR para recuperar el byte inicial.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x81
    rol al, 1
    mov ebx, eax
    pushfq
    pop r8
    ror al, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x ($r8 & 1)' \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `ROL` da `0x03` con `CF=1` y `ROR` recupera `0x81` con `CF=1`.

### RCL y RCR

**Clave** `rcl-rcr`
**Definición** `RCL` y `RCR` giran el operando a través del acarreo. `CF` actúa como una posición adicional del conjunto.
**Búsqueda** rcl, rcr, rotate through carry, rotación con acarreo, cf, nueve bits
**Para recordar** Con un paso, el `CF` anterior entra por un extremo y el bit que sale se convierte en el nuevo `CF`.
**Nota** `SF`, `ZF`, `AF` y `PF` se conservan. `OF` se define para un giro de un paso.

#### Girar un byte y su acarreo

**Clave** `girar-con-acarreo`
**Perfil** `nasm-linux-x64`
**Objetivo** Partir de 0x80 y CF=0. Girar un paso a la izquierda y otro a la derecha.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x80
    clc
    rcl al, 1
    mov ebx, eax
    pushfq
    pop r8
    rcr al, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x ($r8 & 1)' \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RCL` deja `AL = 0x00` y `CF=1`. `RCR` recupera `AL = 0x80` y `CF=0`.

### Máscaras

**Clave** `mascaras`
**Definición** Una máscara selecciona posiciones concretas sobre las que actúa una operación de bits.
**Búsqueda** máscara de bits, bitmask, seleccionar bit, limpiar bit, activar bit, alternar bit
**Para recordar** Limpia una posición con AND y una máscara que tenga cero allí. Actívala con OR o altérnala con XOR usando una máscara que tenga uno allí.

#### Limpiar, activar y alternar bits

**Clave** `limpiar-activar-alternar`
**Perfil** `nasm-linux-x64`
**Objetivo** Desde 0b1010, limpiar el bit 3, activar el 0 y alternar el 1.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0b1010
    and al, 0b11110111
    mov ebx, eax
    or al, 0b00000001
    mov ecx, eax
    xor al, 0b00000010
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rcx' \
    -ex 'p/x $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Los tres valores son `0x02` tras AND, `0x03` tras OR y `0x01` tras XOR.

### BT, BTS, BTR y BTC

**Clave** `bt`
**Definición** `BT` copia el bit seleccionado a `CF`. `BTS`, `BTR` y `BTC` también copian su valor anterior y luego lo activan, limpian o alternan, respectivamente.
**Búsqueda** bt, bts, btr, btc, bit test, bit set, bit reset, bit complement, cf
**Para recordar** `CF` contiene el valor anterior del bit, incluso cuando se modifica el operando.
**Nota** Aquí el operando es un registro y se usan índices válidos para su ancho. El ejemplo guarda `CF` con `SETC`, que lo copia a un byte.

#### Consultar y modificar bits de EAX

**Clave** `leer-bit-anterior`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar cada valor anterior antes de que otra operación reemplace CF.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0b1010
    bt eax, 1
    setc r8b
    bts eax, 0
    setc r9b
    btr eax, 3
    setc r10b
    btc eax, 1
    setc r11b
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x ($r8 & 1)' \
    -ex 'p/x ($r9 & 1)' \
    -ex 'p/x ($r10 & 1)' \
    -ex 'p/x ($r11 & 1)' \
    -ex 'p/x $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Los valores de `CF` guardados son `1`, `0`, `1` y `1`, en ese orden. `EAX` queda en `0x1`.

### BSF y BSR

**Clave** `bsf-bsr`
**Definición** `BSF` busca el índice del bit en uno menos significativo. `BSR` busca el del más significativo.
**Búsqueda** bsf, bsr, bit scan, buscar primer bit, buscar último bit, zf, operando cero
**Para recordar** Si la fuente es cero, `ZF=1` y el destino queda indefinido. Consulta ZF antes de usar el índice.
**Nota** Cuando hay algún bit en uno, `ZF=0`. Los otros flags de estado se dejan indefinidos.

#### Buscar extremos de un patrón y detectar el vacío

**Clave** `buscar-primero-ultimo-y-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Buscar ambos índices en 0x28 y luego consultar solo ZF al buscar en cero.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x28
    bsf ebx, eax
    bsr ecx, eax
    xor eax, eax
    bsf edx, eax
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $ebx' \
    -ex 'p/d $ecx' \
    -ex 'p/x ($eflags & 0x40)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 3`, `ECX = 5` y, tras buscar en cero, `ZF=1`. El ejemplo omite EDX en esa última comprobación.

## Comparaciones y control de flujo

**Clave** `control`

### Definición

**Clave** `definicion`
**Definición** El flujo de ejecución puede avanzar a la instrucción siguiente, saltar a una etiqueta o repetir un bloque según una condición.
**Búsqueda** control de flujo asm, flujo secuencial, salto condicional, rama, condición, bucle
**Para recordar** Una comparación fija los flags y un salto condicional elige la siguiente ruta.

#### Elegir una ruta después de comparar

**Clave** `saltar-segun-comparacion`
**Perfil** `nasm-linux-x64`
**Objetivo** Ver a qué asignación llega la CPU cuando los valores son iguales.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 9
    cmp eax, 9
    je .coincide
    mov ebx, 7
    jmp observar
.coincide:
    mov ebx, 42
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 42`. El salto tomado omite la asignación que deja `EBX = 7`.

### CMP

**Clave** `cmp`
**Definición** `CMP destino, fuente` calcula los flags como si restara la fuente al destino. Ambos operandos conservan sus valores.
**Búsqueda** cmp, comparar asm, comparación intel, flags, zf, cf, diferencia
**Para recordar** El orden de los operandos importa. Después de `cmp eax, ebx`, las condiciones comparan `EAX` frente a `EBX`.
**Nota** `CMP` define los mismos flags de estado que `SUB`. Verifica `ZF` para igualdad, `CF` para orden sin signo y `SF` junto con `OF` para orden con signo.

#### Comprobar igualdad y conservar el registro

**Clave** `igualdad-sin-escribir`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar 42 consigo mismo e inspeccionar `EAX`, `ZF` y `CF`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 42
    cmp eax, 42
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/x ($eflags & 0x41)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 42`, `ZF=1` y `CF=0`. La máscara `0x41` queda en `0x40`.

### TEST

**Clave** `test`
**Definición** `TEST` fija los flags según el AND de sus operandos y conserva sus valores originales.
**Búsqueda** test, and sin guardar, comprobar bit, máscara, comprobar cero, zf
**Para recordar** `test eax, eax` activa `ZF` si `EAX` es cero. Una máscara permite consultar solo ciertos bits.
**Nota** `TEST` define `SF`, `ZF` y `PF`, limpia `CF` y `OF` y deja `AF` indefinido.

#### Consultar un bit apagado

**Clave** `probar-mascara-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Seleccionar el bit 1 de `0x84` y observar el resultado en `ZF`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x84
    test eax, 0x02
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($eflags & 0x40)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 0x84`. El AND con `0x02` da cero y deja `ZF=1`.

### JMP

**Clave** `jmp`
**Definición** `JMP` transfiere incondicionalmente el flujo al destino indicado. En código de usuario es habitual saltar a una etiqueta del mismo segmento.
**Búsqueda** jmp, salto incondicional, goto, salto directo, salto indirecto
**Para recordar** Con una etiqueta, el ensamblador codifica el desplazamiento al destino. `jmp rax` usa la dirección que contiene `RAX`.
**Nota** `JMP` conserva los flags. El ejemplo usa un salto directo cercano.

#### Saltar por encima de una instrucción

**Clave** `omitir-asignacion`
**Perfil** `nasm-linux-x64`
**Objetivo** Asignar 7 y saltar a la observación antes de que otra instrucción cambie `EAX`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 7
    jmp observar
    mov eax, 99
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 7`.

### Jcc de igualdad

**Clave** `jcc-igualdad`
**Definición** `JE` y `JZ` saltan cuando `ZF=1`. `JNE` y `JNZ` saltan cuando `ZF=0`.
**Búsqueda** je, jz, jne, jnz, igualdad asm, desigualdad asm, jcc igualdad, zero flag
**Para recordar** Usa los nombres de igualdad después de `CMP` y los nombres de cero cuando la condición se refiere a un resultado.

#### Distinguir valores iguales y distintos

**Clave** `comparar-igual-y-distinto`
**Perfil** `nasm-linux-x64`
**Objetivo** Usar `JNE` con dos valores iguales y `JE` con dos valores distintos.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 42
    xor ebx, ebx
    xor ecx, ecx
    cmp eax, 42
    jne .siguiente
    mov ebx, 1
.siguiente:
    cmp eax, 41
    je observar
    mov ecx, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rcx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 1` y `ECX = 1`. Se recorrió la rama de igualdad en la primera comparación y la de desigualdad en la segunda.

### Jcc con signo

**Clave** `jcc-signo`
**Definición** Para orden con signo tras `CMP`, `JL` comprueba `SF≠OF` y `JGE` comprueba `SF=OF`. `JLE` y `JG` también tienen en cuenta `ZF`.
**Búsqueda** jl, jle, jg, jge, jcc con signo, salto orden firmado, signed comparison, extremos
**Para recordar** `JG` exige `ZF=0` y `SF=OF`. `JLE` salta con `ZF=1` o `SF≠OF`.
**Nota** En este ejemplo las dos ramas reutilizan los flags del mismo `CMP`. `MOV` y los saltos los conservan.

#### Leer los mismos bits con y sin signo

**Clave** `mismos-bits-dos-ordenes`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar `0x80000000` y `0x7fffffff` y registrar qué interpretaciones toman los saltos.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x80000000
    mov edx, 0x7fffffff
    xor ebx, ebx
    xor ecx, ecx
    cmp eax, edx
    jl .menor_con_signo
    jmp .orden_sin_signo
.menor_con_signo:
    mov ebx, 1
.orden_sin_signo:
    ja .mayor_sin_signo
    jmp observar
.mayor_sin_signo:
    mov ecx, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rcx' \
    -ex 'p/x ($eflags & 0x8c1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El primer valor es menor con signo y mayor sin signo. `EBX = 1` y `ECX = 1`. El `CMP` deja `SF=0` y `OF=1`.

### Jcc sin signo

**Clave** `jcc-sin-signo`
**Definición** Para orden sin signo tras `CMP`, `JB` usa `CF=1` y `JAE` usa `CF=0`. `JBE` usa `CF=1` o `ZF=1`, y `JA` exige que ambos sean cero.
**Búsqueda** jb, jbe, ja, jae, jcc sin signo, above below, unsigned comparison, carry
**Para recordar** Los nombres above y below corresponden al orden sin signo. `JB` y `JC` comparten condición.

#### Comparar cero con el mayor dword sin signo

**Clave** `cero-contra-maximo`
**Perfil** `nasm-linux-x64`
**Objetivo** Saltar si cero está por debajo de `0xffffffff` en la interpretación sin signo.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    xor eax, eax
    xor ebx, ebx
    mov edx, 0xffffffff
    cmp eax, edx
    jb .por_debajo
    jmp observar
.por_debajo:
    mov ebx, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x ($eflags & 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 1` y `CF=1`. Cero es menor que 4294967295.

### Jcc de flags

**Clave** `jcc-flags`
**Definición** Los saltos `JO`, `JC`, `JS` y `JP` consultan directamente `OF`, `CF`, `SF` y `PF`, respectivamente.
**Búsqueda** jo, jno, jc, jnc, js, jns, jp, jnp, jcc flags, desbordamiento, paridad
**Para recordar** Coloca el salto después de la instrucción que define el flag que quieres comprobar.
**Nota** Las formas con `N` consultan el estado opuesto. Por ejemplo, `JNO` salta si `OF=0`.

#### Saltar al desbordar un byte con signo

**Clave** `detectar-of-con-jo`
**Perfil** `nasm-linux-x64`
**Objetivo** Consultar `OF` después de sumar a `0x7f`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 0x7f
    xor ebx, ebx
    add al, 1
    jo .fuera_de_rango
    jmp observar
.fuera_de_rango:
    mov ebx, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x $rbx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0x80` y `EBX = 1`. `JO` tomó la rama de desbordamiento.

### SETcc

**Clave** `setcc`
**Definición** `SETcc` escribe un byte con 1 si se cumple su condición y con 0 en caso contrario. Admite un registro de ocho bits o un byte de memoria.
**Búsqueda** setcc, setl, sete, setz, booleano asm, materializar condición, movzx
**Para recordar** Con `setl bl` cambias `BL`. Usa `MOVZX` para obtener un booleano de ancho completo.
**Nota** `SETcc` conserva los flags de la comparación.

#### Guardar una comparación como booleano

**Clave** `convertir-menor-en-uno`
**Perfil** `nasm-linux-x64`
**Objetivo** Escribir el resultado con signo en `BL` y copiarlo como entero a `EDX`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, -1
    mov ecx, 1
    mov ebx, 0x11223300
    cmp eax, ecx
    setl bl
    movzx edx, bl
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rbx' \
    -ex 'p/x $rdx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 0x11223301` y `EDX = 1`. Se conserva la parte de `EBX` situada fuera de `BL`.

### CMOVcc

**Clave** `cmovcc`
**Definición** `CMOVcc` lee un operando fuente y lo copia al registro destino si se cumple su condición. La fuente puede ser un registro o memoria.
**Búsqueda** cmov, cmovcc, cmovl, movimiento condicional, máximo asm, selección
**Para recordar** `CMOVcc` conserva los flags. La fuente de memoria debe ser válida aun cuando la condición resulte falsa.

#### Elegir el mayor entero con signo

**Clave** `seleccionar-maximo-con-signo`
**Perfil** `nasm-linux-x64`
**Objetivo** Mover `EBX` a `EAX` si el primer valor es menor.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, -5
    mov ebx, 4
    cmp eax, ebx
    cmovl eax, ebx
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 4`. El `CMP` detecta que -5 es menor que 4 y `CMOVL` copia el segundo valor.

### LOOP y JRCXZ/JECXZ

**Clave** `loop`
**Definición** En modo de 64 bits, `LOOP` decrementa `RCX` con el tamaño de dirección predeterminado y salta si el contador sigue distinto de cero.
**Búsqueda** loop, jrcxz, jecxz, contador rcx, ecx cero, bucle acotado asm
**Para recordar** Comprueba con `JRCXZ` si el contador ya es cero antes de entrar a un bucle con `LOOP`.
**Nota** `JRCXZ` comprueba `RCX` y `JECXZ` comprueba `ECX`. Estas comprobaciones y `LOOP` conservan los flags.

#### Contar con un límite y distinguir RCX de ECX

**Clave** `contar-sin-rebasar-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Detectar un contador cero, sumar 3, 2 y 1, y probar un valor cuyo ECX es cero.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    xor eax, eax
    xor ecx, ecx
    jrcxz .carga
    mov eax, 99
.carga:
    mov ecx, 3
.repite:
    add eax, ecx
    loop .repite
    xor edx, edx
    mov rcx, 0x100000000
    jecxz .ecx_es_cero
    jmp observar
.ecx_es_cero:
    mov edx, 1
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x $rdx' \
    -ex 'p/x $rcx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 6`, `EDX = 1` y `RCX = 0x100000000`. `JECXZ` toma la rama porque `ECX` es cero.

### if / else

**Clave** `if-else`
**Definición** Un `if / else` usa un salto condicional para elegir entre dos bloques y un punto común donde ambos caminos se reúnen.
**Búsqueda** if else asm, si sino, rama condicional, jle, dos ramas
**Para recordar** La primera rama necesita un salto al final para que la ejecución omita la segunda.

#### Ejecutar la rama si el valor supera 5

**Clave** `rama-si`
**Perfil** `nasm-linux-x64`
**Objetivo** Elegir un valor según la comparación con 5 y continuar en el mismo punto.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 7
    cmp eax, 5
    jle .sino
    mov ebx, 1
    jmp observar
.sino:
    mov ebx, 0
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 1`. Se tomó la rama que representa la condición verdadera.

#### Ejecutar la rama alternativa al llegar al límite

**Clave** `rama-sino`
**Perfil** `nasm-linux-x64`
**Objetivo** Elegir un valor según la comparación con 5 y continuar en el mismo punto.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov eax, 5
    cmp eax, 5
    jle .sino
    mov ebx, 1
    jmp observar
.sino:
    mov ebx, 0
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EBX = 0`. La comparación con 5 elige la rama alternativa cuando hay igualdad.

### while y do-while

**Clave** `while`
**Definición** `while` comprueba la condición antes del cuerpo. `do-while` ejecuta el cuerpo y después comprueba si debe repetirlo.
**Búsqueda** while, do while, do-while, condición previa, condición posterior, bucles acotados
**Para recordar** Actualiza en cada iteración el valor de cuya comparación depende la salida.

#### Probar ambos bucles con un límite inicial de cero

**Clave** `limite-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar una prueba previa y otra posterior con el mismo límite.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov ecx, 0
    xor eax, eax
    xor ebx, ebx
.antes:
    cmp eax, ecx
    jae .despues
    inc eax
    jmp .antes
.despues:
    inc ebx
    cmp ebx, ecx
    jb .despues
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El `while` se ejecutó cero veces (`EAX = 0`). El `do-while` se ejecutó una vez (`EBX = 1`).

#### Probar ambos bucles con límite tres

**Clave** `limite-tres`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar una prueba previa y otra posterior con el mismo límite.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov ecx, 3
    xor eax, eax
    xor ebx, ebx
.antes:
    cmp eax, ecx
    jae .despues
    inc eax
    jmp .antes
.despues:
    inc ebx
    cmp ebx, ecx
    jb .despues
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Ambos cuerpos se ejecutaron tres veces. `EAX = 3` y `EBX = 3`.

### for

**Clave** `for`
**Definición** Un bucle `for` combina inicialización, comprobación, cuerpo y actualización de un contador.
**Búsqueda** for asm, iteración, índice, sumar índices, contador, límite exclusivo
**Para recordar** Con el intervalo `[0, límite)`, termina cuando el índice es mayor o igual que el límite.

#### Sumar los índices del cero al tres

**Clave** `sumar-indices`
**Perfil** `nasm-linux-x64`
**Objetivo** Acumular los índices de un recorrido que termina antes de cuatro.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    xor eax, eax
    xor ecx, ecx
    mov edx, 4
.bucle:
    cmp ecx, edx
    jae observar
    add eax, ecx
    inc ecx
    jmp .bucle
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d $ecx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 6` y el contador `ECX = 4` al salir.

### switch y tablas de saltos

**Clave** `switch`
**Definición** Una tabla de saltos asocia índices válidos con destinos. El programa comprueba el índice, lee la entrada y salta a la dirección resultante.
**Búsqueda** switch asm, tabla de saltos asm, jump table, salto indirecto, caso por defecto, índice fuera de rango
**Para recordar** Valida el índice antes del acceso. La comparación sin signo `ja` también envía los índices negativos al caso por defecto.
**Nota** La tabla utiliza desplazamientos de 32 bits con signo respecto de un símbolo base. `MOVSXD` restaura el desplazamiento de 64 bits antes de sumar la base.

#### Elegir el caso con índice 1

**Clave** `caso-en-rango`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar el índice antes de leer la tabla y calcular el destino a partir de su desplazamiento.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov edi, 1
    cmp edi, 2
    ja por_defecto
    lea rbx, [rel tabla]
    movsxd rax, dword [rbx + rdi*4]
    add rax, rbx
    jmp rax
observar:
    mov eax, 60
    xor edi, edi
    syscall

caso0:
    mov eax, 10
    jmp observar
caso1:
    mov eax, 20
    jmp observar
caso2:
    mov eax, 30
    jmp observar
por_defecto:
    mov eax, 99
    jmp observar
align 4
tabla:
    dd caso0 - tabla, caso1 - tabla, caso2 - tabla
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 20`. La comprobación valida el índice y la segunda entrada conduce a `caso1`.

#### Redirigir un índice negativo al caso por defecto

**Clave** `indice-negativo`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar el índice antes de leer la tabla y calcular el destino a partir de su desplazamiento.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov edi, -1
    cmp edi, 2
    ja por_defecto
    lea rbx, [rel tabla]
    movsxd rax, dword [rbx + rdi*4]
    add rax, rbx
    jmp rax
observar:
    mov eax, 60
    xor edi, edi
    syscall

caso0:
    mov eax, 10
    jmp observar
caso1:
    mov eax, 20
    jmp observar
caso2:
    mov eax, 30
    jmp observar
por_defecto:
    mov eax, 99
    jmp observar
align 4
tabla:
    dd caso0 - tabla, caso1 - tabla, caso2 - tabla
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 99`. La comparación sin signo toma `por_defecto` antes de leer la tabla.

## Pila y subrutinas

**Clave** `pila`

### Definición

**Clave** `definicion`
**Definición** La pila guarda datos temporales y direcciones de retorno en orden LIFO. En modo de 64 bits, `RSP` señala la cima.
**Búsqueda** pila asm, stack, lifo, rsp, push, pop, subrutina, temporales
**Para recordar** El último valor agregado es el primero que se retira. Libera el espacio que reservaste antes de regresar.

#### Recuperar dos valores en orden inverso

**Clave** `recuperar-orden-lifo`
**Perfil** `nasm-linux-x64`
**Objetivo** Apilar 7 y 11, retirarlos e inspeccionar si se recuperó la cima inicial.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    push 7
    push 11
    pop rbx
    pop rax
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $rbx' \
    -ex 'p/d $rax' \
    -ex 'p/d ($rsp - $r12)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RBX = 11`, `RAX = 7` y `RSP - R12 = 0`.

### PUSH

**Clave** `push`
**Definición** `PUSH` reduce el puntero de pila y guarda el valor en la nueva cima. Con un registro de 64 bits usa ocho bytes.
**Búsqueda** push, apilar, guardar en pila, rsp, qword, cima, decremento
**Para recordar** La pila crece hacia direcciones menores. `push rax` hace que `[rsp]` contenga los ocho bytes del registro.
**Nota** Para un inmediato pequeño como `7`, el valor se extiende con signo al ancho del dato apilado. `PUSH` conserva los flags.

#### Observar la cima tras apilar RAX

**Clave** `medir-y-leer-cima`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar el puntero inicial con la cima después de apilar 42.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    mov eax, 42
    push rax
observar:
    add rsp, 8
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d ($r12 - $rsp)' \
    -ex 'x/gx $rsp' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `R12 - RSP = 8`. El qword de la cima es `0x000000000000002a`.

### POP

**Clave** `pop`
**Definición** `POP` a un registro general como `RAX` lee el dato de la cima, lo copia al destino y avanza el puntero de pila según el ancho.
**Búsqueda** pop, desapilar, recuperar de pila, rsp, cima, qword
**Para recordar** `pop rax` consume ocho bytes de la pila en modo de 64 bits.
**Nota** `POP` conserva los flags. Un valor previamente apilado es válido para recuperar con el mismo ancho.

#### Recuperar un qword y comprobar RSP

**Clave** `retirar-qword`
**Perfil** `nasm-linux-x64`
**Objetivo** Retirar el valor que acaba de apilarse y comparar con el puntero inicial.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    push 7
    pop rax
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $rax' \
    -ex 'p/d ($rsp - $r12)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RAX = 7` y `RSP - R12 = 0`.

### CALL

**Clave** `call`
**Definición** Una llamada cercana con `CALL` guarda en la pila la dirección de la instrucción siguiente y transfiere el control a la subrutina.
**Búsqueda** call, llamada asm, llamar subrutina, llamada anidada, dirección de retorno, rsp, sysv
**Para recordar** En la ABI System V AMD64, la pila debe estar alineada a 16 bytes justo antes de una llamada ordinaria.
**Nota** Al entrar a la subrutina, `CALL` ya reservó ocho bytes para el retorno. La función exterior vuelve a alinear la pila antes de llamar a la interior. `CALL` conserva los flags.

#### Encadenar dos llamadas y mantener la pila alineada

**Clave** `llamadas-anidadas`
**Perfil** `nasm-linux-x64`
**Objetivo** Llamar a una rutina que delega en otra, sumar uno y regresar al punto de observación.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    call exterior
observar:
    mov eax, 60
    xor edi, edi
    syscall

exterior:
    sub rsp, 8
    call interior
    add rsp, 8
    add eax, 1
    ret
interior:
    mov r11, rsp
    and r11d, 15
    mov eax, 41
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d ($rsp - $r12)' \
    -ex 'p/d $r11' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 42` y `RSP - R12 = 0` al volver. `R11 = 8` guarda el residuo de `RSP` módulo 16 al entrar a la función interior.

### RET

**Clave** `ret`
**Definición** El retorno cercano con `RET` retira de la pila la dirección guardada por `CALL` y reanuda la ejecución en esa dirección.
**Búsqueda** ret, return asm, retornar subrutina, dirección de retorno, cadena call ret, rip
**Para recordar** Antes de `RET`, restaura `RSP` a la posición donde quedó guardada su dirección de retorno.
**Nota** El ejemplo usa `RET` sin inmediato. Conserva los flags y devuelve el valor de la subrutina en `EAX` según el contrato del ejemplo.

#### Comparar la dirección guardada con el destino del retorno

**Clave** `volver-al-sitio-de-llamada`
**Perfil** `nasm-linux-x64`
**Objetivo** Copiar la dirección de retorno a un registro y compararla con `RIP` al regresar.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    call valor
observar:
    mov eax, 60
    xor edi, edi
    syscall

valor:
    mov r10, [rsp]
    mov eax, 42
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $rax' \
    -ex 'p/x ($rsp - $r12)' \
    -ex 'p/x ($r10 - $rip)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 42`, `RSP - R12 = 0` y `R10 - RIP = 0`. La instrucción pendiente es la que sigue al `CALL`.

### Frame y variables locales

**Clave** `stack-frame`
**Definición** Un marco de pila puede usar `RBP` como referencia estable mientras `RSP` cambia. Las variables locales reservadas por la función se alcanzan por desplazamientos.
**Búsqueda** stack frame asm, marco de pila, variables locales, rbp menos 4, prólogo, epílogo, stack frame
**Para recordar** Reserva primero los bytes que vas a usar. Recupera `RBP` y `RSP` al terminar.
**Nota** El ejemplo crea el marco explícitamente con `push rbp`, `mov rbp, rsp` y una reserva de 16 bytes. Dos dwords se mantienen dentro de ese espacio.

#### Sumar dos variables locales en un marco explícito

**Clave** `sumar-dwords-locales`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar dos dwords dentro del marco y verificar los punteros al volver al llamador.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    mov r13, rbp
    call suma_local
observar:
    mov eax, 60
    xor edi, edi
    syscall

suma_local:
    push rbp
    mov rbp, rsp
    sub rsp, 16
    mov dword [rbp - 4], 7
    mov dword [rbp - 8], 35
    mov eax, [rbp - 4]
    add eax, [rbp - 8]
    mov rsp, rbp
    pop rbp
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d ($rsp - $r12)' \
    -ex 'p/d ($rbp - $r13)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 42`. Tanto `RSP - R12` como `RBP - R13` quedan en cero.

### ENTER y LEAVE

**Clave** `enter-leave`
**Definición** Con nivel de anidación cero, `ENTER` guarda `RBP`, fija la base del marco y reserva espacio local. `LEAVE` restaura la cima a partir de `RBP` y recupera el `RBP` guardado.
**Búsqueda** enter, leave, marco de pila, enter 16 0, prólogo, epílogo, rbp rsp
**Para recordar** `LEAVE` deshace el marco. `RET` usa después la dirección que guardó el llamador.
**Nota** El ejemplo usa `enter 16, 0`. Ambas instrucciones conservan los flags.

#### Reservar espacio con ENTER y recuperarlo con LEAVE

**Clave** `marco-con-enter`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar un dword local y comprobar el valor y los punteros después de `LEAVE` y `RET`.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    mov r13, rbp
    call valor_local
observar:
    mov eax, 60
    xor edi, edi
    syscall

valor_local:
    enter 16, 0
    mov dword [rbp - 4], 42
    mov eax, [rbp - 4]
    leave
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d ($rsp - $r12)' \
    -ex 'p/d ($rbp - $r13)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 42`, `RSP - R12 = 0` y `RBP - R13 = 0`.

### Guardado de registros

**Clave** `guardar-registros`
**Definición** Un contrato de llamada define qué registros conserva la función. Si una rutina modifica un registro que debe preservar, guarda su valor y lo restaura antes de volver.
**Búsqueda** guardar registros, preservar rbx, callee saved, caller saved, convención de llamada, sysv amd64
**Para recordar** En System V AMD64, el llamador puede contar con `RBX`, `RBP` y `R12` a `R15` conservados. Además recupera el valor de `RSP`.
**Nota** En este ejemplo `RBX` sirve de temporal dentro de la función y `EAX` lleva el resultado.

#### Usar RBX y devolverlo con su valor anterior

**Clave** `conservar-rbx`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar `RBX` en la pila y comprobar que el llamador ve su valor original junto al resultado.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    mov ebx, 7
    call calcular
observar:
    mov eax, 60
    xor edi, edi
    syscall

calcular:
    push rbx
    mov ebx, 42
    mov eax, ebx
    pop rbx
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $eax' \
    -ex 'p/d $ebx' \
    -ex 'p/d ($rsp - $r12)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `EAX = 42`, `RBX = 7` y `RSP - R12 = 0`.

### Recursión

**Clave** `recursion`
**Definición** Una subrutina recursiva resuelve un caso directamente y se llama a sí misma con un problema más pequeño en los demás casos.
**Búsqueda** recursión asm, factorial asm, factorial, caso base, llamada recursiva, preservar pila
**Para recordar** Define un caso base alcanzable. Conserva los datos de cada nivel hasta que vuelva su llamada hija.
**Nota** El argumento es un entero sin signo en `EDI`. El programa prueba 0 y 5, cuyos factoriales caben en el resultado de 32 bits. Guardar `RBX` también alinea `RSP` antes de la llamada recursiva.

#### Calcular factorial con caso base y retorno equilibrado

**Clave** `factorial-acotado`
**Perfil** `nasm-linux-x64`
**Objetivo** Invocar el caso base y una cadena breve de llamadas, y observar ambos resultados, `RBX` y la pila.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    mov ebx, 77
    xor edi, edi
    call factorial
    mov r13d, eax
    mov edi, 5
    call factorial
observar:
    mov eax, 60
    xor edi, edi
    syscall

factorial:
    cmp edi, 1
    jbe .base
    push rbx
    mov ebx, edi
    dec edi
    call factorial
    imul eax, ebx
    pop rbx
    ret
.base:
    mov eax, 1
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $r13' \
    -ex 'p/d $eax' \
    -ex 'p/d $ebx' \
    -ex 'p/d ($rsp - $r12)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `0! = 1` en `R13` y `5! = 120` en `EAX`. `RBX = 77` y `RSP - R12 = 0` después de ambas llamadas.

## Fuentes

- [Intel 64 and IA-32 Architectures Software Developer’s Manual, revisión 093](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html), vol. 1, registros generales, y vol. 2, `MOV`.
- [NASM 3.02, sintaxis y referencias a memoria](https://www.nasm.us/doc/nasm03.html).
- [NASM 3.02, opciones de línea de comandos](https://www.nasm.us/doc/nasm02.html) y [directivas](https://www.nasm.us/doc/nasm08.html).
- [GNU Binutils, readelf](https://sourceware.org/binutils/docs/binutils/readelf.html) y [objdump](https://sourceware.org/binutils/docs/binutils/objdump.html).
- [GNU ld, punto de entrada](https://sourceware.org/binutils/docs/ld/Entry-Point.html).
- [GNU GDB, paso a paso](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Continuing-and-Stepping.html).
- [Linux, tabla de llamadas del sistema x86-64](https://github.com/torvalds/linux/blob/master/arch/x86/entry/syscalls/syscall_64.tbl).
- [Linux man-pages, registros de las llamadas al sistema](https://man7.org/linux/man-pages/man2/syscall.2.html).
- [NASM 3.02, formato ELF](https://www.nasm.us/doc/nasm09.html).
- [GNU GDB, consulta de registros](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Registers.html).
- [Linux man-pages, mapeos y permisos del proceso](https://man7.org/linux/man-pages/man5/proc_pid_maps.5.html).
- [Linux man-pages, señales de procesos](https://man7.org/linux/man-pages/man7/signal.7.html).
- [ABI System V AMD64, pila y convención de llamadas](https://gitlab.com/x86-psABIs/x86-64-ABI).
