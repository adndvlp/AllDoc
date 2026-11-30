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
- [NASM 3.02, opciones de línea de comandos](https://www.nasm.us/doc/nasm02.html) y [directivas](https://www.nasm.us/doc/nasm08.html).
- [GNU Binutils, readelf](https://sourceware.org/binutils/docs/binutils/readelf.html) y [objdump](https://sourceware.org/binutils/docs/binutils/objdump.html).
- [GNU ld, punto de entrada](https://sourceware.org/binutils/docs/ld/Entry-Point.html).
- [GNU GDB, paso a paso](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Continuing-and-Stepping.html).
- [Linux, tabla de llamadas del sistema x86-64](https://github.com/torvalds/linux/blob/master/arch/x86/entry/syscalls/syscall_64.tbl).
- [Linux man-pages, registros de las llamadas al sistema](https://man7.org/linux/man-pages/man2/syscall.2.html).
