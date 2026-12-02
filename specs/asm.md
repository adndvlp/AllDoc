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
**Ver también** `transferencia/base-indice`, `transferencia/mov`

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
    -ex 'p/d ((unsigned long long)$r12 - (unsigned long long)$rsp)' \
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
    -ex 'p/x ((unsigned long long)$rsp - (unsigned long long)$r12)' \
    -ex 'p/x ((unsigned long long)$r10 - (unsigned long long)$rip)' ./main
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
**Ver también** `pila/call`, `pila/ret`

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

## Arreglos y estructuras

**Clave** `estructuras`

### Definición

**Clave** `definicion`
**Definición** Un arreglo guarda elementos de tamaño uniforme. Una estructura agrupa campos con su propio tamaño y desplazamiento.
**Búsqueda** arreglos asm, estructuras asm, layout, campos, registros de datos, disposición de memoria
**Para recordar** Conoce la base, el tamaño de los elementos o campos y la longitud antes de formar una dirección.
**Nota** Aquí cada campo ocupa un dword de 4 bytes. El desplazamiento del segundo campo es 4 bytes desde la base del registro.

#### Leer dos campos de un registro

**Clave** `leer-dos-campos`
**Perfil** `nasm-linux-x64`
**Objetivo** Inspeccionar un identificador y una cantidad desde la misma dirección base.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    registro dd 7, 42

section .text
_start:
    lea rsi, [rel registro]
    mov eax, [rsi]
    mov edx, [rsi + 4]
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
    -ex 'p/d $edx' \
    -ex 'x/8bx $rsi' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Identificador `7`, cantidad `42`. Bytes `07 00 00 00 2a 00 00 00`.

### Punteros

**Clave** `punteros`
**Definición** Un puntero guarda la dirección de un dato. La instrucción que lo usa determina cuántos bytes se leen o escriben.
**Búsqueda** puntero asm, punteros asm, desreferenciar, dirección base, memoria indirecta
**Para recordar** Usa `LEA` para obtener una dirección y los corchetes de `MOV` para leer en ella.
**Nota** El registro `RSI` conserva la dirección del dword. Leerlo hacia `EAX` carga 4 bytes.

#### Calcular una dirección y leer el dato

**Clave** `pasar-direccion`
**Perfil** `nasm-linux-x64`
**Objetivo** Medir la distancia entre dos dwords y leer el segundo por su dirección.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    datos dd 7, 42

section .text
_start:
    lea rsi, [rel datos]
    lea rdi, [rsi + 4]
    mov eax, [rdi]
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d ($rdi - $rsi)' \
    -ex 'p/d $eax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El puntero avanza `4 bytes` y `EAX = 42`.

### Arreglos

**Clave** `arreglos`
**Definición** En un arreglo contiguo de elementos de tamaño fijo, el elemento i comienza en base + i × tamaño.
**Búsqueda** arreglo asm, vector asm, array nasm, índice, dd, tamaño de elemento
**Para recordar** Un índice de elementos y un desplazamiento en bytes tienen unidades distintas.
**Nota** Cada `dd` reserva 4 bytes. El contador `cantidad` se calcula al ensamblar. Con seis elementos, los índices válidos van de 0 a 5.

#### Leer el elemento de índice dos

**Clave** `indice-escalado`
**Perfil** `nasm-linux-x64`
**Objetivo** Consultar un dword mediante índice escalado y verificar la cantidad de elementos.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    valores dd -7, 0, 12, -3, 12, 5
    cantidad equ ($ - valores) / 4

section .text
_start:
    lea rsi, [rel valores]
    mov ecx, 2
    mov eax, [rsi + rcx*4]
    mov edx, cantidad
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
**Resultado esperado** `valores[2] = 12` y hay `6` elementos.

### Recorrido y reducción

**Clave** `recorrido`
**Definición** Una reducción recorre un vector y acumula resultados como suma, mínimo y máximo.
**Búsqueda** reducción asm, recorrido de vector, suma de arreglo, mínimo máximo, vector vacío, movsxd
**Para recordar** Comprueba si hay elementos antes de leer el primero. Extiende cada dword con signo antes de sumarlo en 64 bits.
**Nota** La suma del vacío es 0. `EBX` indica si existen extremos. Con `EBX = 0`, los registros de mínimo y máximo quedan fuera del resultado.

#### Reducir un vector de seis enteros

**Clave** `vector-base`
**Perfil** `nasm-linux-x64`
**Objetivo** Acumular con signo y obtener extremos aunque haya valores repetidos.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    valores dd -7, 0, 12, -3, 12, 5
    cantidad equ ($ - valores) / 4

section .text
_start:
    lea rsi, [rel valores]
    mov ecx, cantidad
    xor eax, eax
    xor ebx, ebx
    test ecx, ecx
    jz observar
    mov ebx, 1
    mov r8d, [rsi]
    mov r9d, r8d
.siguiente:
    movsxd rdx, dword [rsi]
    add rax, rdx
    cmp edx, r8d
    cmovl r8d, edx
    cmp edx, r9d
    cmovg r9d, edx
    add rsi, 4
    dec ecx
    jnz .siguiente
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
    -ex 'p/d $r8d' \
    -ex 'p/d $r9d' \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Con `EBX = 1` el vector tiene suma 19, mínimo -7 y máximo 12.

#### Reducir un vector vacío

**Clave** `vector-vacio`
**Perfil** `nasm-linux-x64`
**Objetivo** Pasar longitud cero y verificar que la rama vacía evita la lectura del puntero.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    xor esi, esi
    xor ecx, ecx
    xor eax, eax
    xor ebx, ebx
    test ecx, ecx
    jz observar
    mov ebx, 1
    mov r8d, [rsi]
    mov r9d, r8d
.siguiente:
    movsxd rdx, dword [rsi]
    add rax, rdx
    cmp edx, r8d
    cmovl r8d, edx
    cmp edx, r9d
    cmovg r9d, edx
    add rsi, 4
    dec ecx
    jnz .siguiente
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
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Con `EBX = 0` hay suma 0 y mínimo y máximo ausentes.

#### Reducir los extremos de un dword

**Clave** `vector-extremos`
**Perfil** `nasm-linux-x64`
**Objetivo** Verificar la suma y las comparaciones con los límites del entero de 32 bits.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    valores dd -2147483648, 2147483647, 2147483647
    cantidad equ ($ - valores) / 4

section .text
_start:
    lea rsi, [rel valores]
    mov ecx, cantidad
    xor eax, eax
    xor ebx, ebx
    test ecx, ecx
    jz observar
    mov ebx, 1
    mov r8d, [rsi]
    mov r9d, r8d
.siguiente:
    movsxd rdx, dword [rsi]
    add rax, rdx
    cmp edx, r8d
    cmovl r8d, edx
    cmp edx, r9d
    cmovg r9d, edx
    add rsi, 4
    dec ecx
    jnz .siguiente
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
    -ex 'p/d $r8d' \
    -ex 'p/d $r9d' \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Con `EBX = 1` hay suma 2147483646, mínimo -2147483648 y máximo 2147483647.

#### Sumar por encima del máximo de 32 bits

**Clave** `suma-de-64-bits`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar una suma positiva que excede un entero con signo de 32 bits.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    valores dd 2147483647, 1
    cantidad equ ($ - valores) / 4

section .text
_start:
    lea rsi, [rel valores]
    mov ecx, cantidad
    xor eax, eax
    xor ebx, ebx
    test ecx, ecx
    jz observar
    mov ebx, 1
    mov r8d, [rsi]
    mov r9d, r8d
.siguiente:
    movsxd rdx, dword [rsi]
    add rax, rdx
    cmp edx, r8d
    cmovl r8d, edx
    cmp edx, r9d
    cmovg r9d, edx
    add rsi, 4
    dec ecx
    jnz .siguiente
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
    -ex 'p/d $r8d' \
    -ex 'p/d $r9d' \
    -ex 'p/d $ebx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Con `EBX = 1` hay suma 2147483648, mínimo 1 y máximo 2147483647.

### Matrices

**Clave** `matrices`
**Definición** Una matriz contigua en orden por filas guarda todos los elementos de una fila antes de los de la siguiente.
**Búsqueda** matriz asm, matrices asm, fila columna, row major, arreglo bidimensional
**Para recordar** En orden por filas, el desplazamiento es `(fila × columnas + columna) × tamaño`.
**Nota** La matriz tiene 2 filas y 3 columnas de dwords. El ejemplo fija ambos índices dentro de rango. Si son variables, valida cada uno antes de calcular el desplazamiento.

#### Leer fila uno, columna dos

**Clave** `fila-uno-columna-dos`
**Perfil** `nasm-linux-x64`
**Objetivo** Calcular el desplazamiento desde el inicio y leer el último elemento de la matriz.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    matriz dd 1, 2, 3, 4, 5, 6

section .text
_start:
    lea rsi, [rel matriz]
    mov eax, 1
    imul eax, 3
    add eax, 2
    shl eax, 2
    mov edx, [rsi + rax]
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
    -ex 'p/d $edx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El desplazamiento es `20 bytes` y `matriz[1][2] = 6`.

### STRUC y ENDSTRUC

**Clave** `struc`
**Definición** `STRUC` y `ENDSTRUC` definen los desplazamientos y el tamaño de un tipo en NASM. `ISTRUC`, `AT` e `IEND` permiten inicializar una instancia.
**Búsqueda** struc asm, endstruc, istruc, estructura nasm, campo, tamaño de estructura
**Para recordar** Define el tipo una vez y referencia sus campos por símbolo. Reserva o inicializa memoria para cada instancia.
**Nota** En este diseño la cantidad ocupa 4 bytes y el código ocupa 1. El bloque `STRUC` genera constantes. La instancia se materializa en `.rodata`.

#### Definir e inicializar un registro

**Clave** `instanciar-registro`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer los offsets simbólicos y los valores materializados por ISTRUC.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

struc registro
    .cantidad: resd 1
    .codigo: resb 1
endstruc

section .rodata
    pieza:
        istruc registro
            at registro.cantidad, dd 42
            at registro.codigo, db 7
        iend

section .text
_start:
    lea rsi, [rel pieza]
    mov eax, [rsi + registro.cantidad]
    movzx edx, byte [rsi + registro.codigo]
    mov r8d, registro.cantidad
    mov r9d, registro.codigo
    mov r10d, registro_size
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $r8d' \
    -ex 'p/d $r9d' \
    -ex 'p/d $r10d' \
    -ex 'p/d $eax' \
    -ex 'p/d $edx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Offsets `0 y 4`, tamaño `5 bytes`, cantidad `42` y código `7`.

### Padding y offsets

**Clave** `padding`
**Definición** El padding es el espacio reservado entre campos o al final de una estructura para satisfacer el diseño de memoria.
**Búsqueda** padding asm, relleno, offsets, alineación de campos, stride, tamaño de registro
**Para recordar** El paso entre registros incluye los bytes de relleno, aunque ningún campo los use.
**Nota** El ejemplo alinea la base a 4 bytes y reserva 3 bytes tras cada etiqueta. Para compartir una estructura con C, comprueba sus offsets, alineación y tamaño con el ABI y las herramientas del compilador.

#### Leer el segundo registro con relleno

**Clave** `dos-registros-con-relleno`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar offsets y paso de un registro con una etiqueta de un byte y una cantidad de cuatro.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

struc registro
    .etiqueta: resb 1
    .relleno: resb 3
    .cantidad: resd 1
endstruc

section .rodata
    align 4
    piezas:
        istruc registro
            at registro.etiqueta, db 7
            at registro.relleno, db 0, 0, 0
            at registro.cantidad, dd 42
        iend
        istruc registro
            at registro.etiqueta, db 8
            at registro.relleno, db 0, 0, 0
            at registro.cantidad, dd 99
        iend

section .text
_start:
    lea rsi, [rel piezas]
    lea rdi, [rsi + registro_size]
    movzx eax, byte [rdi + registro.etiqueta]
    mov edx, [rdi + registro.cantidad]
    mov r8d, registro.etiqueta
    mov r9d, registro.cantidad
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $r8d' \
    -ex 'p/d $r9d' \
    -ex 'p/d ($rdi - $rsi)' \
    -ex 'p/d $eax' \
    -ex 'p/d $edx' \
    -ex 'x/8bx $rdi' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El desplazamiento de la etiqueta, el de la cantidad y el paso son `0, 4 y 8` bytes. El segundo registro tiene etiqueta `8`, cantidad `99` y bytes `08 00 00 00 63 00 00 00`.

### Búsqueda y ordenación

**Clave** `busqueda-ordenacion`
**Definición** La búsqueda lineal comprueba elementos uno a uno. La ordenación por inserción coloca cada elemento en su posición dentro del prefijo ya ordenado.
**Búsqueda** búsqueda lineal asm, ordenar vector, ordenación por inserción, buscar duplicados, enteros con signo
**Para recordar** Comprueba el límite antes de leer. Para ordenar enteros con signo, usa condiciones de comparación con signo.
**Nota** La búsqueda devuelve el primer índice que coincide o `−1` si no encuentra el valor. La ordenación modifica el vector y conserva los duplicados.

#### Buscar la primera coincidencia

**Clave** `buscar-primera-coincidencia`
**Perfil** `nasm-linux-x64`
**Objetivo** Buscar el primer 12 y comprobar que 99 no aparece.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    valores dd -7, 0, 12, -3, 12, 5
    cantidad equ ($ - valores) / 4

section .text
_start:
    lea rsi, [rel valores]
    mov ecx, cantidad
    mov edx, 12
    call buscar
    mov r8d, eax
    mov edx, 99
    call buscar
observar:
    mov eax, 60
    xor edi, edi
    syscall

buscar:
    xor eax, eax
.siguiente:
    cmp eax, ecx
    jae .ausente
    cmp dword [rsi + rax*4], edx
    je .fin
    inc eax
    jmp .siguiente
.ausente:
    mov eax, -1
.fin:
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $r8d' \
    -ex 'p/d $eax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** La primera coincidencia de `12` está en el índice `2`. Para `99`, el índice es `-1`.

#### Ordenar los enteros por inserción

**Clave** `ordenar-vector`
**Perfil** `nasm-linux-x64`
**Objetivo** Ordenar el vector base, manteniendo los dos valores 12.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .data
    valores dd -7, 0, 12, -3, 12, 5
    cantidad equ ($ - valores) / 4

section .text
_start:
    lea rsi, [rel valores]
    mov ecx, 1
.siguiente:
    cmp ecx, cantidad
    jae observar
    mov eax, [rsi + rcx*4]
    mov edx, ecx
.desplazar:
    test edx, edx
    jz .insertar
    mov r8d, [rsi + rdx*4 - 4]
    cmp r8d, eax
    jle .insertar
    mov [rsi + rdx*4], r8d
    dec edx
    jmp .desplazar
.insertar:
    mov [rsi + rdx*4], eax
    inc ecx
    jmp .siguiente
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/6dw $rsi' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** En memoria quedan `-7, -3, 0, 5, 12, 12`.

### Límites y acceso inválido

**Clave** `limites`
**Definición** Una dirección calculada puede caer fuera del arreglo aunque esté en una página accesible. El programa debe validar los índices.
**Búsqueda** límites de arreglo asm, acceso inválido, bounds check, índice negativo, fuera de rango
**Para recordar** Compara el índice con la cantidad antes de leer. Un índice negativo de 32 bits queda fuera de rango al compararlo sin signo.
**Nota** El índice llega en `EDI`. `JAE` rechaza tanto el índice 6 como el patrón de bits de −1. En la rama de error, `EDX = 0` marca la lectura rechazada y `EAX` se pone a cero.

#### Aceptar el último índice y rechazar dos índices inválidos

**Clave** `validar-antes-de-leer`
**Perfil** `nasm-linux-x64`
**Objetivo** Probar los índices 5, 6 y −1 y medir qué lecturas fueron válidas.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    valores dd -7, 0, 12, -3, 12, 5

section .text
_start:
    lea rsi, [rel valores]
    mov edi, 5
    call leer
    mov r8d, eax
    mov r9d, edx
    mov edi, 6
    call leer
    mov r10d, edx
    mov edi, -1
    call leer
observar:
    mov eax, 60
    xor edi, edi
    syscall

leer:
    cmp edi, 6
    jae .fuera
    mov eax, [rsi + rdi*4]
    mov edx, 1
    ret
.fuera:
    xor eax, eax
    xor edx, edx
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $r8d' \
    -ex 'p/d $r9d' \
    -ex 'p/d $r10d' \
    -ex 'p/d $edx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El índice `5` devuelve el valor `5` y el indicador `1`. Los índices `6` y `-1` devuelven el indicador `0`.

## Cadenas y bloques de memoria

**Clave** `cadenas`

### Definición

**Clave** `definicion`
**Definición** Un bloque de memoria tiene una dirección inicial y un tamaño. Una cadena puede añadir una convención de codificación o de terminación.
**Búsqueda** cadena asm, string asm, bloque de bytes, byte nulo, terminador, db
**Para recordar** El procesador mueve y compara elementos de ancho fijo. El programa decide cómo interpretar los bytes.
**Nota** Esta cadena usa ASCII y termina en cero. Un bloque binario de longitud conocida puede contener bytes cero en cualquier posición.

#### Inspeccionar texto y terminador

**Clave** `inspeccionar-cadena`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer en memoria los seis bytes de AllDoc y el cero final.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    texto db 'AllDoc', 0
    tamanio equ $ - texto

section .text
_start:
    lea rsi, [rel texto]
    mov edx, tamanio
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $edx' \
    -ex 'x/7bx $rsi' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Los `7` bytes en memoria son `41 6c 6c 44 6f 63 00`.

### Longitud y terminación

**Clave** `longitud`
**Definición** La longitud de una cadena terminada en cero cuenta los bytes anteriores al primer cero. El tamaño del bloque permite limitar la lectura.
**Búsqueda** longitud de cadena asm, strlen, byte nulo, terminación, UTF-8, código Unicode
**Para recordar** Fija un límite antes de buscar el terminador. En UTF-8, el número de bytes y el de puntos de código pueden diferir.
**Nota** Cuando `EAX` llega a la capacidad, el bucle se detiene sin leer otro byte. Ese caso indica que el bloque no contenía el terminador esperado.

#### Contar los bytes de AllDoc

**Clave** `contar-bytes-ascii`
**Perfil** `nasm-linux-x64`
**Objetivo** Contar bytes hasta el cero, dentro del tamaño declarado.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    texto db 'AllDoc', 0
    capacidad equ $ - texto

section .text
_start:
    lea rsi, [rel texto]
    xor eax, eax
.siguiente:
    cmp eax, capacidad
    jae observar
    cmp byte [rsi + rax], 0
    je observar
    inc eax
    jmp .siguiente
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
    -ex 'x/7bx $rsi' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `6 bytes` útiles y un byte cero adicional.

#### Contar los bytes de é en UTF-8

**Clave** `contar-bytes-utf8`
**Perfil** `nasm-linux-x64`
**Objetivo** Contar bytes hasta el cero, dentro del tamaño declarado.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    texto db 0xc3, 0xa9, 0
    capacidad equ $ - texto

section .text
_start:
    lea rsi, [rel texto]
    xor eax, eax
.siguiente:
    cmp eax, capacidad
    jae observar
    cmp byte [rsi + rax], 0
    je observar
    inc eax
    jmp .siguiente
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
    -ex 'x/3bx $rsi' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `2 bytes` útiles para `1 punto de código` (`é`). El tercer byte es cero.

### DF, CLD y STD

**Clave** `df`
**Definición** El bit `DF` de `RFLAGS` gobierna la dirección de las instrucciones de cadena. `CLD` lo limpia y `STD` lo activa.
**Búsqueda** direction flag, df asm, cld, std, rflags, dirección ascendente, dirección descendente
**Para recordar** Con `DF = 0` los punteros avanzan. Con `DF = 1` retroceden, en ambos casos por el ancho del elemento.
**Nota** La convención System V AMD64 exige `DF = 0` al entrar y salir de una función. Guarda los flags de interés antes de restaurar la dirección ascendente.

#### Leer hacia atrás y restaurar DF

**Clave** `retroceder-y-restaurar`
**Perfil** `nasm-linux-x64`
**Objetivo** Cargar el último byte y comprobar el puntero y el bit de dirección antes y después de CLD.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    bytes db 'AB'

section .text
_start:
    lea r9, [rel bytes]
    lea rsi, [r9 + 1]
    std
    lodsb
    pushfq
    pop r8
    cld
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $al' \
    -ex 'p/d ($rsi - $r9)' \
    -ex 'p/x ($r8 & 0x400)' \
    -ex 'p/x ($eflags & 0x400)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AL = 0x42`, el puntero vuelve a la base y `DF` pasa de `1` a `0`.

### MOVS

**Clave** `movs`
**Definición** `MOVS` copia un elemento de `[RSI]` a `[RDI]` en los ejemplos x86-64 y ajusta ambos punteros según `DF`.
**Búsqueda** movs, movsb, movsw, movsd, movsq, copiar memoria, rsi rdi
**Para recordar** Selecciona el ancho con el sufijo. `MOVSB` mueve un byte y `MOVSQ` mueve ocho.
**Nota** `REP MOVSB` mueve `RCX` bytes. Prepara el origen, el destino y la cuenta antes de la instrucción.

#### Copiar tres bytes a un bloque aparte

**Clave** `copiar-tres-bytes`
**Perfil** `nasm-linux-x64`
**Objetivo** Inspeccionar el destino y el desplazamiento de los dos punteros.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    origen db 'ASM'

section .bss
    destino resb 3

section .text
_start:
    lea r8, [rel origen]
    lea r9, [rel destino]
    mov rsi, r8
    mov rdi, r9
    mov ecx, 3
    cld
    rep movsb
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/3bx $r9' \
    -ex 'p/d ($rsi - $r8)' \
    -ex 'p/d ($rdi - $r9)' \
    -ex 'p/d $rcx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Bytes en destino `41 53 4d`. Ambos punteros avanzan `3` bytes y `RCX = 0`.

### LODS

**Clave** `lods`
**Definición** `LODS` carga el elemento de `[RSI]` en el acumulador del ancho indicado y ajusta `RSI` según `DF`.
**Búsqueda** lods, lodsb, lodsw, lodsd, lodsq, cargar byte, acumulador al, rsi
**Para recordar** Con `LODSB`, el byte llega a `AL` y `RSI` cambia una posición.
**Nota** Si necesitas procesar cada elemento, coloca `LODS` en un bucle. Con `REP LODS`, cada carga reemplaza el valor anterior del acumulador.

#### Leer dos bytes sucesivos

**Clave** `cargar-dos-bytes`
**Perfil** `nasm-linux-x64`
**Objetivo** Conservar el primer byte antes de que la segunda carga reemplace AL.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    texto db 'AB'

section .text
_start:
    lea r8, [rel texto]
    mov rsi, r8
    cld
    lodsb
    mov bl, al
    lodsb
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/x $bl' \
    -ex 'p/x $al' \
    -ex 'p/d ($rsi - $r8)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `BL = 0x41`, `AL = 0x42` y `RSI` queda `2` bytes después de la base.

### STOS

**Clave** `stos`
**Definición** `STOS` escribe el acumulador del ancho indicado en `[RDI]` y ajusta `RDI` según `DF`.
**Búsqueda** stos, stosb, stosw, stosd, stosq, rellenar memoria, al, rdi
**Para recordar** Con `REP STOSB`, `AL` se escribe una vez por cada byte de la cuenta.
**Nota** El espacio reservado en el destino debe cubrir todas las escrituras. Con `DF = 0`, `RDI` acaba justo después del bloque.

#### Rellenar tres bytes con Z

**Clave** `rellenar-tres-bytes`
**Perfil** `nasm-linux-x64`
**Objetivo** Verificar el relleno y la posición final del puntero.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .bss
    destino resb 3

section .text
_start:
    lea r8, [rel destino]
    mov rdi, r8
    mov al, 'Z'
    mov ecx, 3
    cld
    rep stosb
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/3bx $r8' \
    -ex 'p/d ($rdi - $r8)' \
    -ex 'p/d $rcx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Bytes `5a 5a 5a`, puntero a `3` bytes de la base y `RCX = 0`.

### CMPS

**Clave** `cmps`
**Definición** `CMPS` compara los elementos de `[RSI]` y `[RDI]`, actualiza los flags y ajusta ambos punteros.
**Búsqueda** cmps, cmpsb, comparar bloques, repe cmpsb, zf, primera diferencia
**Para recordar** `REPE CMPSB` termina al encontrar una diferencia o agotar la cuenta.
**Nota** Los punteros ya avanzaron después de comparar el par que difiere. Cuando la cuenta inicial es cero no hay comparación y los flags se conservan.

#### Detectar el primer byte distinto

**Clave** `diferencia-en-segundo-byte`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar tres bytes y medir la posición de la diferencia y la cuenta restante.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    izquierda db 'ABC'
    derecha db 'AXC'

section .text
_start:
    lea r8, [rel izquierda]
    lea r9, [rel derecha]
    mov rsi, r8
    mov rdi, r9
    mov ecx, 3
    cld
    repe cmpsb
    setz al
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $al' \
    -ex 'p/d $rcx' \
    -ex 'p/d ($rsi - $r8 - 1)' \
    -ex 'p/d ($rdi - $r9 - 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Diferencia en el índice `1`, `ZF = 0` y queda `1` byte sin comparar.

### SCAS

**Clave** `scas`
**Definición** `SCAS` compara el acumulador con el elemento de `[RDI]`, actualiza los flags y ajusta `RDI`.
**Búsqueda** scas, scasb, repne scasb, buscar byte, zf, al rdi
**Para recordar** `REPNE SCASB` avanza hasta una coincidencia o hasta agotar la cuenta.
**Nota** Con `DF = 0` y una cuenta inicial mayor que cero, `ZF = 1` indica coincidencia. Su dirección es `RDI - 1` al buscar bytes. Puede haber coincidencia en el último byte aunque `RCX` quede en cero.

#### Encontrar B en cuatro bytes

**Clave** `buscar-un-byte`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer la marca de igualdad, la cuenta restante y el índice donde se encontró B.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    texto db 'ABCD'

section .text
_start:
    lea r8, [rel texto]
    mov rdi, r8
    mov al, 'B'
    mov ecx, 4
    cld
    repne scasb
    setz dl
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $dl' \
    -ex 'p/d $rcx' \
    -ex 'p/d ($rdi - $r8 - 1)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `ZF = 1`, quedan `2` bytes sin buscar y `B` está en el índice `1`.

### REP, REPE y REPNE

**Clave** `rep`
**Definición** `REP` repite según la cuenta. En `CMPS` y `SCAS`, `REPE` continúa mientras hay igualdad y `REPNE` mientras hay diferencia.
**Búsqueda** rep, repe, repne, repz, repnz, prefijo de repetición, rcx, contador cero
**Para recordar** En estos ejemplos x86-64 la cuenta es `RCX`. Con cero iteraciones se conservan los punteros y los flags.
**Nota** `REP` acompaña a instrucciones como `MOVS` y `STOS`. `REPE` y `REPNE`, también llamadas `REPZ` y `REPNZ`, consultan `ZF` después de cada comparación. Comprueba la cuenta inicial antes de usar `ZF` como resultado de una búsqueda.

#### Rellenar con una cuenta de cero

**Clave** `conservar-bloque-con-cuenta-cero`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar que REP STOSB con RCX en cero deja el byte y el puntero en su estado inicial.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .data
    destino db 'A'

section .text
_start:
    lea r8, [rel destino]
    mov rdi, r8
    mov al, 'Z'
    xor ecx, ecx
    cld
    rep stosb
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/1bx $r8' \
    -ex 'p/d ($rdi - $r8)' \
    -ex 'p/d $rcx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El destino conserva `0x41`, `RDI` sigue en la base y `RCX = 0`.

### Copia y solapamiento

**Clave** `solapamiento`
**Definición** Dos rangos se solapan cuando comparten posiciones de memoria. Una copia correcta conserva los bytes originales del origen para todos los elementos.
**Búsqueda** copia con solapamiento, memmove, solapamiento asm, copia hacia atrás, rep movsb, copiar bloque
**Para recordar** Copia hacia atrás cuando el destino empieza dentro del origen y en una dirección mayor. Restaura `DF = 0` al salir.
**Nota** La receta usa rangos conocidos dentro del mismo arreglo. Con longitud cero termina antes de formar el puntero al último byte. Los tres casos se pueden editar manteniendo origen y destino dentro de los cinco bytes reservados.

#### Copiar hacia un destino posterior

**Clave** `destino-posterior`
**Perfil** `nasm-linux-x64`
**Objetivo** Copiar dentro de un arreglo de cinco bytes y observar el destino sin perder la dirección ascendente al terminar.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .data
    bloque db 'ABCDE'

section .text
_start:
    lea r8, [rel bloque]
    lea rsi, [r8 + 0]
    lea rdi, [r8 + 1]
    mov ecx, 4
    cld
    test rcx, rcx
    jz observar
    cmp rdi, rsi
    jbe .adelante
    lea rax, [rsi + rcx]
    cmp rdi, rax
    jae .adelante
    lea rsi, [rsi + rcx - 1]
    lea rdi, [rdi + rcx - 1]
    std
    rep movsb
    cld
    jmp observar
.adelante:
    rep movsb
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/5bx $r8' \
    -ex 'p/d $rcx' \
    -ex 'p/x ($eflags & 0x400)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `AABCD`, bytes `41 41 42 43 44`. `RCX = 0` y `DF = 0`.

#### Copiar hacia un destino anterior

**Clave** `destino-anterior`
**Perfil** `nasm-linux-x64`
**Objetivo** Copiar dentro de un arreglo de cinco bytes y observar el destino sin perder la dirección ascendente al terminar.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .data
    bloque db 'ABCDE'

section .text
_start:
    lea r8, [rel bloque]
    lea rsi, [r8 + 1]
    lea rdi, [r8 + 0]
    mov ecx, 4
    cld
    test rcx, rcx
    jz observar
    cmp rdi, rsi
    jbe .adelante
    lea rax, [rsi + rcx]
    cmp rdi, rax
    jae .adelante
    lea rsi, [rsi + rcx - 1]
    lea rdi, [rdi + rcx - 1]
    std
    rep movsb
    cld
    jmp observar
.adelante:
    rep movsb
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/5bx $r8' \
    -ex 'p/d $rcx' \
    -ex 'p/x ($eflags & 0x400)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `BCDEE`, bytes `42 43 44 45 45`. `RCX = 0` y `DF = 0`.

#### Conservar el bloque con longitud cero

**Clave** `copia-vacia`
**Perfil** `nasm-linux-x64`
**Objetivo** Copiar dentro de un arreglo de cinco bytes y observar el destino sin perder la dirección ascendente al terminar.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .data
    bloque db 'ABCDE'

section .text
_start:
    lea r8, [rel bloque]
    lea rsi, [r8 + 0]
    lea rdi, [r8 + 1]
    mov ecx, 0
    cld
    test rcx, rcx
    jz observar
    cmp rdi, rsi
    jbe .adelante
    lea rax, [rsi + rcx]
    cmp rdi, rax
    jae .adelante
    lea rsi, [rsi + rcx - 1]
    lea rdi, [rdi + rcx - 1]
    std
    rep movsb
    cld
    jmp observar
.adelante:
    rep movsb
observar:
    mov eax, 60
    xor edi, edi
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'x/5bx $r8' \
    -ex 'p/d $rcx' \
    -ex 'p/x ($eflags & 0x400)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `ABCDE`, bytes `41 42 43 44 45`. `RCX = 0` y `DF = 0`.

## Entrada/salida Linux

**Clave** `entrada-salida`

### Definición

**Clave** `definicion`
**Definición** La entrada y salida de Linux se hace sobre descriptores, números que identifican recursos abiertos del proceso.
**Búsqueda** entrada salida linux asm, descriptores estándar, stdin, stdout, stderr, unix
**Para recordar** Los descriptores iniciales suelen ser 0 para entrada, 1 para salida y 2 para diagnósticos. La redirección de la terminal cambia a qué recurso apunta cada uno.
**Nota** La escritura usa una dirección y una cantidad de bytes. Este programa escribe cinco letras y un salto de línea en el descriptor 2.

#### Enviar un aviso a stderr

**Clave** `escribir-en-stderr`
**Perfil** `nasm-linux-x64`
**Objetivo** Separar un diagnóstico de la salida normal.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
    aviso db 'Aviso', 10
    longitud equ $ - aviso

section .text
_start:
    mov eax, 1
    mov edi, 2
    lea rsi, [rel aviso]
    mov edx, longitud
    syscall
    cmp rax, longitud
    jne .error
    xor edi, edi
    jmp .salir
.error:
    mov edi, 1
.salir:
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `stderr` contiene `Aviso\n`. `stdout` queda vacío y el estado de salida es `0`.

### SYSCALL y ABI Linux

**Clave** `syscall`
**Definición** En Linux x86-64, `SYSCALL` entra al kernel con el número de servicio en `EAX` y los argumentos en registros fijos.
**Búsqueda** syscall linux x64, llamada al sistema asm, abi de syscalls, linux amd64, r10, hola elf64
**Para recordar** Los seis argumentos usan `RDI`, `RSI`, `RDX`, `R10`, `R8` y `R9`. El retorno va en `RAX`. Reserva `RCX` y `R11` como registros que la instrucción sobrescribe.
**Nota** Esta ABI es la de las peticiones al kernel en ELF64. La llamada `write` usa el número 1 y la llamada `exit` usa el 60. Pasa cada dirección completa de 64 bits en su registro.

#### Imprimir Hola, ASM con SYSCALL en ELF64

**Clave** `hola-elf64`
**Perfil** `nasm-linux-x64`
**Objetivo** Escribir el saludo y observar el resultado de la convención x86-64.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
    mensaje db 'Hola, ASM', 10
    longitud equ $ - mensaje

section .text
_start:
    mov eax, 1
    mov edi, 1
    lea rsi, [rel mensaje]
    mov edx, longitud
    syscall
    cmp rax, longitud
    jne .error
    xor edi, edi
    jmp .salir
.error:
    mov edi, 1
.salir:
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** La salida estándar contiene `Hola, ASM\n` y el estado de salida es `0`.

### write

**Clave** `write`
**Definición** `write` solicita transferir una cantidad de bytes desde un búfer hacia un descriptor abierto.
**Búsqueda** write syscall asm, longitud write, escribir stdout, bytes escritos, escritura parcial
**Para recordar** La longitud está en `RDX`. `write` lee esa cantidad desde `RSI` y `RAX` indica cuántos bytes transfirió.
**Nota** Este programa pide cuatro bytes de un bloque de siete. Si la llamada completa menos de cuatro, el programa sale con estado 1. La ficha «Retornos y errores» muestra cómo terminar una escritura parcial.
**Ver también** `entrada-salida/errores`

#### Escribir cuatro bytes de un bloque

**Clave** `limitar-longitud`
**Perfil** `nasm-linux-x64`
**Objetivo** Ver que la longitud de la petición decide cuántos bytes salen.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
    datos db 'ABCDxyz'

section .text
_start:
    mov eax, 1
    mov edi, 1
    lea rsi, [rel datos]
    mov edx, 4
    syscall
    cmp rax, 4
    jne .error
    xor edi, edi
    jmp .salir
.error:
    mov edi, 1
.salir:
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Se escribe `ABCD`, exactamente `4 bytes`, con estado de salida `0`.

### read

**Clave** `read`
**Definición** `read` intenta llenar un búfer con hasta la cantidad pedida. Devuelve los bytes que leyó, cero al llegar al final en los casos de este ejemplo o un error negativo en la ABI cruda.
**Búsqueda** read eof asm, syscall leer, entrada estándar, stdin, fin de archivo, lectura parcial
**Para recordar** Usa la cantidad devuelta para procesar el búfer. Con un pedido positivo sobre este archivo o pipe, cero indica EOF. Una lectura con longitud cero no sirve para detectar EOF.
**Nota** El programa pide ocho bytes. Con `ABC` procesa solo los tres bytes que llegaron. Una lectura cruda no añade un terminador nulo ni quita el salto de línea.

#### Leer datos y detectar EOF

**Clave** `leer-datos-y-eof`
**Perfil** `nasm-linux-x64`
**Objetivo** Distinguir una lectura de tres bytes, el fin de archivo y un retorno negativo.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
    mensaje_eof db 'EOF', 10
    longitud_eof equ $ - mensaje_eof

section .bss
    buffer resb 8

section .text
_start:
    xor eax, eax
    xor edi, edi
    lea rsi, [rel buffer]
    mov edx, 8
    syscall
    test rax, rax
    js .error
    jz .eof
    mov edx, eax
    jmp .mostrar
.eof:
    lea rsi, [rel mensaje_eof]
    mov edx, longitud_eof
.mostrar:
    mov eax, 1
    mov edi, 1
    syscall
    cmp rax, rdx
    jne .error
    xor edi, edi
    jmp .salir
.error:
    mov edi, 1
.salir:
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  (
    printf 'ABC' | ./main &&
    printf '\n' &&
    ./main < /dev/null
  )
```

**Tipo de resultado** `salida`
**Resultado esperado** Con `ABC` como entrada, la salida del programa es `ABC` y se escriben `3` bytes. Con `/dev/null` imprime `EOF\n`. Ambos casos terminan con estado `0`.

### exit

**Clave** `exit`
**Definición** La llamada cruda `exit` termina el hilo que la invoca. En este ejecutable de un solo hilo eso termina el proceso.
**Búsqueda** exit syscall asm, código de salida, estado de proceso, status shell, syscall 60, exit_group
**Para recordar** Pon el número 60 en `EAX` y el estado en `EDI`. El proceso padre recibe los ocho bits bajos del estado de una terminación normal.
**Nota** Con varios hilos, `exit_group` es la llamada de Linux que termina todo el proceso. Aquí la terminal puede leer el estado inmediatamente con `$?`.

#### Devolver el estado 42 a la terminal

**Clave** `estado-de-42`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer el estado de salida tras una llamada que termina el proceso.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov eax, 60
    mov edi, 42
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  (./main; printf '%s\n' "$?")
```

**Tipo de resultado** `estado`
**Resultado esperado** El programa no imprime texto. La terminal muestra el estado de salida 42.

### int 0x80 en IA-32

**Clave** `int-80`
**Definición** El perfil Linux i386 usa `INT 0x80` para estas llamadas con sus números y registros de 32 bits propios de ELF32.
**Búsqueda** int 0x80 elf32, ia-32 linux asm, syscall i386, hola elf32, ld elf_i386, nasm 32 bits
**Para recordar** El número va en `EAX` y los seis argumentos usan `EBX`, `ECX`, `EDX`, `ESI`, `EDI` y `EBP`. El retorno va en `EAX`.
**Nota** Usa un Linux i386 o un kernel Linux x86-64 con ejecución IA-32 habilitada. Comprueba `ELF32` e `Intel 80386` con `readelf`. Un fallo de formato al iniciar impide probar el programa en ese entorno.

#### Imprimir Hola, ASM con INT 0x80 en ELF32

**Clave** `hola-elf32`
**Perfil** `nasm-linux-i386`
**Objetivo** Repetir el saludo con las llamadas i386 y verificar la clase del ejecutable.
**Archivo** `main.asm`

```nasm
bits 32
global _start

section .rodata
    mensaje db 'Hola, ASM', 10
    longitud equ $ - mensaje

section .text
_start:
    mov eax, 4
    mov ebx, 1
    mov ecx, mensaje
    mov edx, longitud
    int 0x80
    cmp eax, longitud
    jne .error
    xor ebx, ebx
    jmp .salir
.error:
    mov ebx, 1
.salir:
    mov eax, 1
    int 0x80
```

```bash
nasm -f elf32 main.asm -o main.o &&
  ld -m elf_i386 -o main main.o &&
  readelf -h ./main && ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** La salida estándar contiene `Hola, ASM\n` y el estado de salida es `0`.

### Retornos y errores

**Clave** `errores`
**Definición** Las llamadas crudas de este perfil devuelven los errores de Linux como `-errno` en `RAX`. El significado de un retorno válido depende de la llamada.
**Búsqueda** retorno syscall negativo, errores asm linux, errno crudo, EBADF, EINTR, write all, escritura parcial
**Para recordar** Comprueba el retorno antes de usarlo como longitud o descriptor. Tras una escritura parcial, avanza por los bytes escritos y pide solo los que faltan.
**Nota** En `write`, `-EINTR` permite repetir la petición porque se interrumpió sin transferir datos. Si la llamada entrega un número positivo, ese avance ya cuenta. El ejemplo considera fallo una escritura sin progreso con bytes pendientes y devuelve otros errores al llamador como estado 1.

#### Observar EBADF con un descriptor inválido

**Clave** `descriptor-invalido`
**Perfil** `nasm-linux-x64`
**Objetivo** Llamar a write con el descriptor −1 e inspeccionar el retorno antes de terminar.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    dato db 'A'

section .text
_start:
    mov eax, 1
    mov edi, -1
    lea rsi, [rel dato]
    mov edx, 1
    syscall
observar:
    test rax, rax
    sets dil
    movzx edi, dil
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $rax' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RAX = -9` representa `EBADF`. El programa sale con estado `1` sin escribir el byte.

#### Completar una escritura parcial

**Clave** `escribir-todo`
**Perfil** `nasm-linux-x64`
**Objetivo** Mantener el cursor y la cuenta pendientes y reintentar EINTR sin perder avance.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
    datos db 'AllDoc', 10
    longitud equ $ - datos

section .text
_start:
    lea rsi, [rel datos]
    mov edx, longitud
    mov edi, 1
    test rdx, rdx
    jz .completo
.escribir:
    mov eax, 1
    syscall
    cmp rax, -4
    je .escribir
    test rax, rax
    jle .error
    add rsi, rax
    sub rdx, rax
    jnz .escribir
.completo:
    xor edi, edi
    jmp .salir
.error:
    mov edi, 1
.salir:
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Al completar la transferencia se escribe `AllDoc\n` una sola vez y el estado de salida es `0`.

### Conversión decimal a texto

**Clave** `entero-texto`
**Definición** Para representar un entero en base diez, se obtiene cada cifra del resto de dividir su magnitud por diez.
**Búsqueda** itoa asm, entero a texto, formato decimal asm, imprimir número, división por diez, int64 min
**Para recordar** Forma el texto desde el final del búfer. Convierte el resto a su byte ASCII sumando el código de `0`.
**Nota** El búfer admite el signo, 19 cifras y el salto de línea. El mínimo con signo tiene magnitud 2⁶³. Tras `NEG`, sus bits se pueden dividir sin signo con `DIV`. El bucle procesa también el cero.

#### Imprimir el mínimo de 64 bits, cero y 42

**Clave** `formatear-entero-con-signo`
**Perfil** `nasm-linux-x64`
**Objetivo** Construir tres líneas decimales con los bytes que consume write.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .bss
    buffer resb 21
    fin_buffer:

section .text
_start:
    mov rax, 0x8000000000000000
    call imprimir_entero
    xor eax, eax
    call imprimir_entero
    mov eax, 42
    call imprimir_entero
    mov eax, 60
    xor edi, edi
    syscall

imprimir_entero:
    lea rsi, [rel fin_buffer]
    dec rsi
    mov byte [rsi], 10
    mov r9d, 10
    test rax, rax
    sets r8b
    jns .digito
    neg rax
.digito:
    xor edx, edx
    div r9
    add dl, '0'
    dec rsi
    mov [rsi], dl
    test rax, rax
    jnz .digito
    test r8b, r8b
    jz .mostrar
    dec rsi
    mov byte [rsi], '-'
.mostrar:
    lea rdx, [rel fin_buffer]
    sub rdx, rsi
    mov eax, 1
    mov edi, 1
    syscall
    cmp rax, rdx
    jne .error
    ret
.error:
    mov eax, 60
    mov edi, 1
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Se imprimen tres líneas con `-9223372036854775808`, `0` y `42`, con estado de salida `0`.

### Texto a entero

**Clave** `texto-entero`
**Definición** Para convertir texto decimal, se valida cada byte y se acumula `magnitud × 10 + cifra` dentro del rango del entero.
**Búsqueda** atoi asm, texto a entero asm, parsear decimal, conversión ASCII, signo decimal, overflow int64
**Para recordar** Antes de multiplicar, compara la magnitud con el cociente límite entre diez. Si coinciden, comprueba también la cifra final.
**Nota** La entrada consta de bytes ASCII y una longitud explícita. Acepta un signo inicial opcional y exige al menos una cifra. Devuelve `EDX = 0` en éxito, `1` para formato inválido y `2` para desbordamiento. Solo usa `RAX` como valor cuando `EDX = 0`.

#### Convertir decimales y distinguir errores

**Clave** `parsear-con-limites`
**Perfil** `nasm-linux-x64`
**Objetivo** Verificar los dos extremos de 64 bits, un desbordamiento, una letra y un signo sin cifras.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .rodata
    minimo db '-9223372036854775808'
    longitud_minimo equ $ - minimo
    maximo db '+9223372036854775807'
    longitud_maximo equ $ - maximo
    grande db '9223372036854775808'
    longitud_grande equ $ - grande
    invalido db '12x'
    longitud_invalido equ $ - invalido
    signo db '-'

section .text
_start:
    lea rsi, [rel minimo]
    mov ecx, longitud_minimo
    call parsear
    mov r12, rax
    mov ebx, edx

    lea rsi, [rel maximo]
    mov ecx, longitud_maximo
    call parsear
    mov r13, rax
    or ebx, edx

    lea rsi, [rel grande]
    mov ecx, longitud_grande
    call parsear
    mov r14d, edx

    lea rsi, [rel invalido]
    mov ecx, longitud_invalido
    call parsear
    mov r15d, edx

    lea rsi, [rel signo]
    mov ecx, 1
    call parsear
observar:
    mov eax, 60
    xor edi, edi
    syscall

parsear:
    xor eax, eax
    xor edx, edx
    xor r8d, r8d
    test rcx, rcx
    jz .invalido
    cmp byte [rsi], '+'
    je .saltar_signo
    cmp byte [rsi], '-'
    jne .preparar
    mov r8d, 1
.saltar_signo:
    inc rsi
    dec rcx
    jz .invalido
.preparar:
    mov r9, 922337203685477580
    lea r10d, [r8 + 7]
.siguiente:
    movzx r11d, byte [rsi]
    sub r11d, '0'
    cmp r11d, 9
    ja .invalido
    cmp rax, r9
    ja .desborde
    jb .acumular
    cmp r11d, r10d
    ja .desborde
.acumular:
    imul rax, rax, 10
    add rax, r11
    inc rsi
    dec rcx
    jnz .siguiente
    test r8d, r8d
    jz .fin
    neg rax
.fin:
    ret
.invalido:
    mov edx, 1
    ret
.desborde:
    mov edx, 2
    ret
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d (long long)$r12' -ex 'p/d (long long)$r13' -ex 'p/d $ebx' \
    -ex 'p/d $r14d' -ex 'p/d $r15d' -ex 'p/d $edx' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `-9223372036854775808` y `9223372036854775807` se convierten con estado `0`. `12x` y `-` son formatos inválidos (`1`). `9223372036854775808` produce desbordamiento (`2`).

### Archivos y descriptores

**Clave** `archivos`
**Definición** `openat` obtiene un descriptor, `read` usa ese descriptor y `close` lo libera.
**Búsqueda** openat asm, close linux, descriptor archivo, AT_FDCWD, leer archivo asm, o_rdonly
**Para recordar** Guarda el descriptor que devuelve la apertura. Comprueba cada retorno antes de tratarlo como descriptor o cantidad.
**Nota** `AT_FDCWD` resuelve `entrada.txt` desde el directorio actual y `O_RDONLY` lo abre para lectura. El programa lee hasta 16 bytes, cierra el descriptor aunque falle la lectura y escribe solo la cantidad recibida.

#### Abrir un archivo local, leerlo y cerrarlo

**Clave** `abrir-leer-cerrar`
**Perfil** `nasm-linux-x64`
**Objetivo** Preparar un archivo de prueba aislado y manejar los retornos de apertura, lectura y cierre.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
    ruta db 'entrada.txt', 0

section .bss
    buffer resb 16

section .text
_start:
    mov eax, 257
    mov edi, -100
    lea rsi, [rel ruta]
    xor edx, edx
    xor r10d, r10d
    syscall
    test rax, rax
    js .error
    mov ebx, eax

    xor eax, eax
    mov edi, ebx
    lea rsi, [rel buffer]
    mov edx, 16
    syscall
    mov r12, rax

    mov eax, 3
    mov edi, ebx
    syscall
    test rax, rax
    js .error
    test r12, r12
    js .error
    jz .listo

    mov eax, 1
    mov edi, 1
    lea rsi, [rel buffer]
    mov rdx, r12
    syscall
    cmp rax, rdx
    jne .error
.listo:
    xor edi, edi
    jmp .salir
.error:
    mov edi, 1
.salir:
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  programa="$PWD/main" &&
  dir=$(mktemp -d) &&
  (cd "$dir" && printf 'archivo\n' > entrada.txt && "$programa")
```

**Tipo de resultado** `salida`
**Resultado esperado** Con el archivo de prueba se imprime `archivo\n` y la salida es `0`. Sin el archivo en el directorio actual, la apertura falla y el estado es `1`.

### Consola y secuencias ANSI

**Clave** `consola`
**Definición** Las secuencias de control se escriben como bytes. Una terminal compatible interpreta sus efectos visuales.
**Búsqueda** consola asm, secuencias ansi, terminal color, escape esc, sgr, color verde, salida redirigida
**Para recordar** Envía `ESC [ 32 m` para seleccionar verde y `ESC [ 0 m` para restablecer los atributos. El byte de escape es `0x1b`.
**Nota** Cuando se redirige la salida, el destino recibe los bytes originales. Inspecciónalos con `od` para verificar la secuencia con independencia de cómo pinte la terminal.

#### Escribir OK en verde y restablecer atributos

**Clave** `mostrar-color-y-restaurar`
**Perfil** `nasm-linux-x64`
**Objetivo** Emitir una secuencia de color completa y ver el orden exacto de sus bytes.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .rodata
    datos db 27, '[32mOK', 27, '[0m', 10
    longitud equ $ - datos

section .text
_start:
    mov eax, 1
    mov edi, 1
    lea rsi, [rel datos]
    mov edx, longitud
    syscall
    cmp rax, longitud
    setne dil
    movzx edi, dil
    mov eax, 60
    syscall
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main &&
  ./main | od -An -tx1 -v
```

**Tipo de resultado** `salida`
**Resultado esperado** En una terminal compatible aparece `OK` en verde y el color se restablece. Los bytes son `1b 5b 33 32 6d 4f 4b 1b 5b 30 6d 0a`.

## ABI e interoperabilidad con C

**Clave** `abi`

### Definición

**Clave** `definicion`
**Definición** Una ABI de funciones fija cómo se pasan los argumentos y resultados, qué registros se preservan y cómo se organiza la pila al cruzar una llamada.
**Búsqueda** abi asm, interfaz binaria, convención de llamada, calling convention, llamada a función, contrato binario
**Para recordar** El código que llama y la función llamada deben seguir el mismo contrato binario.
**Nota** Este programa usa una función con un argumento entero en `EDI` y un resultado en `EAX`. Después, el punto de entrada usa la ABI de llamadas al kernel para publicar ese resultado como estado.

#### Pasar 7 y devolver 42

**Clave** `pasar-y-devolver-entero`
**Perfil** `nasm-linux-x64`
**Objetivo** Separar la llamada a una función del paso posterior al kernel.
**Archivo** `main.asm`

```nasm
bits 64
global _start

section .text
_start:
    mov edi, 7
    call calcular
    mov edi, eax
    mov eax, 60
    syscall

calcular:
    lea eax, [rdi + 35]
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  (./main; printf '%s\n' "$?")
```

**Tipo de resultado** `estado`
**Resultado esperado** El programa termina con estado de salida 42.

### System V AMD64

**Clave** `sysv-amd64`
**Definición** System V AMD64 define la convención de funciones y la representación de datos que siguen Linux x86-64 y sus herramientas.
**Búsqueda** system v amd64, sysv amd64, sysv abi, linux x86 64 c, interoperabilidad binaria, rdi rsi rax
**Para recordar** Los primeros seis argumentos enteros ordinarios van en `RDI`, `RSI`, `RDX`, `RCX`, `R8` y `R9`. Los enteros de hasta 64 bits se devuelven en `RAX` con el ancho declarado.
**Nota** El prototipo de C determina los anchos y el orden. Los valores escalares de punto flotante usan registros XMM según su clasificación y las estructuras pueden seguir reglas adicionales.

#### Llamar a una suma de 64 bits desde C

**Clave** `sumar-dos-desde-c`
**Perfil** `nasm-linux-x64`
**Objetivo** Enlazar una función NASM que recibe los dos primeros argumentos enteros.
**Archivo** `main.asm`
**Archivo C** `main.c`
**Requisitos adicionales** GCC y los archivos de desarrollo de libc

```nasm
bits 64
global suma_dos

section .text
suma_dos:
    lea rax, [rdi + rsi]
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

extern int64_t suma_dos(int64_t a, int64_t b);

int main(void) {
    const int64_t resultado = suma_dos(-7, 26);
    printf("%" PRId64 "\n", resultado);
    return resultado != 19;
}
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  gcc -Wall -Wextra -Werror -O2 main.c main.o -o main &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El programa imprime `19` y termina con estado `0`.

### Registros caller/callee-saved

**Clave** `registros-abi`
**Definición** Los registros caller-saved pueden cambiar en la llamada. La función llamada debe restaurar los registros callee-saved que modifique.
**Búsqueda** callee saved asm, caller saved asm, registros volátiles, rbx rbp r12 r15, preservar registros, registros sysv
**Para recordar** En System V AMD64 se preservan `RBX`, `RBP` y `R12`–`R15`. `RSP` recupera su posición de entrada antes de `RET`.
**Nota** La función de prueba carga valores conocidos, llama a `calcular` y comprueba los seis registros, la pila y el resultado 42. Al salir también restaura los registros que recibió de C.

#### Comprobar los registros preservados y la pila

**Clave** `preservar-callee-saved`
**Perfil** `nasm-linux-x64`
**Objetivo** Guardar valores conocidos antes de una llamada y comprobarlos al volver.
**Archivo** `main.asm`
**Archivo C** `main.c`
**Requisitos adicionales** GCC y los archivos de desarrollo de libc

```nasm
bits 64
global verificar_preservacion

section .text
verificar_preservacion:
    push rbx
    push rbp
    push r12
    push r13
    push r14
    push r15
    sub rsp, 8
    mov [rsp], rsp
    mov ebx, 11
    mov ebp, 12
    mov r12d, 13
    mov r13d, 14
    mov r14d, 15
    mov r15d, 16

    call calcular
    cmp eax, 42
    jne .error
    cmp rsp, [rsp]
    jne .error
    cmp rbx, 11
    jne .error
    cmp rbp, 12
    jne .error
    cmp r12, 13
    jne .error
    cmp r13, 14
    jne .error
    cmp r14, 15
    jne .error
    cmp r15, 16
    jne .error
    xor eax, eax
    jmp .restaurar
.error:
    mov eax, 1
.restaurar:
    add rsp, 8
    pop r15
    pop r14
    pop r13
    pop r12
    pop rbp
    pop rbx
    ret

calcular:
    push rbx
    push r12
    mov ebx, 20
    mov r12d, 22
    lea eax, [rbx + r12]
    pop r12
    pop rbx
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c
#include <stdio.h>

extern int verificar_preservacion(void);

int main(void) {
    const int estado = verificar_preservacion();
    printf("registros=%d\n", estado);
    return estado;
}
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  gcc -Wall -Wextra -Werror -O2 main.c main.o -o main &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El arnés imprime `registros=0` y el estado de salida es `0`. Los seis registros preservados, la posición de la pila y el resultado coinciden.

### Argumentos y retorno

**Clave** `argumentos`
**Definición** Los argumentos enteros que exceden los seis registros ordinarios de System V AMD64 se pasan en la pila. La dirección de retorno ocupa el primer espacio al entrar al callee.
**Búsqueda** argumentos en pila, séptimo argumento amd64, seis argumentos, rsp offset, retorno rax, pasar argumentos x64
**Para recordar** Sin prólogo, el séptimo entero de ocho bytes empieza en `[RSP + 8]` y el octavo en `[RSP + 16]`. El llamante retira ese espacio al volver.
**Nota** Este ejemplo pasa ocho enteros de 64 bits. Los dos argumentos de pila ocupan 16 bytes y conservan la alineación de la llamada.

#### Pasar seis enteros por registros y dos por pila

**Clave** `ocho-enteros`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer el séptimo y el octavo argumento y verificar el resultado en RAX.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    mov edi, 1
    mov esi, 2
    mov edx, 3
    mov ecx, 4
    mov r8d, 5
    mov r9d, 6
    push 8
    push 7
    call sumar_ocho
    add rsp, 16
observar:
    mov eax, 60
    xor edi, edi
    syscall

sumar_ocho:
    lea rax, [rdi + rsi]
    add rax, rdx
    add rax, rcx
    add rax, r8
    add rax, r9
    mov r10, [rsp + 8]
    mov r11, [rsp + 16]
    add rax, r10
    add rax, r11
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $rax' \
    -ex 'p/d $r10' \
    -ex 'p/d $r11' \
    -ex 'p/d ($rsp - $r12)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** La suma es `36`. `R10 = 7`, `R11 = 8` y `RSP - R12 = 0` al volver.

### Alineación de pila y red zone

**Clave** `stack-abi`
**Definición** En una llamada ordinaria System V AMD64, `RSP` queda alineado a 16 bytes antes de `CALL` y vale 8 módulo 16 al entrar en la función.
**Búsqueda** red zone asm, alineación de pila sysv, rsp mod 16, pila amd64, función hoja, 128 bytes, alineación antes de call
**Para recordar** Mide la alineación en el punto de llamada. Una función hoja puede usar los 128 bytes justo debajo de `RSP` como espacio temporal.
**Nota** La red zone corresponde al ABI de espacio de usuario. Su contenido puede quedar sobrescrito al llamar a otra función. Reserva espacio en la pila si un dato debe sobrevivir a una llamada.

#### Medir la pila y usar la red zone en una hoja

**Clave** `alinear-y-usar-red-zone`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar la alineación antes y después de CALL y verificar el retorno de la pila.
**Archivo** `main.asm`

```nasm
bits 64
global _start, observar

section .text
_start:
    mov r12, rsp
    call medir
observar:
    mov eax, 60
    xor edi, edi
    syscall

medir:
    sub rsp, 8
    mov r8, rsp
    and r8d, 15
    call hoja
    add rsp, 8
    ret

hoja:
    mov r9, rsp
    and r9d, 15
    mov dword [rsp - 8], 42
    mov eax, [rsp - 8]
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex 'break observar' -ex run \
    -ex 'p/d $r8' \
    -ex 'p/d $r9' \
    -ex 'p/d $eax' \
    -ex 'p/d ($rsp - $r12)' ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** `RSP módulo 16` vale 0 antes de CALL y 8 al entrar en la hoja. Devuelve `42` y `RSP - R12 = 0` al llegar a `observar`.

### System V i386 / cdecl

**Clave** `sysv-i386`
**Definición** En la convención cdecl de i386, los argumentos enteros ordinarios se reciben en la pila y un entero de 32 bits se devuelve en `EAX`.
**Búsqueda** cdecl asm, system v i386, sysv i386, gcc multilib, retorno eax, elf32 c, esp 4
**Para recordar** Al entrar sin prólogo, la dirección de retorno está en `[ESP]` y los dos primeros argumentos de 4 bytes están en `[ESP + 4]` y `[ESP + 8]`. El llamante limpia sus argumentos.
**Nota** GCC para Linux i386 moderno alinea la pila a 16 bytes antes de llamar. Usa las bibliotecas de desarrollo de 32 bits para enlazar y un kernel con soporte IA-32 para ejecutar ELF32.

#### Restar dos enteros desde C con cdecl

**Clave** `restar-cdecl`
**Perfil** `nasm-linux-i386`
**Objetivo** Enlazar C de 32 bits con NASM y comprobar el resultado en los dos órdenes.
**Archivo** `main.asm`
**Archivo C** `main.c`
**Requisitos adicionales** GCC con multilib y libc de desarrollo de 32 bits en Linux x86-64. Usa un kernel con soporte IA-32

```nasm
bits 32
global restar_i386

section .text
restar_i386:
    mov eax, [esp + 4]
    sub eax, [esp + 8]
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c
#include <stdio.h>

extern int restar_i386(int a, int b);

int main(void) {
    const int uno = restar_i386(10, 3);
    const int dos = restar_i386(3, 10);
    printf("%d %d\n", uno, dos);
    return uno != 7 || dos != -7;
}
```

```bash
nasm -f elf32 -g -F dwarf main.asm -o main.o &&
  gcc -m32 -Wall -Wextra -Werror -O2 main.c main.o -o main &&
  readelf -h ./main && ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El ejecutable ELF32 imprime `7 -7` y termina con estado `0`.

### Funciones ASM desde C

**Clave** `asm-desde-c`
**Definición** C puede llamar a una función NASM exportada si coinciden su nombre, firma y convención de llamada.
**Búsqueda** funciones asm desde c, llamar asm desde c, sum_i32, enlazar c nasm, sumar vector asm, puntero y longitud
**Para recordar** Declara el prototipo en C y exporta el mismo símbolo en NASM. En este perfil el puntero entra en `RDI` y `size_t n` en `RSI`.
**Nota** Con `n = 0` retorna cero sin acceder al puntero. Para `n > 0`, el puntero apunta a `n` enteros de 32 bits y la suma debe caber en `int64_t`. `MOVSXD` extiende cada elemento con signo.

#### Llamar a sum_i32 desde un programa C

**Clave** `sumar-vector-desde-c`
**Perfil** `nasm-linux-x64`
**Objetivo** Ejecutar el vector base, el caso vacío y dos casos que ejercitan los límites del acumulador.
**Archivo** `sum.asm`
**Archivo C** `main.c`
**Requisitos adicionales** GCC y los archivos de desarrollo de libc

```nasm
bits 64
global sum_i32

section .text
sum_i32:
    xor eax, eax
    test rsi, rsi
    jz .fin
.siguiente:
    movsxd rdx, dword [rdi]
    add rax, rdx
    add rdi, 4
    dec rsi
    jnz .siguiente
.fin:
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c
#include <inttypes.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

extern int64_t sum_i32(const int32_t *valores, size_t n);

int main(void) {
    const int32_t base[] = {-7, 0, 12, -3, 12, 5};
    const int64_t suma = sum_i32(base, 6);
    const int64_t vacio = sum_i32(NULL, 0);

    const int32_t extremos[] = {INT32_MIN, INT32_MAX, INT32_MAX};
    const int32_t ancho[] = {INT32_MAX, 1};
    const int64_t suma_extremos = sum_i32(extremos, 3);
    const int64_t suma_ancha = sum_i32(ancho, 2);

    printf("base=%" PRId64 " vacio=%" PRId64
           " extremos=%" PRId64 " ancho=%" PRId64 "\n",
           suma, vacio, suma_extremos, suma_ancha);
    return suma != 19 || vacio != 0
        || suma_extremos != INT64_C(2147483646)
        || suma_ancha != INT64_C(2147483648);
}
```

```bash
nasm -f elf64 -g -F dwarf sum.asm -o sum.o &&
  gcc -Wall -Wextra -Werror -O2 main.c sum.o -o main &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** El arnés imprime `base=19 vacio=0 extremos=2147483646 ancho=2147483648` y termina con estado `0`.

### C desde ASM

**Clave** `c-desde-asm`
**Definición** Una función NASM puede invocar una función escrita en C si prepara los argumentos y la pila como establece la ABI.
**Búsqueda** c desde asm, llamar c desde nasm, extern c asm, llamada externa, gcc enlazar asm c, simbolo extern
**Para recordar** Declara el símbolo con `extern`, alinea la pila antes de `CALL` y lee el retorno con el ancho del prototipo.
**Nota** El archivo NASM exporta `main`. El arranque que enlaza GCC invoca ese símbolo siguiendo System V AMD64, con `RSP` igual a 8 módulo 16 al entrar. El ejemplo compensa esos 8 bytes antes de llamar a C.

#### Llamar a una función C desde main en NASM

**Clave** `llamar-funcion-c`
**Perfil** `nasm-linux-x64`
**Objetivo** Pasar 6 a una función de C, comprobar que devuelve 42 y devolver el estado a libc.
**Archivo** `main.asm`
**Archivo C** `calculo.c`
**Requisitos adicionales** GCC y los archivos de desarrollo de libc

```nasm
bits 64
global main
extern transformar

section .text
main:
    sub rsp, 8
    mov edi, 6
    call transformar wrt ..plt
    add rsp, 8
    cmp eax, 42
    setne al
    movzx eax, al
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c
unsigned int transformar(unsigned int valor) {
    return valor * 7u;
}
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  gcc -Wall -Wextra -Werror -O2 calculo.c main.o -o main &&
  (./main; printf '%s\n' "$?")
```

**Tipo de resultado** `estado`
**Resultado esperado** La función C devuelve `42` en `EAX`. El estado de salida es `0` y el programa deja la salida estándar vacía.

### printf y funciones variádicas

**Clave** `variadicas`
**Definición** Al llamar a una función variádica en System V AMD64, `AL` indica una cota superior del número de registros vectoriales usados por los argumentos, entre 0 y 8.
**Búsqueda** printf asm, variádicas asm, al printf, xmm0 printf, argumentos variádicos sysv, libc printf, printf double
**Para recordar** Usa `AL = 0` si todos los argumentos van por registros enteros o por la pila. Para el ejemplo con un `double` en `XMM0`, usa `AL = 1`.
**Nota** `printf` toma el formato en `RDI`. `%d` consume el entero pasado en `ESI` y `%.2f` consume un `double` pasado en `XMM0`. La pila está alineada a 16 bytes en ambas llamadas.

#### Llamar a printf con un entero y con un double

**Clave** `printf-entero-y-double`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar los dos valores correctos de AL y ver el texto que genera libc.
**Archivo** `main.asm`
**Requisitos adicionales** GCC y los archivos de desarrollo de libc

```nasm
bits 64
global main, llamada_entera, llamada_mixta
extern printf

section .rodata
    formato_entero db 'solo=%d', 10, 0
    formato_mixto db 'mixto=%d %.2f', 10, 0
    align 8
    valor dq 1.25

section .text
main:
    sub rsp, 8
    lea rdi, [rel formato_entero]
    mov esi, 7
    xor eax, eax
llamada_entera:
    call printf wrt ..plt
    test eax, eax
    js error_printf

    lea rdi, [rel formato_mixto]
    mov esi, 7
    movsd xmm0, [rel valor]
    mov eax, 1
llamada_mixta:
    call printf wrt ..plt
    test eax, eax
    js error_printf

    add rsp, 8
    xor eax, eax
    ret

error_printf:
    add rsp, 8
    mov eax, 1
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  gcc -Wall -Wextra -Werror -O2 main.o -o main &&
  ./main
```

**Tipo de resultado** `salida`
**Resultado esperado** Se imprimen dos líneas, `solo=7` y `mixto=7 1.25`. El estado de salida es `0`.

### Ensamblado de C con gcc

**Clave** `gcc-s`
**Definición** `gcc -S` detiene la compilación después de generar el archivo de ensamblado. El resultado muestra cómo implementa el compilador la ABI de la máquina elegida.
**Búsqueda** gcc -s asm, gcc masm intel, ensamblado generado, llamada externa gcc, inspección de ensamblado, gcc -O0
**Para recordar** En Linux x86, `-masm=intel` selecciona la sintaxis Intel de GNU as. Usa los símbolos y registros para encontrar el punto de llamada generado.
**Nota** La compilación a `.s` permite leer el llamador de C. El archivo NASM proporciona la función externa que se enlaza después.

#### Leer la llamada a resta_asm que genera GCC

**Clave** `inspeccionar-llamada`
**Perfil** `nasm-linux-x64`
**Objetivo** Localizar el símbolo externo en el ensamblado generado y comprobar el vínculo al ejecutar.
**Archivo** `main.asm`
**Archivo C** `main.c`
**Requisitos adicionales** GCC y los archivos de desarrollo de libc

```nasm
bits 64
global resta_asm

section .text
resta_asm:
    mov eax, edi
    sub eax, esi
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c
extern int resta_asm(int a, int b);

int main(void) {
    return resta_asm(9, 4) != 5;
}
```

```bash
gcc -S -O0 -masm=intel main.c -o main.s &&
  grep -F 'resta_asm' main.s &&
  nasm -f elf64 -g -F dwarf main.asm -o main.o &&
  gcc -Wall -Wextra -Werror -O2 main.c main.o -o main &&
  (./main; printf '%s\n' "$?")
```

**Tipo de resultado** `salida`
**Resultado esperado** El archivo `main.s` muestra la llamada a `resta_asm`. El programa verifica que `9 - 4 = 5` y termina con estado `0`.

### ABI Microsoft x64

**Clave** `ms-x64`
**Definición** Microsoft x64 pasa los cuatro primeros argumentos enteros en RCX, RDX, R8 y R9. El llamador reserva 32 bytes para que la función pueda guardar esos argumentos. Los enteros de retorno usan RAX.
**Búsqueda** abi microsoft x64, win64, shadow space, quinto argumento rsp 40, rcx rdx r8 r9
**Para recordar** Para esta firma, el quinto entero está en RSP+40 a la entrada. Cuenta 8 bytes de retorno y los 32 bytes reservados.
**Nota** La pila debe alinearse antes de CALL. En Windows x64 no existe la red zone de SysV. La función hoja de la ficha solo modifica EAX y los flags.

#### Recibir cinco enteros desde C en Windows

**Clave** `usar-argumentos-win64`
**Perfil** `masm-windows-x64`
**Objetivo** Verificar el quinto argumento con un llamador C compilado para Windows x64.
**Archivo** `main.asm`
**Archivo C** `main.c`

```asm
OPTION CASEMAP:NONE
.code
PUBLIC sumar_cinco
sumar_cinco PROC
    mov eax, ecx
    add eax, edx
    add eax, r8d
    add eax, r9d
    add eax, DWORD PTR [rsp + 40]
    ret
sumar_cinco ENDP
END
```

```c
extern int sumar_cinco(int a, int b, int c, int d, int e);

int main(void) {
    return sumar_cinco(1, 2, 3, 4, 5) == 15 ? 0 : 1;
}
```

```batch
ml64 /nologo /c /Fo modulo.obj main.asm && cl /nologo /W4 /O2 /Fe:main.exe main.c modulo.obj && main.exe
```

**Tipo de resultado** `estado`
**Resultado esperado** Sumar 1, 2, 3, 4 y 5 devuelve 15 al llamador en EAX. El comprobador C termina con estado 0.

### Enlace con C++ y extern C

**Clave** `cpp`
**Definición** C++ puede codificar la firma en el nombre de enlace. extern "C" usa enlace de lenguaje C para la función declarada y permite que ASM la encuentre por el símbolo esperado.
**Búsqueda** extern c, c++ nasm, name mangling, símbolo sin decorar, enlace cpp
**Para recordar** Haz coincidir símbolo, firma y ABI. El enlace C por sí solo no fija la disposición de una clase C++.

#### Llamar a C++ y volver a una función ASM

**Clave** `enlazar-con-cpp`
**Perfil** `nasm-linux-x64`
**Objetivo** Exportar dos símbolos C para resolver las llamadas en ambos sentidos.
**Archivo** `main.asm`
**Requisitos adicionales** G++

```nasm
bits 64
extern comprobar_cpp
global sumar:function
global _start
section .text
_start:
    call comprobar_cpp
    mov edi, eax
    mov eax, 60
    syscall

sumar:
    lea eax, [rdi + rsi]
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```cpp main.cpp
extern "C" int sumar(int a, int b);

extern "C" int comprobar_cpp() {
    return sumar(7, 5);
}
```

```bash
nasm -f elf64 main.asm -o main.o &&
  g++ -O2 -ffreestanding -fno-pie -fno-exceptions -fno-rtti -fno-stack-protector -c main.cpp -o cpp.o &&
  nm main.o cpp.o &&
  ld -m elf_x86_64 -o main main.o cpp.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** comprobar_cpp llama a sumar(7, 5). El ELF termina con estado 12. Si se elimina el enlace C de sumar, el enlazador señala el símbolo C++ sin resolver.

## Preprocesador y módulos

**Clave** `modulos`

### Definición

**Clave** `definicion`
**Definición** El preprocesador de NASM transforma el texto antes de que el ensamblador genere un objeto. El enlazador combina objetos y resuelve referencias entre ellos.
**Búsqueda** preprocesador nasm, módulos asm, nasm -E, ensamblado por separado
**Para recordar** Inspecciona con nasm -E qué texto recibe el ensamblador y con readelf qué símbolos quedan para el enlace.

#### Ver el texto expandido antes de ensamblar

**Clave** `ver-expansion`
**Perfil** `nasm-linux-x64`
**Objetivo** Ver dónde se sustituye el nombre SALIDA.
**Archivo** `main.asm`

```nasm
bits 64
%define SALIDA 12

global _start
section .text
_start:
    mov edi, SALIDA
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -E main.asm &&
  nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El listado contiene mov edi, 12 y el programa termina con estado 12.

### %define y %assign

**Clave** `define-assign`
**Definición** %define guarda una sustitución de texto, que puede contener registros o expresiones. %assign evalúa una expresión numérica en el momento de la asignación.
**Búsqueda** %define %assign nasm, macro de una línea, constante de preprocesador
**Para recordar** Usa %assign para cambiar un contador numérico en el preprocesador.
**Nota** Una expresión para %assign debe resolverse allí a un número. Las direcciones pendientes del enlace se tratan en el ensamblador y el enlazador.

#### Actualizar un contador y sustituir un registro

**Clave** `expandir-definiciones`
**Perfil** `nasm-linux-x64`
**Objetivo** Combinar una sustitución de registro y un contador evaluado por NASM.
**Archivo** `main.asm`

```nasm
bits 64
%define RESULTADO edi
%assign total 7
%assign total total + 5

global _start
section .text
_start:
    mov RESULTADO, total
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -E main.asm &&
  nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** NASM genera mov edi, 12. El programa termina con estado 12.

### %macro y %endmacro

**Clave** `macro`
**Definición** %macro define un bloque de texto parametrizado. Cada llamada al bloque inserta las instrucciones resultantes en el punto de expansión.
**Búsqueda** %macro %endmacro nasm, macro multilínea, parámetros %1 %2
**Para recordar** Una macro que recibe un registro modifica el registro indicado por el llamador.

#### Expandir una macro con dos argumentos

**Clave** `sumar-inmediato`
**Perfil** `nasm-linux-x64`
**Objetivo** Añadir 5 al registro elegido mediante %1 y %2.
**Archivo** `main.asm`

```nasm
bits 64
%macro sumar 2
    add %1, %2
%endmacro

global _start
section .text
_start:
    mov edi, 7
    sumar edi, 5
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -E main.asm &&
  nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** NASM expande add edi, 5 en el punto de uso. El estado de salida es 12.

### %if y %rep

**Clave** `condicional-repeticion`
**Definición** %if selecciona texto según una condición evaluada por NASM. %rep duplica texto una cantidad conocida durante el preprocesamiento.
**Búsqueda** %if %rep %endrep, ensamblado condicional, repetición de macros
**Para recordar** Revisa con nasm -E cuántas instrucciones genera una repetición.

#### Emitir tres sumas al ensamblar

**Clave** `repetir-tres`
**Perfil** `nasm-linux-x64`
**Objetivo** Construir tres ADD de 4 cuando MODO vale 1.
**Archivo** `main.asm`

```nasm
bits 64
%define MODO 1

global _start
section .text
_start:
    xor edi, edi
%if MODO = 1
    %rep 3
        add edi, 4
    %endrep
%else
    mov edi, 1
%endif
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -E main.asm &&
  nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El listado contiene tres ADD de 4. El estado es 12. Si MODO vale 0, se ensambla la rama alternativa y el estado es 1.

### %include

**Clave** `include`
**Definición** %include inserta el texto de otro archivo. La opción -I añade un directorio de búsqueda y una guarda protege las definiciones frente a inclusiones repetidas.
**Búsqueda** %include nasm, dependencia inc, ruta -I, archivo faltante
**Para recordar** Conserva la ruta relativa del archivo incluido y declárala como dependencia del objeto.

#### Incluir constantes de otro archivo

**Clave** `usar-constantes`
**Perfil** `nasm-linux-x64`
**Objetivo** Resolver constants.inc desde el directorio include/.
**Archivo** `main.asm`

```nasm
bits 64
%include "constants.inc"
%include "constants.inc"

global _start
section .text
_start:
    mov edi, PRIMERO
    add edi, SEGUNDO
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```nasm include/constants.inc
%ifndef ALLDOC_CONSTANTS_INC
%define ALLDOC_CONSTANTS_INC
%define PRIMERO 7
%define SEGUNDO 5
%endif
```

```bash
nasm -I include/ -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Las dos inclusiones resuelven el mismo archivo. La guarda evalúa una sola vez las definiciones y el estado es 12.

#### Detectar una dependencia ausente

**Clave** `falta-include`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar un error intencional de NASM antes de generar el objeto.
**Archivo** `main.asm`

```nasm
bits 64
%include "ausente.inc"

global _start
section .text
_start:
    mov edi, 12
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -I include/ -f elf64 main.asm -o main.o
```

**Tipo de resultado** `error-ensamblado`
**Resultado esperado** NASM indica en la línea 2 que no pudo abrir ausente.inc. Para corregirlo, usa un nombre existente y añade su ruta con -I.

### Etiquetas locales de macro

**Clave** `etiquetas-macro`
**Definición** NASM sustituye cada etiqueta %% por un símbolo exclusivo de la expansión de esa macro. Los saltos de cada expansión conservan su destino propio.
**Búsqueda** %% etiqueta macro, macro local label nasm, salto dentro de macro
**Para recordar** Usa %% para los destinos privados de una macro que se invoca más de una vez.

#### Expandir tres saltos con destinos propios

**Clave** `destinos-por-expansion`
**Perfil** `nasm-linux-x64`
**Objetivo** Sumar solo los términos positivos mediante una macro con salto.
**Archivo** `main.asm`

```nasm
bits 64
%macro sumar_positivo 1
    mov esi, %1
    test esi, esi
    jle %%fin
    add edi, esi
%%fin:
%endmacro

global _start
section .text
_start:
    xor edi, edi
    sumar_positivo -2
    sumar_positivo 7
    sumar_positivo 5
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -E main.asm &&
  nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El listado contiene tres etiquetas diferentes para %%fin. Se omite −2, se suman 7 y 5 y el estado es 12.

### Objetos y símbolos

**Clave** `objetos`
**Definición** Un objeto ELF conserva símbolos definidos, referencias externas y reubicaciones. global exporta una definición y extern declara un símbolo que aporta otra unidad.
**Búsqueda** global extern, símbolos ELF, objetos separados, nm, undefined reference
**Para recordar** Incluye en el enlace el objeto o archivo que define cada referencia externa.

#### Enlazar dos módulos y resolver sumar

**Clave** `resolver-simbolo`
**Perfil** `nasm-linux-x64`
**Objetivo** Exportar sumar en lib/math.asm y observar la referencia de main.o.
**Archivo** `main.asm`

```nasm
bits 64
extern sumar

global _start
section .text
_start:
    mov edi, 7
    mov esi, 5
    call sumar
    mov edi, eax
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```nasm lib/math.asm
bits 64
global sumar:function
section .text
sumar:
    mov eax, edi
    add eax, esi
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  nasm -f elf64 lib/math.asm -o math.o &&
  nm main.o math.o &&
  ld -m elf_x86_64 -o main main.o math.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** nm muestra U sumar en main.o y T sumar en math.o. Enlazados, los módulos terminan con estado 12.

#### Identificar un símbolo sin resolver

**Clave** `falta-simbolo`
**Perfil** `nasm-linux-x64`
**Objetivo** Omitir deliberadamente el objeto que define sumar.
**Archivo** `main.asm`

```nasm
bits 64
extern sumar

global _start
section .text
_start:
    mov edi, 7
    mov esi, 5
    call sumar
    mov edi, eax
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o
```

**Tipo de resultado** `error-enlace`
**Resultado esperado** NASM ensambla main.asm. ld identifica una referencia sin definir a sumar. Incluye math.o para resolverla.

### Relocaciones y PIE

**Clave** `relocaciones`
**Definición** Una reubicación permite al enlazador ajustar una referencia pendiente. Las referencias relativas a RIP sirven para código que puede cargarse en distintas direcciones.
**Búsqueda** relocaciones PIE, RIP-relative, R_X86_64_PC32, R_X86_64_PLT32, ET_DYN
**Para recordar** Inspecciona las reubicaciones del objeto y el tipo del ELF final. Una dirección absoluta en un inmediato puede impedir el enlace PIE.
**Nota** La receta usa Linux x64 con syscalls y sin libc. El PIE se enlaza sin intérprete dinámico porque sus referencias se resuelven internamente.

#### Enlazar los mismos objetos con y sin PIE

**Clave** `enlazar-dos-formatos`
**Perfil** `nasm-linux-x64`
**Objetivo** Consultar las relocaciones del objeto y ejecutar un ET_EXEC y un ET_DYN.
**Archivo** `main.asm`

```nasm
bits 64
default rel
extern sumar

global _start
section .text
_start:
    lea rdx, [rel datos]
    mov edi, [rdx]
    mov esi, [rdx + 4]
    call sumar wrt ..plt
    mov edi, eax
    mov eax, 60
    syscall

section .rodata
datos: dd 7, 5

section .note.GNU-stack noalloc noexec nowrite progbits
```

```nasm lib/math.asm
bits 64
global sumar:function
section .text
sumar:
    mov eax, edi
    add eax, esi
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  nasm -f elf64 lib/math.asm -o math.o &&
  readelf -Wr main.o &&
  ld -m elf_x86_64 -no-pie -o fijo main.o math.o &&
  ld -m elf_x86_64 -pie --no-dynamic-linker -o pie main.o math.o &&
  readelf -h fijo pie
./fijo; printf 'Estado fijo: %s\n' "$?"
./pie; printf 'Estado PIE: %s\n' "$?"
```

**Tipo de resultado** `estado`
**Resultado esperado** readelf distingue EXEC y DYN. Ambos programas terminan con estado 12, sin reubicaciones dinámicas para la llamada ni los datos.

### Bibliotecas y Makefile

**Clave** `bibliotecas`
**Definición** Una biblioteca estática agrupa objetos en un archivo .a. El enlazador extrae las definiciones necesarias. Make reconstruye los objetos cuyas fuentes o includes cambiaron.
**Búsqueda** biblioteca estática nasm, ar rcs, proyecto modulos, makefile, make test
**Para recordar** Coloca el archivo .a después del objeto que necesita sus símbolos.
**Ver también** `modulos/include`, `modulos/objetos`, `modulos/relocaciones`

#### Construir la biblioteca y ejecutar su prueba

**Clave** `compilar-biblioteca`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar los dos objetos, archivar math.o y probar el ejecutable completo.
**Archivo** `main.asm`
**Requisitos adicionales** GNU Make y ar
**Paquete** `modulos-x64.zip`

```nasm
bits 64
%include "constants.inc"
extern sumar

global _start
section .text
_start:
    mov edi, PRIMERO
    mov esi, SEGUNDO
    call sumar
    mov edi, eax
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```nasm lib/math.asm
bits 64
global sumar:function
section .text
sumar:
    mov eax, edi
    add eax, esi
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```nasm include/constants.inc
%ifndef ALLDOC_CONSTANTS_INC
%define ALLDOC_CONSTANTS_INC
%define PRIMERO 7
%define SEGUNDO 5
%endif
```

```makefile Makefile
NASM ?= nasm
LD ?= ld
AR ?= ar

.PHONY: build test clean
build: modulos

main.o: main.asm include/constants.inc
	$(NASM) -I include/ -f elf64 main.asm -o $@

math.o: lib/math.asm
	$(NASM) -f elf64 lib/math.asm -o $@

libmath.a: math.o
	$(AR) rcs $@ $<

modulos: main.o libmath.a
	$(LD) -m elf_x86_64 -o $@ $^

test: modulos
	@estado=0; ./modulos || estado=$$?; test "$$estado" -eq 12

clean:
	rm -f modulos main.o math.o libmath.a
```

```bash
make build && make test
# Para retirar los objetos y el ejecutable: make clean
```

**Tipo de resultado** `estado`
**Resultado esperado** El programa modulos termina con estado 12. make test comprueba ese estado y termina con 0.

## Punto flotante

**Clave** `flotante`

### Definición

**Clave** `definicion`
**Definición** El punto flotante representa valores con signo, exponente y significando en un formato de precisión finita.
**Búsqueda** punto flotante asm, float double, binary64, x87 sse2, suma 3.75
**Para recordar** Identifica el formato de memoria y la unidad que ejecuta la operación.

#### Sumar dos valores exactos en binary64

**Clave** `sumar-uno-y-dos`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar que 1.5 + 2.25 da 3.75 exactamente.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    movsd xmm0, [rel a]
    addsd xmm0, [rel b]
    movq rax, xmm0
    mov rdx, 0x400e000000000000
    cmp rax, rdx
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
a: dq 1.5
b: dq 2.25

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** XMM0 contiene 3.75 en su parte baja. Estado 0. Si el valor difiere, estado 1.

### IEEE 754

**Clave** `ieee-754`
**Definición** Binary32 usa 32 bits y binary64 usa 64. Cada formato codifica normales, subnormales, ceros con signo, infinitos y NaN.
**Búsqueda** ieee 754 binary64, cero con signo, +0 -0, representación double, bit signo
**Para recordar** Dos valores pueden ser iguales en una comparación aunque sus bits difieran.
**Nota** En binary64 el signo ocupa 1 bit, el exponente 11 y la fracción 52. Los normales tienen un bit inicial implícito en el significando.

#### Comparar los dos ceros

**Clave** `ceros-con-signo`
**Perfil** `nasm-linux-x64`
**Objetivo** Distinguir igualdad numérica de igualdad de bits.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    movsd xmm0, [rel positivo]
    ucomisd xmm0, [rel negativo]
    jp .fallo
    jne .fallo
    mov rax, [rel positivo]
    xor rax, [rel negativo]
    mov rdx, 0x8000000000000000
    cmp rax, rdx
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
positivo: dq 0x0000000000000000
negativo: dq 0x8000000000000000

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los dos ceros son iguales para UCOMISD y sus bits difieren solo en el signo. Estado 0.

### Redondeo, NaN e infinito

**Clave** `redondeo`
**Definición** El redondeo selecciona un valor representable. NaN expresa un resultado indeterminado y produce una comparación desordenada. Los infinitos se ordenan respecto a los valores finitos.
**Búsqueda** redondeo nearest ties even, infinito, nan, mxcsr, comparación ordenada
**Para recordar** Distingue los resultados especiales del modo de redondeo. En SSE el modo de las instrucciones que lo consultan está en MXCSR.

#### Ordenar infinito y desempatar 2.5

**Clave** `infinito-y-redondeo`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar el orden de +∞ y dos empates con redondeo al más cercano par.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    ldmxcsr [rel mxcsr]
    movsd xmm0, [rel infinito]
    ucomisd xmm0, [rel finito]
    jbe .fallo             ; También excluye unordered.
    cvtsd2si eax, [rel dos_y_medio]
    cmp eax, 2
    jne .fallo
    cvtsd2si eax, [rel tres_y_medio]
    cmp eax, 4
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
infinito: dq 0x7ff0000000000000
finito: dq 1.5
dos_y_medio: dq 2.5
tres_y_medio: dq 3.5
mxcsr: dd 0x1f80

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El infinito es mayor que 1.5. Los empates producen 2 y 4. Estado 0.

### Pila x87

**Clave** `x87`
**Definición** x87 expone ocho ranuras que se nombran relativas a TOP. FLD apila un valor y las formas que terminan en P pueden retirar ST0.
**Búsqueda** pila x87, st0 top, fnstsw, stack fault, fugas stack
**Para recordar** Cuenta entradas y salidas en cada camino de la rutina. TOP gira y, por sí solo, no indica cuántos valores están ocupados.
**Nota** El programa inicializa x87 al arrancar y examina el TOP y los indicadores de operación inválida o fallo de pila después de cada llamada.

#### Comprobar el equilibrio en dieciséis llamadas

**Clave** `comprobar-pila-equilibrada`
**Perfil** `nasm-linux-x64`
**Objetivo** Verificar la suma almacenada y detectar una fuga de pila en la primera llamada que la produzca.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    fninit
    mov ecx, 16
.repetir:
    call sumar
    fnstsw ax
    test ax, 0x3841
    jnz .fallo
    mov rax, 0x400e000000000000
    cmp [rel almacenado], rax
    jne .fallo
    dec ecx
    jnz .repetir
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

sumar:
    fld qword [rel a]
    fld qword [rel b]
    faddp
    fstp qword [rel almacenado]
    ret

section .rodata align=8
a: dq 1.5
b: dq 2.25

section .bss align=8
almacenado: resq 1

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** En las dieciséis llamadas TOP vuelve a 0, se almacena 3.75 y no se activa el indicador de fallo de pila. Estado 0.

### FLD y FSTP

**Clave** `fld-fstp`
**Definición** FLD convierte un operando de memoria al formato interno y lo apila. FSTP guarda ST0 con el formato de destino y luego lo retira.
**Búsqueda** fld fstp asm, lectura escritura, binary32, binary64, fpu
**Para recordar** Especifica dword o qword para distinguir una carga o un almacenamiento de memoria.

#### Copiar un float de 32 bits a un double

**Clave** `ampliar-float`
**Perfil** `nasm-linux-x64`
**Objetivo** Cargar 1.5 desde binary32 y guardarlo en binary64.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    fninit
    fld dword [rel dato]
    fstp qword [rel almacenado]
    mov rax, 0x3ff8000000000000
    cmp [rel almacenado], rax
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=4
dato: dd 1.5

section .bss align=8
almacenado: resq 1

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El destino contiene 1.5 como binary64 y FSTP retira el valor de ST0. Estado 0.

### FADD, FSUB, FMUL y FDIV

**Clave** `aritmetica-x87`
**Definición** Las operaciones x87 pueden combinar ST0 con otro registro de la pila o con un operando flotante de memoria. Las variantes con P también retiran ST0.
**Búsqueda** fadd fsub fmul fdiv x87, operaciones reales, fstp
**Para recordar** Verifica el orden de los operandos antes de restar o dividir.

#### Encadenar suma, resta, multiplicación y división

**Clave** `operar-st0`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar 3.75 después de sumar y 2.25 después de toda la secuencia.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    fninit
    fld qword [rel a]
    fadd qword [rel b]
    fst qword [rel almacenado]
    mov rax, 0x400e000000000000
    cmp [rel almacenado], rax
    jne .fallo
    fsub qword [rel a]
    fmul qword [rel dos]
    fdiv qword [rel dos]
    fstp qword [rel almacenado]
    mov rax, 0x4002000000000000
    cmp [rel almacenado], rax
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
a: dq 1.5
b: dq 2.25
dos: dq 2.0

section .bss align=8
almacenado: resq 1

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** FST conserva ST0 con 3.75. FSTP guarda el resultado final 2.25 y lo retira. Estado 0.

### Comparaciones x87

**Clave** `comparar-x87`
**Definición** FCOM y FUCOM escriben condiciones en el estado de x87. FCOMI y FUCOMI fijan ZF, PF y CF directamente. Con un NaN silencioso, FUCOMI obtiene unordered.
**Búsqueda** fucomi fucomip, fcomi, x87 nan, unordered, cf pf zf
**Para recordar** Consulta primero PF para reconocer unordered. Las formas con P retiran un operando de la pila.

#### Clasificar un NaN en x87

**Clave** `fucomip-nan`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar la comparación desordenada y retirar los dos operandos.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    fninit
    fld qword [rel finito]
    fld qword [rel nan]
    fucomip st1
    fstp st0
    jnp .fallo
    jnz .fallo
    jnc .fallo
    fnstsw ax
    test ax, 0x3841
    jnz .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
finito: dq 2.25
nan: dq 0x7ff8000000000000

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** FUCOMIP fija PF=ZF=CF=1 para el NaN silencioso. Tras el segundo pop, TOP vuelve a 0. Estado 0.

### XMM y MOVSS/MOVSD

**Clave** `xmm`
**Definición** Cada registro XMM tiene 128 bits. En su forma escalar, MOVSS transfiere 32 bits y MOVSD transfiere 64 bits en la parte baja.
**Búsqueda** xmm movss movsd, sse2, carga escalar, xmm float double
**Para recordar** Distingue el ancho del valor del ancho del registro y consulta el efecto sobre los bits altos según la forma.
**Nota** En las formas SSE con fuente de memoria de esta ficha, MOVSS y MOVSD ponen a cero lo que queda por encima del escalar.

#### Cargar un float y un double en XMM

**Clave** `cargas-escalares`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar los bits bajos de dos cargas de ancho diferente.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    movsd xmm0, [rel doble]
    movq rax, xmm0
    mov rdx, 0x4002000000000000
    cmp rax, rdx
    jne .fallo
    movss xmm1, [rel simple]
    movd eax, xmm1
    cmp eax, 0x3fc00000
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
doble: dq 2.25
simple: dd 1.5

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** MOVSD carga 2.25 como binary64 y MOVSS carga 1.5 como binary32. Estado 0.

### Aritmética escalar SSE

**Clave** `aritmetica-sse`
**Definición** Los sufijos SS y SD seleccionan precisión simple o doble. Los mnemónicos ADD, SUB, MUL y DIV con esos sufijos operan sobre el elemento bajo de XMM.
**Búsqueda** addss addsd subsd mulsd divsd, sse2 aritmética escalar, sse double float
**Para recordar** El sufijo indica el tipo de valor. Las operaciones escalares SSE de esta ficha actualizan la parte baja del destino.

#### Sumar en simple y encadenar operaciones en doble

**Clave** `operar-xmm`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar una suma SS y otra SD, y continuar con multiplicación, resta y división.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    ldmxcsr [rel mxcsr]
    movss xmm0, [rel simple_a]
    addss xmm0, [rel simple_b]
    movd eax, xmm0
    cmp eax, 0x40700000
    jne .fallo
    movsd xmm0, [rel a]
    addsd xmm0, [rel b]
    movq rax, xmm0
    mov rdx, 0x400e000000000000
    cmp rax, rdx
    jne .fallo
    mulsd xmm0, [rel dos]
    subsd xmm0, [rel a]
    divsd xmm0, [rel dos]
    movq rax, xmm0
    mov rdx, 0x4008000000000000
    cmp rax, rdx
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
a: dq 1.5
b: dq 2.25
dos: dq 2.0
simple_a: dd 1.5
simple_b: dd 2.25
mxcsr: dd 0x1f80

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Ambas sumas dan 3.75. La secuencia en doble termina en 3.0. Estado 0.

### UCOMISS y UCOMISD

**Clave** `comparar-sse`
**Definición** UCOMISS compara dos valores binary32 y UCOMISD compara binary64. Un NaN silencioso hace que ZF, PF y CF valgan 1.
**Búsqueda** ucomiss ucomisd, nan unordered, jp jne flags, sse compare
**Para recordar** Evalúa PF antes de usar JE o un salto que asuma que los operandos están ordenados.
**Nota** Con una excepción de punto flotante sin enmascarar, los flags podrían conservarse. La receta carga el MXCSR predeterminado para este proceso.

#### Detectar NaN antes de interpretar ZF

**Clave** `nan-desordenado`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar unordered en las dos precisiones.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    ldmxcsr [rel mxcsr]
    movsd xmm0, [rel nan64]
    ucomisd xmm0, [rel finito64]
    jnp .fallo
    jnz .fallo
    jnc .fallo
    movss xmm0, [rel nan32]
    ucomiss xmm0, [rel finito32]
    jnp .fallo
    jnz .fallo
    jnc .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
nan64: dq 0x7ff8000000000000
finito64: dq 2.25
nan32: dd 0x7fc00000
finito32: dd 1.5
mxcsr: dd 0x1f80

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Las dos comparaciones producen PF=ZF=CF=1. Estado 0.

### Conversiones CVT

**Clave** `cvt`
**Definición** CVTSI2SD convierte un entero con signo a binary64. CVTSD2SI usa el modo de redondeo de MXCSR y CVTTSD2SI trunca hacia cero al convertir a entero.
**Búsqueda** cvt cvtsi2sd cvtsd2si cvttsd2si, truncar, redondear, entero sse
**Para recordar** Distingue el modo de redondeo y el rango del entero de destino antes de convertir.

#### Distinguir el redondeo de la truncación

**Clave** `redondear-y-truncar`
**Perfil** `nasm-linux-x64`
**Objetivo** Convertir −1.5 por dos caminos y volver a binary64.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    ldmxcsr [rel mxcsr]
    movsd xmm0, [rel dato]
    cvtsd2si eax, xmm0
    cvttsd2si edx, xmm0
    cmp eax, -2
    jne .fallo
    cmp edx, -1
    jne .fallo
    cvtsi2sd xmm1, edx
    movq rax, xmm1
    mov rdx, 0xbff0000000000000
    cmp rax, rdx
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
dato: dq -1.5
mxcsr: dd 0x1f80

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El redondeo al par produce −2, la truncación produce −1 y la conversión de vuelta obtiene −1.0. Estado 0.

### Tolerancia numérica

**Clave** `tolerancia`
**Definición** Una tolerancia expresa el error admisible. Cerca de cero conviene un margen absoluto. Para magnitudes que varían mucho se puede combinar un término absoluto con uno relativo.
**Búsqueda** comparar punto flotante, epsilon tolerancia, 0.1 + 0.2, error absoluto
**Para recordar** Mantén separado el caso NaN. Comprueba la política de tolerancias contra la escala de tus datos.

#### Aceptar la suma 0.1 + 0.2 dentro de un margen

**Clave** `comparar-con-epsilon`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar que el error absoluto respecto a 0.3 es menor o igual a 1e-12.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    ldmxcsr [rel mxcsr]
    movsd xmm0, [rel decimo]
    addsd xmm0, [rel dos_decimos]
    subsd xmm0, [rel referencia]
    movq rax, xmm0
    btr rax, 63
    movq xmm0, rax
    ucomisd xmm0, [rel epsilon]
    jp .fallo
    ja .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=8
decimo: dq 0.1
dos_decimos: dq 0.2
referencia: dq 0.3
epsilon: dq 1.0e-12
mxcsr: dd 0x1f80

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La diferencia absoluta cabe en 1e-12 y el estado es 0. Un error mayor que el margen o una comparación desordenada da estado 1.

## SIMD y capacidades

**Clave** `simd`

### Definición

**Clave** `definicion`
**Definición** SIMD aplica la misma operación a varios elementos de un registro. Cada instrucción define el tipo y el ancho de sus carriles.
**Búsqueda** simd, carriles, packed, suma vectorial, paddd, sse2
**Para recordar** Cuenta los elementos por registro y la cantidad válida en memoria.

#### Sumar cuatro carriles con SSE2

**Clave** `sumar-cuatro-carriles`
**Perfil** `nasm-linux-x64`
**Objetivo** Comparar cuatro resultados enteros de una operación empaquetada.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    movdqa xmm0, [rel a]
    paddd xmm0, [rel b]
    pcmpeqd xmm0, [rel esperado]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
a: dd 1, 2, 3, 4
b: dd 10, 20, 30, 40
esperado: dd 11, 22, 33, 44

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los cuatro resultados son [11, 22, 33, 44]. Estado 0.

### Escalar y empaquetado

**Clave** `escalar-vector`
**Definición** Una instrucción escalar opera sobre un elemento. Una empaquetada opera sobre varios carriles del mismo ancho.
**Búsqueda** escalar empaquetado, addsd addpd, simd carriles, sse2
**Para recordar** Comprueba cómo queda el resto del destino si combinas formas escalares con empaquetadas.

#### Comparar ADDSD con ADDPD

**Clave** `sumar-uno-o-dos-carriles`
**Perfil** `nasm-linux-x64`
**Objetivo** Sumar el carril bajo y luego sumar los dos carriles en una copia del registro inicial.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    movapd xmm0, [rel a]
    movapd xmm1, xmm0
    addsd xmm0, [rel b]
    pcmpeqd xmm0, [rel escalar]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    addpd xmm1, [rel b]
    pcmpeqd xmm1, [rel empaquetado]
    pmovmskb eax, xmm1
    cmp eax, 0xffff
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
a: dq 1.5, 10.0
b: dq 2.25, 5.0
escalar: dq 3.75, 10.0
empaquetado: dq 3.75, 15.0

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** ADDSD produce [3.75, 10.0]. ADDPD produce [3.75, 15.0]. Estado 0.

### CPUID

**Clave** `cpuid`
**Definición** CPUID devuelve información según la hoja seleccionada en EAX y, en algunas hojas, la subhoja seleccionada en ECX.
**Búsqueda** cpuid leaf hoja 1, sse2 bit 26, registros capacidades cpu
**Para recordar** Consulta primero la hoja 0 para conocer la hoja básica máxima. CPUID escribe EAX, EBX, ECX y EDX.

#### Consultar el bit de SSE2

**Clave** `consultar-sse2`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer CPUID.1:EDX[26] tras comprobar que existe la hoja 1.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    xor eax, eax
    cpuid
    cmp eax, 1
    jb .ausente
    mov eax, 1
    cpuid
    bt edx, 26
    jnc .ausente
    xor edi, edi
    jmp .salir
.ausente:
    mov edi, 77
.salir:
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El estado es 0 cuando CPUID anuncia SSE2, habitual en Linux x86-64. El estado 77 señala que la hoja o el bit faltan.

### MOVDQU y MOVDQA

**Clave** `movdqu-movdqa`
**Definición** Ambas instrucciones transfieren 16 bytes. MOVDQA requiere alineación a 16 bytes para su operando de memoria. MOVDQU admite una dirección desalineada.
**Búsqueda** movdqu movdqa, simd alineación 16 bytes, unaligned vector load
**Para recordar** La dirección debe apuntar a 16 bytes accesibles con cualquiera de las dos instrucciones.

#### Leer un bloque alineado y otro desalineado

**Clave** `cargar-dos-bloques`
**Perfil** `nasm-linux-x64`
**Objetivo** Cargar el mismo contenido en dos direcciones con distinto alineamiento.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    lea rax, [rel alineado]
    test rax, 15
    jnz .fallo
    lea rdx, [rel desalineado]
    test rdx, 15
    jz .fallo
    movdqa xmm0, [rax]
    movdqu xmm1, [rdx]
    pcmpeqd xmm0, xmm1
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
alineado: dd 1, 2, 3, 4
relleno: db 0
desalineado: dd 1, 2, 3, 4

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Las dos cargas producen [1, 2, 3, 4]. El primer puntero es múltiplo de 16 y el segundo queda a 17 bytes del primero. Estado 0.

### PADDD

**Clave** `paddd`
**Definición** PADDD suma dwords empaquetados de forma independiente. Cada resultado se conserva módulo 2³² y el acarreo de un carril queda fuera del siguiente.
**Búsqueda** paddd asm, dword carriles wraparound, overflow simd sse2
**Para recordar** Para comprobar un desbordamiento por carril, revisa los datos resultantes.

#### Observar el desbordamiento en un solo carril

**Clave** `sumar-con-desbordamiento`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar negativos, wraparound y ausencia de acarreo entre carriles.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    movdqa xmm0, [rel a]
    paddd xmm0, [rel b]
    pcmpeqd xmm0, [rel esperado]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
a: dd 1, -7, 2147483647, -1
b: dd 8, 10, 1, 1
esperado: dd 9, 3, 0x80000000, 0

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El resultado interpretado como int32 es [9, 3, −2147483648, 0]. Estado 0.

### PAND, POR y PXOR

**Clave** `logica-simd`
**Definición** Las operaciones lógicas empaquetadas combinan los bits correspondientes en todo el registro. El significado por carril depende del patrón que se use como máscara.
**Búsqueda** pand por pxor sse2, vector máscara, lógica packed
**Para recordar** Construye una máscara con los bits que quieres conservar, activar o invertir.

#### Aplicar tres máscaras a cuatro dwords

**Clave** `aplicar-mascaras`
**Perfil** `nasm-linux-x64`
**Objetivo** Conservar el byte bajo, activar el bit 8 e invertir el bit 4.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    movdqa xmm0, [rel dato]
    pand xmm0, [rel conservar]
    por xmm0, [rel activar]
    pxor xmm0, [rel invertir]
    pcmpeqd xmm0, [rel esperado]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
dato: dd 0x12345678, 0x11, 0xff, 0
conservar: times 4 dd 0xff
activar: times 4 dd 0x100
invertir: times 4 dd 0x10
esperado: dd 0x168, 0x101, 0x1ef, 0x110

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El resultado empaquetado es [0x168, 0x101, 0x1ef, 0x110]. Estado 0.

### AVX y AVX2

**Clave** `avx-avx2`
**Definición** AVX amplía el cálculo flotante vectorial y permite usar YMM. AVX2 añade operaciones enteras empaquetadas de 256 bits. La capacidad de ejecutar ambas depende de CPU y sistema operativo.
**Búsqueda** avx avx2, vpaddd ymm, cpuid hoja 7 ebx 5, osxsave, fallback sse2
**Para recordar** Comprueba AVX y XCR0 antes de consultar el bit AVX2 de la hoja 7. Mantén una ruta compatible.
**Nota** La rama SSE2 calcula los mismos ocho dwords en dos bloques. VZEROUPPER se ejecuta tras usar YMM y antes de volver al código SSE.

#### Despachar la misma suma a AVX2 o SSE2

**Clave** `despachar-avx2-o-sse2`
**Perfil** `nasm-linux-x64`
**Objetivo** Sumar ocho enteros y comprobar el mismo vector aun cuando AVX2 no esté disponible.
**Archivo** `main.asm`

```nasm
bits 64
AVX_REQUISITOS equ (1 << 27) | (1 << 28)

global _start
section .text
_start:
    xor eax, eax
    cpuid
    mov r8d, eax
    cmp r8d, 1
    jb .alternativa
    mov eax, 1
    cpuid
    and ecx, AVX_REQUISITOS
    cmp ecx, AVX_REQUISITOS
    jne .alternativa
    xor ecx, ecx
    xgetbv
    and eax, 6
    cmp eax, 6
    jne .alternativa
    cmp r8d, 7
    jb .alternativa
    mov eax, 7
    xor ecx, ecx
    cpuid
    bt ebx, 5
    jnc .alternativa
    vmovdqu ymm0, [rel a]
    vpaddd ymm0, ymm0, [rel b]
    vmovdqu [rel resultado], ymm0
    vzeroupper
    xor edi, edi
    jmp .verificar
.alternativa:
    movdqa xmm0, [rel a]
    paddd xmm0, [rel b]
    movdqa [rel resultado], xmm0
    movdqa xmm0, [rel a + 16]
    paddd xmm0, [rel b + 16]
    movdqa [rel resultado + 16], xmm0
    mov edi, 77
.verificar:
    movdqu xmm0, [rel resultado]
    pcmpeqd xmm0, [rel esperado]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    movdqu xmm0, [rel resultado + 16]
    pcmpeqd xmm0, [rel esperado + 16]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
a: dd 1, 2, 3, 4, 5, 6, 7, 8
b: dd 10, 20, 30, 40, 50, 60, 70, 80
esperado: dd 11, 22, 33, 44, 55, 66, 77, 88

section .bss align=16
resultado: resd 8

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Los resultados son [11, 22, 33, 44, 55, 66, 77, 88]. AVX2 verificado da estado 0. La alternativa SSE2 verificada da estado 77. Un resultado incorrecto da estado 1.

### XGETBV y requisitos del SO

**Clave** `xgetbv`
**Definición** XGETBV con ECX=0 lee XCR0. Para usar YMM, el sistema tiene que gestionar el estado de XMM y YMM, señalados por los bits 1 y 2.
**Búsqueda** xgetbv xcr0, estado xmm ymm, osxsave bit 27, avx bit 28
**Para recordar** Comprueba OSXSAVE antes de ejecutar XGETBV y ambos bits de XCR0 antes de ejecutar una instrucción AVX.
**Nota** La comprobación de AVX2 añade una consulta a CPUID.7.0:EBX[5]. La receta de esta ficha usa solo AVX.
**Ver también** `simd/cpuid`, `simd/avx-avx2`

#### Duplicar ocho floats cuando AVX está disponible

**Clave** `verificar-xcr0`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar CPU y sistema operativo antes de duplicar un vector de floats con AVX.
**Archivo** `main.asm`

```nasm
bits 64
AVX_REQUISITOS equ (1 << 27) | (1 << 28)

global _start
section .text
_start:
    xor eax, eax
    cpuid
    cmp eax, 1
    jb .alternativa
    mov eax, 1
    cpuid
    and ecx, AVX_REQUISITOS
    cmp ecx, AVX_REQUISITOS
    jne .alternativa
    xor ecx, ecx
    xgetbv
    and eax, 6
    cmp eax, 6
    jne .alternativa
    vmovups ymm0, [rel datos]
    vaddps ymm0, ymm0, ymm0
    vmovups [rel resultado], ymm0
    vzeroupper
    movdqu xmm0, [rel resultado]
    pcmpeqd xmm0, [rel esperado]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    movdqu xmm0, [rel resultado + 16]
    pcmpeqd xmm0, [rel esperado + 16]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    xor edi, edi
    jmp .salir
.alternativa:
    mov edi, 77
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
datos: dd 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0
esperado: dd 2.0, 4.0, 6.0, 8.0, 10.0, 12.0, 14.0, 16.0

section .bss align=16
resultado: resd 8

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** Cuando la ruta AVX está habilitada se obtienen [2.0, 4.0, 6.0, 8.0, 10.0, 12.0, 14.0, 16.0] y el estado es 0. Si faltan capacidades, estado 77. Un resultado incorrecto da 1.

### Colas y alineación

**Clave** `colas`
**Definición** Un recorrido procesa bloques que caben completos. Los elementos restantes forman una cola y pueden procesarse individualmente.
**Búsqueda** cola simd, vector tail, límites, n=0, SSE2 escalar
**Para recordar** Comprueba el número de elementos restantes antes de cada carga de bloque.
**Nota** La rutina suma int32 módulo 2³². Para n>0 las tres regiones deben ser válidas y el destino debe estar separado de las entradas.

#### Sumar seis elementos y proteger los límites

**Clave** `bloques-y-cola`
**Perfil** `nasm-linux-x64`
**Objetivo** Procesar cuatro carriles empaquetados y dos elementos de la cola. Verificar también n=0 con punteros nulos.
**Archivo** `main.asm`

```nasm
bits 64

global _start
section .text
_start:
    lea rdi, [rel salida]
    lea rsi, [rel a]
    lea rdx, [rel b]
    mov ecx, 6
    call sumar
    movdqu xmm0, [rel salida]
    pcmpeqd xmm0, [rel esperado]
    pmovmskb eax, xmm0
    cmp eax, 0xffff
    jne .fallo
    cmp dword [rel salida + 16], 55
    jne .fallo
    cmp dword [rel salida + 20], 66
    jne .fallo
    cmp dword [rel antes], 0xc0febabe
    jne .fallo
    cmp dword [rel despues], 0xc0febabe
    jne .fallo
    xor edi, edi
    xor esi, esi
    xor edx, edx
    xor ecx, ecx
    call sumar
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

; SysV AMD64: rdi=destino, rsi=a, rdx=b, ecx=n.
sumar:
    cmp ecx, 4
    jb .cola
    movdqu xmm0, [rsi]
    movdqu xmm1, [rdx]
    paddd xmm0, xmm1
    movdqu [rdi], xmm0
    add rsi, 16
    add rdx, 16
    add rdi, 16
    sub ecx, 4
    jmp sumar
.cola:
    test ecx, ecx
    jz .fin
    mov eax, [rsi]
    add eax, [rdx]
    mov [rdi], eax
    add rsi, 4
    add rdx, 4
    add rdi, 4
    dec ecx
    jmp .cola
.fin:
    ret

section .rodata align=16
esperado: dd 11, 22, 33, 44
a: dd 1, 2, 3, 4, 5, 6
b: dd 10, 20, 30, 40, 50, 60

section .data align=16
antes: dd 0xc0febabe
salida: times 6 dd 0
despues: dd 0xc0febabe

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** La salida es [11, 22, 33, 44, 55, 66]. Los marcadores contiguos conservan su valor y la llamada de longitud cero retorna sin acceder a memoria. Estado 0.

## Dialectos y plataformas

**Clave** `dialectos`

### Definición

**Clave** `definicion`
**Definición** Un dialecto define cómo se escriben instrucciones, operandos y directivas. El formato de objeto organiza las secciones y símbolos, y la ABI define cómo participa el programa en su entorno.
**Búsqueda** dialectos ensamblador, nasm gas masm, plataforma, formato objeto, abi
**Para recordar** Identifica ensamblador, formato, ABI y sistema operativo al portar una receta.

#### Elegir ensamblador y formato para Linux

**Clave** `salir-desde-linux`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar y enlazar un ELF64 con NASM.
**Archivo** `main.asm`

```nasm
bits 64
global _start
section .text
_start:
    mov edi, 7
    add edi, 5
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  readelf -h main &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** El perfil es Linux x86-64. El comando readelf muestra ELF64 y el programa termina con estado 12.

### NASM frente a GAS Intel

**Clave** `nasm-gas`
**Definición** NASM usa el orden destino, fuente. GNU as puede adoptar el mismo orden con .intel_syntax noprefix, con sus propias directivas de secciones y símbolos.
**Búsqueda** nasm gas intel, .intel_syntax noprefix, GNU as, comparar bytes
**Para recordar** Porta las directivas y las formas de direccionamiento además de la instrucción.

#### Cotejar los bytes de NASM y GAS Intel

**Clave** `cotejar-mismo-codigo`
**Perfil** `nasm-linux-x64`
**Objetivo** Ensamblar el mismo cálculo con dos dialectos y comparar las secciones .text.
**Archivo** `main.asm`
**Requisitos adicionales** GNU as, objcopy y cmp

```nasm
bits 64
global _start
section .text
_start:
    mov edi, 7
    add edi, 5
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```asm intel.s
.intel_syntax noprefix
.global _start
.text
_start:
    mov edi, 7
    add edi, 5
    mov eax, 60
    syscall

.section .note.GNU-stack,"",@progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  as --64 intel.s -o gas.o &&
  objcopy -O binary -j .text main.o nasm.bin &&
  objcopy -O binary -j .text gas.o gas.bin &&
  cmp nasm.bin gas.bin &&
  ld -m elf_x86_64 -o nasm main.o &&
  ld -m elf_x86_64 -o gas gas.o
./nasm; printf 'Estado NASM: %s\n' "$?"
./gas; printf 'Estado GAS: %s\n' "$?"
```

**Tipo de resultado** `estado`
**Resultado esperado** cmp confirma que los bytes de .text coinciden en este ejemplo. Ambos ELF terminan con estado 12.

### Sintaxis AT&T

**Clave** `att`
**Definición** AT&T suele escribir fuente antes de destino, usa % ante registros y $ ante valores inmediatos. Los sufijos b, w, l y q indican ancho.
**Búsqueda** at&t sintaxis att, gas %registro $inmediato, movl addl, orden de operandos
**Para recordar** Lee primero el tamaño y luego el orden de operandos. Comprueba el resultado con un desensamblado.

#### Escribir el mismo cálculo en AT&T

**Clave** `cotejar-fuente-destino`
**Perfil** `gas-linux-x64`
**Objetivo** Ensamblar MOV y ADD de 32 bits con sufijo l.
**Archivo** `main.s`

```asm
.att_syntax prefix
.global _start
.text
_start:
    movl $7, %edi
    addl $5, %edi
    movl $60, %eax
    syscall

.section .note.GNU-stack,"",@progbits
```

```bash
as --64 main.s -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** EDI contiene 12. El programa termina con estado 12 igual que su equivalente en Intel.

### MASM

**Clave** `masm`
**Definición** MASM es el ensamblador de Microsoft. Para x64 se usa ml64. PROC y ENDP delimitan procedimientos, y PUBLIC hace que el símbolo esté disponible para el enlace.
**Búsqueda** masm ml64, proc endp, public, coff win64, assembler microsoft
**Para recordar** Usa un Developer Command Prompt x64 y la ABI acordada con el llamador.

#### Inspeccionar un procedimiento COFF

**Clave** `ensamblar-procedimiento`
**Perfil** `masm-windows-x64`
**Objetivo** Crear un objeto de 64 bits y comprobar su símbolo.
**Archivo** `main.asm`

```asm
OPTION CASEMAP:NONE
.code
PUBLIC sumar_dos
sumar_dos PROC
    mov eax, ecx
    add eax, edx
    ret
sumar_dos ENDP
END
```

```batch
ml64 /nologo /c /Fo modulo.obj main.asm && dumpbin /headers /symbols modulo.obj
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** modulo.obj es un objeto COFF AMD64 con el símbolo sumar_dos. La receta inspecciona el objeto.

### ELF, PE/COFF y Mach-O

**Clave** `formatos`
**Definición** ELF, COFF y Mach-O definen disposiciones diferentes para secciones, símbolos y reubicaciones. Windows usa objetos COFF y ejecutables PE. Linux usa ELF y macOS usa Mach-O.
**Búsqueda** elf64 win64 macho64, elf pe coff mach-o, objeto ejecutable, nasm -f
**Para recordar** Elige el formato para el enlazador y la plataforma. La arquitectura x86-64 puede ser la misma en los tres.

#### Emitir tres objetos desde la misma fuente

**Clave** `inspeccionar-cabeceras`
**Perfil** `nasm-x64-objetos`
**Objetivo** Identificar el formato de cada objeto con file.
**Archivo** `main.asm`
**Requisitos adicionales** file

```nasm
bits 64
global muestra
section .text
muestra:
    mov eax, 12
    ret
```

```bash
nasm -f elf64 main.asm -o muestra-elf.o &&
  nasm -f win64 main.asm -o muestra-coff.obj &&
  nasm -f macho64 main.asm -o muestra-macho.o &&
  file muestra-elf.o muestra-coff.obj muestra-macho.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** file distingue un objeto ELF64, un objeto COFF AMD64 y un objeto Mach-O x86-64. Cada archivo contiene la misma función.

### Windows x64

**Clave** `windows`
**Definición** Windows x64 usa la ABI Microsoft y carga ejecutables PE32+. Las rutinas con marco describen su prólogo para que el sistema pueda deshacer la pila durante el manejo de excepciones.
**Búsqueda** windows x64 masm, pe32+, proc frame, allocstack, endprolog, unwind
**Para recordar** Una función no hoja reserva los 32 bytes de argumentos más el ajuste de alineación antes de CALL.
**Nota** PROC FRAME y .ALLOCSTACK describen el prólogo en el objeto. El epílogo deshace exactamente su reserva.

#### Llamar a una función C desde MASM

**Clave** `enlazar-desde-c`
**Perfil** `masm-windows-x64`
**Objetivo** Comprobar una llamada con marco y signos de unwind.
**Archivo** `main.asm`
**Archivo C** `main.c`

```asm
OPTION CASEMAP:NONE
EXTERN doblar:PROC
.code
PUBLIC operar
operar PROC FRAME
    sub rsp, 40
    .allocstack 40
    .endprolog
    call doblar
    add rsp, 40
    ret
operar ENDP
END
```

```c
extern int operar(int entrada);

int doblar(int entrada) {
    return entrada + entrada;
}

int main(void) {
    return operar(6) == 12 ? 0 : 1;
}
```

```batch
ml64 /nologo /c /Fo modulo.obj main.asm && cl /nologo /W4 /O2 /Fe:main.exe main.c modulo.obj && main.exe
```

**Tipo de resultado** `estado`
**Resultado esperado** doblar recibe 6 y devuelve 12. El comprobador C termina con estado 0. El objeto contiene .pdata y .xdata para describir el marco.

### Linux i386 y compatibilidad

**Clave** `linux-i386`
**Definición** Un ejecutable i386 usa ELF32 y la convención de llamadas y syscalls de 32 bits. Un kernel Linux x86-64 requiere soporte IA-32 para cargarlo.
**Búsqueda** linux i386, elf32, int 0x80, ia32 compat, r8d registro fuera del perfil
**Para recordar** Confirma que el archivo es ELF32 y que tu kernel o emulador admite IA-32.

#### Ejecutar un ELF32 en un entorno compatible

**Clave** `probar-elf32`
**Perfil** `nasm-linux-i386`
**Objetivo** Usar la syscall exit de i386 y verificar el formato.
**Archivo** `main.asm`

```nasm
bits 32
global _start
section .text
_start:
    mov eax, 1
    mov ebx, 12
    int 0x80

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf32 main.asm -o main.o &&
  ld -m elf_i386 -o main main.o &&
  readelf -h main &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** readelf muestra ELF32 e Intel 80386. En un entorno Linux compatible la salida es estado 12.

#### Ver un registro fuera del perfil i386

**Clave** `rechazar-r8d`
**Perfil** `nasm-linux-i386`
**Objetivo** Identificar un diagnóstico real antes del enlace.
**Archivo** `main.asm`

```nasm
bits 32
section .text
    mov r8d, 1
```

```bash
nasm -f elf32 main.asm -o main.o
```

**Tipo de resultado** `error-ensamblado`
**Resultado esperado** NASM rechaza R8D bajo BITS 32 en la línea 3. Ese registro se codifica en modo de 64 bits.

## Sistema y diagnóstico avanzado

**Clave** `sistema`

### Definición

**Clave** `definicion`
**Definición** El procesador distingue niveles de privilegio. Un proceso Linux usa la ABI de llamadas al sistema para solicitar un servicio del kernel.
**Búsqueda** modo usuario kernel, privilegios cpl, syscall getpid, linux x86-64
**Para recordar** Consulta el número de llamada y sus registros para la ABI que estás usando.

#### Pedir el PID al kernel

**Clave** `consultar-el-proceso`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar que la llamada getpid devuelve un entero positivo en Linux x86-64.
**Archivo** `main.asm`

```nasm
bits 64
global _start
section .text
_start:
    mov eax, 39
    syscall
    test eax, eax
    jle .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** GETPID devuelve un PID positivo. El valor depende del proceso. Estado 0.

### Excepciones e interrupciones

**Clave** `excepciones`
**Definición** Una excepción es síncrona a una instrucción. Una interrupción externa puede llegar entre instrucciones. Un trap permite que el estado guardado apunte después de la instrucción que lo provocó.
**Búsqueda** excepciones x86, fault trap abort, breakpoint int3 sigtrap, interrupciones
**Para recordar** Comprueba la señal del proceso y la posición de RIP según el tipo de excepción.

#### Observar un trap con INT3

**Clave** `marcar-con-int3`
**Perfil** `nasm-linux-x64`
**Objetivo** Detener el proceso de prueba en GDB al llegar a un punto de ruptura escrito en ASM.
**Archivo** `main.asm`
**Requisitos adicionales** GDB

```nasm
bits 64
global _start
section .text
_start:
    int3
    xor edi, edi
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex run -ex 'x/i $pc - 1' -ex 'x/i $pc' ./main
```

**Tipo de resultado** `error-ejecucion`
**Resultado esperado** Linux produce SIGTRAP. GDB se detiene después del INT3 y la siguiente instrucción es XOR.

### INT e IRET

**Clave** `int-iret`
**Definición** INT solicita la entrada por un vector de la tabla de interrupciones, sujeto a los permisos de la puerta. IRETQ restaura el contexto de retorno de una interrupción en modo de 64 bits.
**Búsqueda** int iret iretq, idt puerta interrupciones, contexto retorno, int 0x80
**Para recordar** IRETQ consume un marco con el contexto adecuado. Para estudiar la codificación, basta un objeto y un desensamblador.
**Nota** Linux i386 usa INT 0x80 como entrada de su ABI de syscalls. En esta ficha solo se inspeccionan las instrucciones por separado.
**Ver también** `entrada-salida/int-80`

#### Inspeccionar INT e IRETQ en un objeto

**Clave** `ver-dos-codificaciones`
**Perfil** `nasm-x64-objetos`
**Objetivo** Distinguir la instrucción que selecciona un vector de la que restaura el retorno.
**Archivo** `main.asm`
**Requisitos adicionales** GNU objdump

```nasm
bits 64
global muestra_int, muestra_iret
section .text
muestra_int:
    int 0x80
muestra_iret:
    iretq
```

```bash
nasm -f elf64 main.asm -o main.o && objdump -d -M intel main.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** objdump muestra INT 0x80 como cd 80 e IRETQ como 48 cf. El objeto se inspecciona sin enlazar.

### IN y OUT

**Clave** `in-out`
**Definición** IN lee un puerto de E/S y OUT escribe en un puerto. En modo protegido o largo, IOPL y los permisos de E/S de la tarea condicionan el acceso.
**Búsqueda** in out x86, puertos e/s, iopl, permisos, objdump
**Para recordar** El acceso depende de los permisos del sistema. Para reconocer los operandos, inspecciona el objeto.
**Nota** La receta no asigna una dirección de puerto ni ejecuta E/S. Linux ofrece interfaces de usuario a través de sus controladores.

#### Inspeccionar las instrucciones de puerto

**Clave** `inspeccionar-puertos`
**Perfil** `nasm-x64-objetos`
**Objetivo** Ver las direcciones del flujo de datos con AL y el puerto indicado por DX.
**Archivo** `main.asm`
**Requisitos adicionales** GNU objdump

```nasm
bits 64
global muestra_in, muestra_out
section .text
muestra_in:
    in al, dx
muestra_out:
    out dx, al
```

```bash
nasm -f elf64 main.asm -o main.o && objdump -d -M intel main.o
```

**Tipo de resultado** `inspeccion`
**Resultado esperado** objdump muestra IN AL,DX con opcode ec y OUT DX,AL con opcode ee. Solo se inspecciona el objeto.

### NOP y UD2

**Clave** `nop-ud2`
**Definición** NOP ocupa bytes y avanza el flujo sin cambiar los registros de datos. UD2 genera deliberadamente la excepción de instrucción inválida.
**Búsqueda** nop ud2 x86, sigill, instrucción inválida, 0f 0b
**Para recordar** UD2 sirve como marca explícita de un camino inválido y detiene este programa de prueba.

#### Detenerse en UD2 después de un NOP

**Clave** `detener-en-ud2`
**Perfil** `nasm-linux-x64`
**Objetivo** Localizar en GDB la instrucción que produce SIGILL.
**Archivo** `main.asm`
**Requisitos adicionales** GDB

```nasm
bits 64
global _start
section .text
_start:
    nop
    ud2

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex run -ex 'x/i $pc' ./main
```

**Tipo de resultado** `error-ejecucion`
**Resultado esperado** NOP se ejecuta y UD2 produce SIGILL en Linux. RIP señala la instrucción UD2.

### Segmentación y paginación

**Clave** `memoria-virtual`
**Definición** En modo de 64 bits la paginación traduce direcciones lineales y aplica permisos. Las bases de FS y GS conservan usos especiales de segmentación.
**Búsqueda** paginación x86-64, memoria virtual, elf segmentos load, permisos rw rx, fs gs
**Para recordar** Lee los encabezados de programa para conocer los permisos de carga solicitados por este ELF.
**Nota** Cada sistema gestiona sus tablas de páginas. Los segmentos LOAD del ELF describen el mapeo inicial del programa.

#### Cotejar segmentos de código y datos

**Clave** `inspeccionar-segmentos`
**Perfil** `nasm-linux-x64`
**Objetivo** Leer un dato propio e inspeccionar con readelf los permisos del ejecutable.
**Archivo** `main.asm`
**Requisitos adicionales** GNU readelf

```nasm
bits 64
global _start
section .text
_start:
    cmp dword [rel dato], 42
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .data
dato: dd 42

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  readelf -lW main &&
  { ./main; printf 'Estado: %s\n' "$?"; }
```

**Tipo de resultado** `estado`
**Resultado esperado** readelf muestra un segmento ejecutable para el código y otro escribible para los datos. El programa termina con estado 0.

### Depuración de fallos

**Clave** `fallos`
**Definición** Un fallo de acceso detiene el programa en la instrucción que usó una dirección inválida. GDB permite identificar el operando y el valor del puntero.
**Búsqueda** gdb sigsegv, fallo acceso, puntero nulo, depuración asm linux
**Para recordar** Reproduce el fallo con un ejemplo pequeño y examina el puntero antes de corregir la carga.

#### Localizar una carga desde un puntero nulo

**Clave** `detectar-acceso-nulo`
**Perfil** `nasm-linux-x64`
**Objetivo** Observar una lectura inválida deliberada en el proceso de prueba.
**Archivo** `main.asm`
**Requisitos adicionales** GDB, Linux con página cero sin mapear

```nasm
bits 64
global _start
section .text
_start:
    xor eax, eax
    mov edx, [rax]
    xor edi, edi
    mov eax, 60
    syscall

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  gdb -q -nx -batch -ex 'set disable-randomization off' -ex run -ex 'x/i $pc' -ex 'info registers rax' ./main
```

**Tipo de resultado** `error-ejecucion`
**Resultado esperado** En un Linux con la página cero sin mapear, GDB se detiene con SIGSEGV en MOV EDX,[RAX]. RAX vale 0.

### Medición y optimización

**Clave** `optimizacion`
**Definición** Una comparación de rendimiento usa entradas equivalentes, verifica el resultado y repite la medición para reducir el ruido.
**Búsqueda** perf stat, medición asm, rendimiento ciclos instrucciones, desenrollado bucle
**Para recordar** Comprueba primero que ambos recorridos devuelvan el mismo resultado. Registra máquina, comandos y repeticiones.

#### Comparar un recorrido escalar con otro por bloques

**Clave** `comparar-recorridos`
**Perfil** `nasm-linux-x64`
**Objetivo** Sumar la misma matriz 512 veces por cada ruta y comprobar el resultado.
**Archivo** `main.asm`
**Requisitos adicionales** perf opcional y permiso para leer los contadores elegidos

```nasm
bits 64
global _start
section .text
_start:
    mov r8d, 512
    lea rsi, [rel datos]
    cmp qword [rsp], 2
    jb .escalar
    mov rax, [rsp + 16]
    cmp byte [rax], 'b'
    je .bloques
.escalar:
    xor eax, eax
    xor ecx, ecx
.siguiente:
    add eax, [rsi + 4*rcx]
    inc ecx
    cmp ecx, 1024
    jb .siguiente
    cmp eax, 2560
    jne .fallo
    dec r8d
    jnz .escalar
    jmp .listo
.bloques:
    xor eax, eax
    xor ecx, ecx
.siguiente_bloque:
    add eax, [rsi + 4*rcx]
    add eax, [rsi + 4*rcx + 4]
    add eax, [rsi + 4*rcx + 8]
    add eax, [rsi + 4*rcx + 12]
    add ecx, 4
    cmp ecx, 1024
    jb .siguiente_bloque
    cmp eax, 2560
    jne .fallo
    dec r8d
    jnz .bloques
.listo:
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

section .rodata align=16
datos: times 256 dd 1, 2, 3, 4

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main escalar &&
  ./main bloques
# Medición opcional en Linux con perf habilitado:
perf stat -r 5 -e cycles,instructions ./main escalar
perf stat -r 5 -e cycles,instructions ./main bloques
```

**Tipo de resultado** `estado`
**Resultado esperado** Cada iteración suma 2560 en ambos recorridos. Los dos comandos terminan con estado 0. Las mediciones dependen de la máquina.

## Ejercicios integradores

**Clave** `ejercicios`

### Definición

**Clave** `definicion`
**Definición** Un ejercicio integrador combina procesamiento de datos, llamadas entre funciones y comprobaciones de resultados.
**Búsqueda** ejercicio integrador asm, caso vacío, fixture, vector, confirmar resultado
**Para recordar** Fija primero los resultados para las entradas normales y de frontera.

#### Probar conteo normal y vacío en un programa

**Clave** `comprobar-contrato`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar tres positivos, luego invocar la rutina con longitud cero y puntero nulo.
**Archivo** `main.asm`

```nasm
bits 64
default rel
global _start

section .text
_start:
    lea rdi, [rel datos]
    mov esi, 6
    call contar_positivos
    cmp eax, 3
    jne .fallo
    xor edi, edi
    xor esi, esi
    call contar_positivos
    test eax, eax
    jne .fallo
    xor edi, edi
    jmp .salir
.fallo:
    mov edi, 1
.salir:
    mov eax, 60
    syscall

contar_positivos:
    xor eax, eax
    test rsi, rsi
    jz .fin
.siguiente:
    xor ecx, ecx
    cmp dword [rdi], 0
    setg cl
    add eax, ecx
    add rdi, 4
    dec rsi
    jnz .siguiente
.fin:
    ret

section .rodata
datos: dd -7, 0, 12, -3, 12, 5

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** El primer llamado devuelve 3 y el segundo devuelve 0 sin leer el puntero nulo. Estado 0.

### Estadísticas de un vector

**Clave** `estadisticas`
**Definición** El recorrido obtiene cantidad, suma de 64 bits, mínimo y máximo a partir de enteros con signo de 32 bits.
**Búsqueda** estadísticas de un vector asm, n=6 sum=19, vector vacío min NA, suma int64, sysv
**Para recordar** Comprueba la longitud antes de cargar el primer elemento. Usa 64 bits para acumular la suma.
**Nota** La rutina requiere que la suma matemática quepa en int64. Un conteo de cero hace que mínimo y máximo estén ausentes del informe.
**Ver también** `estructuras/recorrido`, `entrada-salida/write`, `ejercicios/comparacion`

#### Generar el informe en Linux x86-64

**Clave** `informe-elf64`
**Perfil** `nasm-linux-x64`
**Objetivo** Recorrer el vector, formatear sus estadísticas en decimal y escribir una línea completa.
**Archivo** `main.asm`

```nasm
bits 64
default rel
global _start

%macro copiar 2
    lea rsi, [rel %1]
    mov ecx, %2
    rep movsb
%endmacro

%ifndef CASO
%define CASO 0
%endif

section .rodata align=8
datos:
%if CASO = 0
    dd -7, 0, 12, -3, 12, 5
%elif CASO = 1
    ; Vector vacío.
%elif CASO = 2
    dd -3
%elif CASO = 3
    dd 4, 4, 4
%elif CASO = 4
    dd -2147483648, 2147483647, 2147483647
%elif CASO = 5
    dd 2147483647, 1
%else
    %error CASO debe estar entre 0 y 5
%endif
cantidad equ ($ - datos) / 4
texto_n:     db 'n='
texto_suma:  db ' sum='
texto_min:   db ' min='
texto_max:   db ' max='
texto_na:    db 'NA'
texto_fin:   db 10

section .bss align=8
resultado: resb 24
informe: resb 96
digitos: resb 20

section .text
_start:
    cld
%if CASO = 1
    xor edi, edi
%else
    lea rdi, [rel datos]
%endif
    mov esi, cantidad
    lea rdx, [rel resultado]
    call obtener_estadisticas
    lea rdi, [rel informe]
    copiar texto_n, 2
    mov rax, [rel resultado]
    call decimal
    copiar texto_suma, 5
    mov rax, [rel resultado + 8]
    call decimal
    copiar texto_min, 5
    cmp qword [rel resultado], 0
    je .ausentes
    movsxd rax, dword [rel resultado + 16]
    call decimal
    copiar texto_max, 5
    movsxd rax, dword [rel resultado + 20]
    call decimal
    jmp .escribir
.ausentes:
    copiar texto_na, 2
    copiar texto_max, 5
    copiar texto_na, 2
.escribir:
    copiar texto_fin, 1
    lea rsi, [rel informe]
    mov rdx, rdi
    sub rdx, rsi
    mov edi, 1
    call escribir_todo
    mov edi, eax
    mov eax, 60
    syscall

; SysV x64: RDI=datos, RSI=cantidad, RDX=resultado.
; Estructura: n en 0, suma en 8, mínimo en 16 y máximo en 20.
obtener_estadisticas:
    mov [rdx], rsi
    xor eax, eax
    test rsi, rsi
    jz .vacio
    mov r9d, [rdi]
    mov r10d, r9d
.siguiente:
    movsxd r8, dword [rdi]
    add rax, r8
    cmp r8d, r9d
    cmovl r9d, r8d
    cmp r8d, r10d
    cmovg r10d, r8d
    add rdi, 4
    dec rsi
    jnz .siguiente
    mov [rdx + 8], rax
    mov [rdx + 16], r9d
    mov [rdx + 20], r10d
    ret
.vacio:
    mov [rdx + 8], rax
    mov [rdx + 16], rax
    ret

; RAX=valor con signo, RDI=cursor del informe. Avanza RDI.
decimal:
    test rax, rax
    jns .magnitud
    mov byte [rdi], '-'
    inc rdi
    neg rax                     ; La magnitud se interpreta sin signo.
.magnitud:
    lea rsi, [rel digitos + 20]
    mov r8d, 10
.dividir:
    xor edx, edx
    div r8
    add dl, '0'
    dec rsi
    mov [rsi], dl
    test rax, rax
    jnz .dividir
    lea rcx, [rel digitos + 20]
    sub rcx, rsi
    rep movsb
    ret

; EDI=descriptor, RSI=datos, RDX=longitud. EAX devuelve 0 o 1.
escribir_todo:
.reintentar:
    mov eax, 1
    syscall
    cmp rax, -4
    je .reintentar
    test rax, rax
    jle .error
    add rsi, rax
    sub rdx, rax
    jne .reintentar
    xor eax, eax
    ret
.error:
    mov eax, 1
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o && ./main
nasm -DCASO=1 -f elf64 main.asm -o vacio.o &&
  ld -m elf_x86_64 -o vacio vacio.o && ./vacio
# Para probar los otros datos, sustituye -DCASO=1 por -DCASO=2, 3, 4 o 5.
```

**Tipo de resultado** `salida`
**Resultado esperado** En el caso 0 se imprime `n=6 sum=19 min=-7 max=12`. En el caso 1 se imprime `n=0 sum=0 min=NA max=NA`. Cada informe termina con un salto de línea y el estado es 0. CASO=2 usa un solo negativo. CASO=3 usa duplicados. CASO=4 usa los extremos de int32. CASO=5 comprueba la suma de 2147483648.

#### Validar la estructura de estadísticas desde C

**Clave** `estadisticas-desde-c`
**Perfil** `nasm-linux-x64`
**Objetivo** Llamar a la misma rutina con SysV y comprobar que escribe la estructura C en los offsets esperados.
**Archivo** `main.asm`
**Paquete** `estadisticas-c-asm.zip`
**Requisitos adicionales** GCC x86-64. El ejemplo aporta su propio punto de entrada ELF

```nasm
bits 64
default rel
extern main
global _start, obtener_estadisticas

section .text
_start:
    call main
    mov edi, eax
    mov eax, 60
    syscall

; SysV x64: RDI=datos, RSI=cantidad, RDX=resultado.
; Estructura: n en 0, suma en 8, mínimo en 16 y máximo en 20.
obtener_estadisticas:
    mov [rdx], rsi
    xor eax, eax
    test rsi, rsi
    jz .vacio
    mov r9d, [rdi]
    mov r10d, r9d
.siguiente:
    movsxd r8, dword [rdi]
    add rax, r8
    cmp r8d, r9d
    cmovl r9d, r8d
    cmp r8d, r10d
    cmovg r10d, r8d
    add rdi, 4
    dec rsi
    jnz .siguiente
    mov [rdx + 8], rax
    mov [rdx + 16], r9d
    mov [rdx + 20], r10d
    ret
.vacio:
    mov [rdx + 8], rax
    mov [rdx + 16], rax
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c main.c
#include <stddef.h>
#include <stdint.h>

struct estadisticas {
    size_t n;
    int64_t suma;
    int32_t minimo;
    int32_t maximo;
};

_Static_assert(sizeof(struct estadisticas) == 24, "tamano");
_Static_assert(offsetof(struct estadisticas, suma) == 8, "suma");
_Static_assert(offsetof(struct estadisticas, minimo) == 16, "minimo");
_Static_assert(offsetof(struct estadisticas, maximo) == 20, "maximo");

extern void obtener_estadisticas(const int32_t *datos, size_t n,
                                 struct estadisticas *resultado);

static int verificar(const int32_t *datos, size_t n, int64_t suma,
                     int32_t minimo, int32_t maximo) {
    struct estadisticas resultado = {99, 99, 99, 99};
    obtener_estadisticas(datos, n, &resultado);
    return resultado.n == n && resultado.suma == suma &&
           resultado.minimo == minimo && resultado.maximo == maximo;
}

int main(void) {
    static const int32_t datos[] = {-7, 0, 12, -3, 12, 5};
    static const int32_t uno[] = {-3};
    static const int32_t duplicados[] = {4, 4, 4};
    static const int32_t extremos[] = {INT32_MIN, INT32_MAX, INT32_MAX};
    static const int32_t suma_ancha[] = {INT32_MAX, 1};
    return verificar(datos, 6, 19, -7, 12) &&
           verificar(NULL, 0, 0, 0, 0) &&
           verificar(uno, 1, -3, -3, -3) &&
           verificar(duplicados, 3, 12, 4, 4) &&
           verificar(extremos, 3, 2147483646, INT32_MIN, INT32_MAX) &&
           verificar(suma_ancha, 2, 2147483648, 1, INT32_MAX) ? 0 : 1;
}
```

```bash
nasm -f elf64 main.asm -o main.o &&
  gcc -O2 -Wall -Wextra -ffreestanding -fno-builtin -fno-pie -fno-stack-protector -c main.c -o c.o &&
  ld -m elf_x86_64 -o main main.o c.o &&
  ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** El comprobador C verifica seis casos, incluido el puntero nulo con longitud cero y la suma 2147483648. El conteo indica que los extremos están ausentes si vale cero. Estado 0.

### Conversor de bases

**Clave** `conversor`
**Definición** La división entera repetida por una base genera los dígitos desde el menos significativo. Los restos se guardan en orden inverso para construir la salida.
**Búsqueda** conversor de bases asm, decimal hexadecimal binario, uint32, div, overflow
**Para recordar** Valida cada carácter y acota el acumulador antes de convertir. La entrada de esta receta es decimal sin signo.

#### Convertir un decimal de 32 bits a hexadecimal y binario

**Clave** `convertir-uint32`
**Perfil** `nasm-linux-x64`
**Objetivo** Comprobar el rango, convertir por divisiones y escribir ambos formatos.
**Archivo** `main.asm`

```nasm
bits 64
default rel
global _start

section .text
_start:
    cld
    cmp qword [rsp], 2
    jne .invalido
    mov rsi, [rsp + 16]
    cmp byte [rsi], 0
    je .invalido
    xor r8d, r8d
    mov r10d, 0xffffffff
.leer:
    movzx edx, byte [rsi]
    test edx, edx
    jz .mostrar
    sub edx, '0'
    cmp edx, 9
    ja .invalido
    imul r8, r8, 10
    add r8, rdx
    cmp r8, r10
    ja .invalido
    inc rsi
    jmp .leer
.mostrar:
    mov ebx, r8d
    lea rdi, [rel informe]
    lea rsi, [rel hexadecimal]
    mov ecx, 6
    rep movsb
    mov eax, ebx
    mov r9d, 16
    call convertir
    lea rsi, [rel binario]
    mov ecx, 7
    rep movsb
    mov eax, ebx
    mov r9d, 2
    call convertir
    mov byte [rdi], 10
    inc rdi
    lea rsi, [rel informe]
    mov rdx, rdi
    sub rdx, rsi
    mov edi, 1
    call escribir_todo
    mov edi, eax
    jmp .salir
.invalido:
    lea rsi, [rel uso]
    mov edx, longitud_uso
    mov edi, 2
    call escribir_todo
    mov edi, 2
.salir:
    mov eax, 60
    syscall

; EAX=uint32, R9D=base y RDI=cursor de salida.
convertir:
    lea rsi, [rel digitos + 32]
    lea r11, [rel tabla]
.dividir:
    xor edx, edx
    div r9d
    dec rsi
    mov dl, [r11 + rdx]
    mov [rsi], dl
    test eax, eax
    jnz .dividir
    lea rcx, [rel digitos + 32]
    sub rcx, rsi
    rep movsb
    ret

; EDI=descriptor, RSI=datos, RDX=longitud. EAX devuelve 0 o 1.
escribir_todo:
.reintentar:
    mov eax, 1
    syscall
    cmp rax, -4
    je .reintentar
    test rax, rax
    jle .error
    add rsi, rax
    sub rdx, rax
    jne .reintentar
    xor eax, eax
    ret
.error:
    mov eax, 1
    ret

section .rodata
tabla:       db '0123456789abcdef'
hexadecimal: db 'hex=0x'
binario:     db ' bin=0b'
uso:         db 'Uso: ./main entero_decimal_0_a_4294967295', 10
longitud_uso equ $ - uso

section .bss
informe: resb 64
digitos: resb 32

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf64 main.asm -o main.o &&
  ld -m elf_x86_64 -o main main.o &&
  ./main 42 && ./main 0 && ./main 4294967295
./main 4294967296
```

**Tipo de resultado** `salida`
**Resultado esperado** Con 42 imprime `hex=0x2a bin=0b101010` y termina con estado 0. Con 0 imprime `hex=0x0 bin=0b0`. Una entrada vacía, inválida o mayor que 4294967295 produce un mensaje en stderr y estado 2.

### Rutina de ordenación interoperable

**Clave** `ordenacion`
**Definición** La ordenación por inserción desplaza los enteros mayores hacia la derecha hasta encontrar el lugar del elemento actual. C pasa un puntero y un conteo según SysV.
**Búsqueda** ordenación interoperable asm c, inserción int32, ordenar desde c, vector vacío
**Para recordar** Sal del caso de cero o un elemento antes de leer el vector. Comprueba los límites antes de acceder al elemento anterior.

#### Ordenar desde C y comprobar los límites

**Clave** `ordenar-desde-c`
**Perfil** `nasm-linux-x64`
**Objetivo** Probar el orden con negativos y duplicados, los marcadores de frontera y las longitudes 0 y 1.
**Archivo** `main.asm`
**Paquete** `ordenacion-c-asm.zip`
**Requisitos adicionales** GCC x86-64. El ejemplo aporta su propio punto de entrada ELF

```nasm
bits 64
default rel
extern main
global _start, ordenar_i32

section .text
_start:
    call main
    mov edi, eax
    mov eax, 60
    syscall

; RDI=vector, RSI=n. Solo se escriben elementos del vector.
ordenar_i32:
    cmp rsi, 1
    jbe .fin
    mov ecx, 1
.siguiente:
    mov r8d, [rdi + rcx*4]
    mov rdx, rcx
.buscar:
    test rdx, rdx
    jz .colocar
    mov r9d, [rdi + rdx*4 - 4]
    cmp r9d, r8d
    jle .colocar
    mov [rdi + rdx*4], r9d
    dec rdx
    jmp .buscar
.colocar:
    mov [rdi + rdx*4], r8d
    inc rcx
    cmp rcx, rsi
    jb .siguiente
.fin:
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```c main.c
#include <stddef.h>
#include <stdint.h>

extern void ordenar_i32(int32_t *datos, size_t n);

int main(void) {
    static struct {
        int32_t antes;
        int32_t datos[6];
        int32_t despues;
    } bloque = {123, {-7, 0, 12, -3, 12, 5}, 456};
    static const int32_t esperado[] = {-7, -3, 0, 5, 12, 12};
    int32_t uno = -3;

    ordenar_i32(NULL, 0);
    ordenar_i32(&uno, 1);
    ordenar_i32(bloque.datos, 6);

    if (bloque.antes != 123 || bloque.despues != 456 || uno != -3)
        return 1;
    for (size_t i = 0; i < 6; ++i)
        if (bloque.datos[i] != esperado[i])
            return 1;
    return 0;
}
```

```bash
nasm -f elf64 main.asm -o main.o &&
  gcc -O2 -Wall -Wextra -ffreestanding -fno-builtin -fno-pie -fno-stack-protector -c main.c -o c.o &&
  ld -m elf_x86_64 -o main main.o c.o &&
  ./main
```

**Tipo de resultado** `estado`
**Resultado esperado** El vector queda [-7, -3, 0, 5, 12, 12]. Los marcadores conservan su valor. La llamada vacía con puntero nulo y el vector unitario terminan correctamente. Estado 0.

### Comparación x86 y x64

**Clave** `comparacion`
**Definición** En i386 una suma de 64 bits se puede representar con dos palabras de 32 bits. ADD actualiza la parte baja y ADC incorpora su acarreo a la parte alta.
**Búsqueda** comparar x86 x64, estadísticas elf32, i386 64 bits add adc, int 0x80, suma ancha
**Para recordar** Extiende el signo del sumando con CDQ antes de ADD y ADC. El formato de informe coincide con el de la ficha Estadísticas de un vector.
**Nota** En Linux x86-64, ejecutar el ELF32 requiere compatibilidad IA-32. Esta variante usa INT 0x80 y conserva la misma selección de datos que la versión de 64 bits.
**Ver también** `ejercicios/estadisticas`, `abi/sysv-i386`, `entrada-salida/int-80`

#### Generar el mismo informe con un acumulador i386

**Clave** `informe-elf32`
**Perfil** `nasm-linux-i386`
**Objetivo** Reproducir la salida de x64 conservando la suma en dos dwords y convirtiendo la pareja a decimal.
**Archivo** `main.asm`
**Requisitos adicionales** Linux con soporte IA-32 o un emulador que cargue ELF32

```nasm
bits 32
global _start

%macro copiar 2
    mov esi, %1
    mov ecx, %2
    rep movsb
%endmacro

%ifndef CASO
%define CASO 0
%endif

section .rodata align=8
datos:
%if CASO = 0
    dd -7, 0, 12, -3, 12, 5
%elif CASO = 1
    ; Vector vacío.
%elif CASO = 2
    dd -3
%elif CASO = 3
    dd 4, 4, 4
%elif CASO = 4
    dd -2147483648, 2147483647, 2147483647
%elif CASO = 5
    dd 2147483647, 1
%else
    %error CASO debe estar entre 0 y 5
%endif
cantidad equ ($ - datos) / 4
texto_n:     db 'n='
texto_suma:  db ' sum='
texto_min:   db ' min='
texto_max:   db ' max='
texto_na:    db 'NA'
texto_fin:   db 10

section .bss align=8
resultado: resb 24
informe: resb 96
digitos: resb 20

section .text
_start:
    cld
%if CASO = 1
    xor esi, esi
%else
    mov esi, datos
%endif
    mov ecx, cantidad
    mov [resultado], ecx
    test ecx, ecx
    jz .formato
    mov eax, [esi]
    mov [resultado + 16], eax
    mov [resultado + 20], eax
.siguiente:
    mov eax, [esi]
    cdq
    add [resultado + 8], eax
    adc [resultado + 12], edx
    cmp eax, [resultado + 16]
    jge .maximo
    mov [resultado + 16], eax
.maximo:
    cmp eax, [resultado + 20]
    jle .avanzar
    mov [resultado + 20], eax
.avanzar:
    add esi, 4
    dec ecx
    jnz .siguiente
.formato:
    mov edi, informe
    copiar texto_n, 2
    xor edx, edx
    mov eax, [resultado]
    call decimal
    copiar texto_suma, 5
    mov eax, [resultado + 8]
    mov edx, [resultado + 12]
    call decimal
    copiar texto_min, 5
    cmp dword [resultado], 0
    je .ausentes
    mov eax, [resultado + 16]
    cdq
    call decimal
    copiar texto_max, 5
    mov eax, [resultado + 20]
    cdq
    call decimal
    jmp .escribir
.ausentes:
    copiar texto_na, 2
    copiar texto_max, 5
    copiar texto_na, 2
.escribir:
    copiar texto_fin, 1
    mov edx, edi
    sub edx, informe
    mov ecx, informe
    mov ebx, 1
.escribir_pendiente:
    mov eax, 4
    int 0x80
    cmp eax, -4
    je .escribir_pendiente
    test eax, eax
    jle .error
    add ecx, eax
    sub edx, eax
    jne .escribir_pendiente
    xor ebx, ebx
    jmp .salir
.error:
    mov ebx, 1
.salir:
    mov eax, 1
    int 0x80

; EDX:EAX=entero con signo, EDI=cursor del informe. Avanza EDI.
decimal:
    push ebx
    test edx, edx
    jns .magnitud
    mov byte [edi], '-'
    inc edi
    neg eax
    adc edx, 0
    neg edx
.magnitud:
    mov esi, digitos + 20
    mov ecx, 10
.dividir:
    ; Divide la mitad alta y lleva su resto a la división de la baja.
    mov ebx, eax
    mov eax, edx
    xor edx, edx
    div ecx
    xchg eax, ebx
    div ecx
    add dl, '0'
    dec esi
    mov [esi], dl
    mov edx, ebx
    or ebx, eax
    jnz .dividir
    mov ecx, digitos + 20
    sub ecx, esi
    rep movsb
    pop ebx
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
```

```bash
nasm -f elf32 main.asm -o main.o &&
  ld -m elf_i386 -o main main.o && ./main
nasm -DCASO=1 -f elf32 main.asm -o vacio.o &&
  ld -m elf_i386 -o vacio vacio.o && ./vacio
# Para probar los otros datos, sustituye -DCASO=1 por -DCASO=2, 3, 4 o 5.
```

**Tipo de resultado** `salida`
**Resultado esperado** En el caso 0 se imprime `n=6 sum=19 min=-7 max=12`. En el caso 1 se imprime `n=0 sum=0 min=NA max=NA`. Cada informe termina con un salto de línea y el estado es 0. CASO=2 usa un solo negativo. CASO=3 usa duplicados. CASO=4 usa los extremos de int32. CASO=5 comprueba la suma de 2147483648.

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
- [NASM 3.02, preprocesador y macros](https://www.nasm.us/doc/nasm05.html).
- [GNU GDB, consulta de registros](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Registers.html).
- [Linux man-pages, mapeos y permisos del proceso](https://man7.org/linux/man-pages/man5/proc_pid_maps.5.html).
- [Linux man-pages, señales de procesos](https://man7.org/linux/man-pages/man7/signal.7.html).
- [ABI System V AMD64, pila y convención de llamadas](https://gitlab.com/x86-psABIs/x86-64-ABI).
- [NASM, tipos de estructura, instancias y alineación](https://www.nasm.us/doc/nasm06.html#section-6.14).
- [Linux man-pages, semántica de memmove con rangos solapados](https://man7.org/linux/man-pages/man3/memmove.3.html).
- [Linux, tabla de llamadas i386](https://github.com/torvalds/linux/blob/master/arch/x86/entry/syscalls/syscall_32.tbl) y [soporte IA-32 en kernels x86-64](https://www.kernel.org/doc/html/v6.17/admin-guide/kernel-parameters.html).
- [Linux man-pages, read](https://man7.org/linux/man-pages/man2/read.2.html), [write](https://man7.org/linux/man-pages/man2/write.2.html), [openat](https://man7.org/linux/man-pages/man2/openat.2.html), [close](https://man7.org/linux/man-pages/man2/close.2.html) y [terminación y estado](https://man7.org/linux/man-pages/man2/_exit.2.html).
- [XTerm, control de atributos SGR](https://invisible-island.net/xterm/ctlseqs/ctlseqs.html).
- [ABI System V i386, convención de llamada](https://gitlab.com/x86-psABIs/i386-ABI).
- [GCC, opciones de compilación y salida](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html) y [opciones de x86 para ELF32 y sintaxis Intel](https://gcc.gnu.org/onlinedocs/gcc/x86-Options.html).
- [Intel SDM, volumen 1, x87, SSE y detección de AVX](https://cdrdv2-public.intel.com/843827/253665-sdm-vol-1-dec-24.pdf).
- [GNU as, sintaxis AT&T e Intel](https://sourceware.org/binutils/docs-2.46/as.html#i386_002dSyntax).
- [Microsoft, convención de llamadas x64](https://learn.microsoft.com/en-us/cpp/build/x64-calling-convention) y [metadatos de unwind x64](https://learn.microsoft.com/en-us/cpp/build/exception-handling-x64).
- [Intel SDM, excepciones, interrupciones e instrucciones de sistema](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html).
