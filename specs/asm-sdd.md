# AllDoc — SDD de ASM

**Identidad:** `asm` (Ensamblador x86/x64). **Fecha del diseño:** 2026-11-29. **Estado de implementación:** [cierre editorial y verificación del punto 16](verification/asm-point-16.md).

Las referencias `[UOC]`, `[CARTER]` y demás remiten a la sección 8. Los criterios y límites de producto son propuestas; ninguna capacidad de ejecución web se considera acreditada por este documento.

## 1. Punto de partida y alcance

AllDoc ofrecerá una referencia de consulta y práctica de ensamblador para la familia x86, priorizando **x86-64 (AMD64 / Intel 64)** y manteniendo **x86 de 32 bits (IA-32 / i386)** como variante explícita. No es un curso de ARM ni AVR, ni una enciclopedia de todas las instrucciones de Intel y AMD. El lector podrá leer código, construir programas, entender su estado de máquina, usar memoria y funciones, y relacionarlos con C y el sistema operativo.

### Perfil de referencia

| Dimensión | Decisión propuesta |
| --- | --- |
| ISA | x86-64 de usuario, repertorio entero común; IA-32 como segunda variante. El modo real de 16 bits se explica para contexto, no como perfil inicial de práctica. |
| Sintaxis | Intel, dialecto NASM, destino primero; NASM 3.02 como versión documental fijada (no requisito de usar la última). [NASM] |
| Entorno principal | GNU/Linux x86-64, ELF64, NASM + GNU `ld`; GDB, `objdump`, `readelf` y `gcc` para diagnóstico e interoperabilidad. |
| Entorno secundario | GNU/Linux i386, ELF32, NASM + `ld -m elf_i386`; ejecución en kernel compatible o VM i386. No confundir con ABI x32. |
| ABI | System V AMD64 y System V i386; Microsoft x64 como variante comparativa posterior. [ABI64], [ABI32], [MS] |
| Otros dialectos | GNU as Intel y AT&T, MASM como contraste posterior; no mezclar directivas ni asumir que NASM acepta código MASM. |
| Extensiones | x87 por su presencia en Carter; SSE/SSE2 después del núcleo, AVX/AVX2 y detección de capacidades como ampliación acotada. |
| Prerrequisitos | Aritmética elemental, noción de programa/terminal; binario, hexadecimal, complemento a dos, memoria y pila se enseñan aquí. C básico solo para los ejemplos de interoperabilidad. |

La ISA define qué instrucciones y registros entiende la CPU; NASM transforma texto en código máquina u objetos; el enlazador resuelve símbolos y produce ejecutables; el cargador del SO mapea segmentos y prepara el proceso; la ABI establece llamadas a funciones y servicios. No hay una biblioteca estándar universal de ASM. `printf` pertenece a libc, y `syscall` invoca una interfaz del sistema operativo cuya convención depende de la plataforma. `BITS 64` selecciona la codificación del ensamblador, no cambia el modo del procesador. [INTEL, vol. 1–2], [NASM, cap. 8], [ABI64], [LINUX].

### Inventario y transformación del material adjunto

| Fuente y alcance | Conservar / distribuir en el temario | Completar o corregir |
| --- | --- | --- |
| [UOC], cap. 1, pp. 11–21: modos, memoria, registros | Fundamentos; Registros y flags; Memoria | Diferenciar ancho de dirección de direcciones canónicas válidas, privilegio de modo de operación y las escrituras parciales de registros. |
| [UOC], caps. 2–3, pp. 22–45: entorno, NASM, directivas, operandos y direccionamiento | Herramientas; Sintaxis; Datos; Transferencia y direccionamiento | Separar sintaxis de ISA y formatos; añadir ELF64/ELF32, código relativo a RIP y diagnósticos. |
| [UOC], caps. 4–5, pp. 46–97: C, datos, pila, control, subrutinas, consola y llamadas al SO | Estructuras; Control de flujo; Pila; ABI; Interoperabilidad; Entrada/salida | C se limita a interfaz; convenciones didácticas de pila no se presentan como ABI estándar; separar `syscall` de `int 0x80`. |
| [UOC], cap. 6, pp. 98–134: referencia de instrucciones | Fichas consultables individualmente en las familias correspondientes | Agregar `LEA`, `SETcc`, `CMOVcc`, extensiones de dividendo, instrucciones de cadenas y efectos de flags definidos/indefinidos. |
| [CARTER], caps. 1–3: numeración, IA-32, enteros, bits | Fundamentos, Registros, Aritmética, Operaciones de bits | Mantener ejemplos de 32 bits identificados; adaptar entorno antiguo sin reutilizar `asm_io.inc`, DJGPP ni convenciones como universales. |
| [CARTER], caps. 4–5: subprogramas, recursión, arreglos y cadenas | Pila, ABI i386, Estructuras de datos, Cadenas | Reescribir con ABI y herramientas elegidas; incluir arreglo vacío y límites. |
| [CARTER], caps. 6–7: punto flotante x87, estructuras y C++ | Punto flotante; Estructuras; Interoperabilidad avanzada | Añadir SSE2 y comparación tolerante; C++ se limita a enlace y disposición de datos verificable, sin prometer una ABI universal. |
| [QT], cap. 1 y apéndice D | Solo prerrequisitos generales de CPU, memoria y representación | No incorporar código Thumb, QtARMSim ni Arduino. |
| [PI], [AVR] | Excluidos como fuentes de sintaxis, registros, prácticas y ABI | Son ARMv6 y AVR respectivamente; no se trasladan GPIO, interrupciones ni periféricos de esas placas. |

**Precisiones frente a textos históricos:** en [UOC, §5.7, p. 93] se enumera `RCX` como cuarto argumento de `syscall`; Linux x86-64 usa `R10`, mientras la llamada a función SysV usa `RCX`. `SYSCALL` altera `RCX` y `R11`. Los ejemplos de `int 80h` de ese texto se sustituyen por ELF32 cuando se trate de IA-32. En [UOC, §1.2, pp. 15–18] el espacio teórico de 64 bits no implica que toda dirección sea canónica ni que todos los inmediatos sean de 32 bits. En [CARTER, §1.2.1] se moderniza la explicación de caracteres: ASCII es de 7 bits; Unicode no tiene un ancho único, UTF-8 usa de uno a cuatro bytes por valor escalar. Consultar [INTEL], [LINUX], [NASM] y [UNICODE] antes de redactar las fichas.

**Entregas:** bloque A: fundamentos, herramientas, datos, transferencia y operaciones enteras; B: control, pila, estructuras, entrada/salida, ABI e i386; C: ampliaciones (macros, objetos, dialectos, x87, SIMD y sistema); D: ejercicio integrador y cobertura comprobada de práctica. Las publicaciones de contenido no dependen del éxito del motor web.

**Fuera de alcance inicial:** ARM/AVR, Itanium IA-64, kernel, drivers, arranque BIOS/UEFI, explotación, programación de periféricos, MMX/3DNow! exhaustivos, AVX-512, concurrencia y optimización microarquitectónica exhaustivas, ejecución arbitraria de binarios de terceros. Se pueden explicar modos y privilegios sin convertirlos en laboratorios de kernel.

## 2. Temario y dependencias

Cada fila es un grupo (orden pedagógico); después del título se indica su clave, punto de implementación y dependencias por clave de grupo. Cada elemento de la última columna es una ficha visible seguida de su clave relativa. **Definición (`definicion`) es siempre la primera ficha**; se repite legítimamente porque la identidad completa incluye el grupo. La lista es el inventario propuesto, no fichas ya implementadas. Se evitan duplicados: una instrucción se explica en su ficha canónica y se enlaza desde los usos en algoritmos.

| Grupo / clave | Bloque y punto | Prerrequisitos | Fichas (título `clave`) |
| --- | --- | --- | --- |
| Fundamentos `fundamentos` | A / 2 | Ninguno | Definición `definicion`; CPU, ISA y código máquina `cpu-isa`; x86, IA-32 y x86-64 `arquitecturas`; Modos y privilegios `modos`; Binario y hexadecimal `bases`; Byte, word, dword y qword `tamanos`; Enteros con y sin signo `enteros`; Little-endian `little-endian` |
| Herramientas `herramientas` | A / 2 | fundamentos | Definición `definicion`; Instalación y versiones `instalacion`; NASM `nasm`; Ensamblado y enlace `ensamblado-enlace`; Primer programa `primer-programa`; GDB `gdb`; objdump y readelf `inspeccion`; Diagnósticos `diagnosticos` |
| Sintaxis `sintaxis` | A / 2 | herramientas | Definición `definicion`; Instrucciones y operandos `operandos`; Etiquetas y comentarios `etiquetas`; Literales y expresiones `literales`; BITS y DEFAULT REL `bits-default`; global y extern `global-extern`; section y punto de entrada `secciones` |
| Registros y flags `registros` | A / 3 | fundamentos, sintaxis | Definición `definicion`; Registros generales `gpr`; RAX, EAX, AX, AH y AL `subregistros`; R8–R15 y REX `rex`; RIP y EIP `rip-eip`; RSP y RBP `rsp-rbp`; RFLAGS y EFLAGS `flags`; CF y OF `carry-overflow`; ZF, SF, PF y AF `flags-estado`; Registros de segmento `segmentos` |
| Datos y memoria `memoria` | A / 3 | sintaxis, registros | Definición `definicion`; .text, .data, .rodata y .bss `secciones-memoria`; DB, DW, DD y DQ `datos-inicializados`; RESB, RESW, RESD y RESQ `reserva`; EQU, $ y $$ `constantes`; TIMES `times`; Alineación `alineacion`; Direcciones virtuales y permisos `permisos`; ASCII, UTF-8 y terminadores `texto` |
| Transferencia y direccionamiento `transferencia` | A / 3 | memoria, registros | Definición `definicion`; MOV `mov`; MOVZX `movzx`; MOVSX y MOVSXD `movsx-movsxd`; LEA `lea`; XCHG `xchg`; Inmediato y registro `inmediato-registro`; Indirecto `[reg]` `indirecto`; Base, índice, escala y desplazamiento `base-indice`; Relativo a RIP `rip-relativo`; Tamaño de operando `tamano-operando` |
| Aritmética entera `aritmetica` | A / 4 | transferencia, registros | Definición `definicion`; ADD `add`; ADC `adc`; SUB `sub`; SBB `sbb`; INC y DEC `inc-dec`; NEG `neg`; MUL `mul`; IMUL `imul`; DIV `div`; IDIV `idiv`; CBW, CWDE y CDQE `extension-acumulador`; CWD, CDQ y CQO `extension-dividendo`; Aritmética multiprecisión `multiprecision` |
| Operaciones de bits `bits` | A / 4 | aritmetica | Definición `definicion`; AND `and`; OR `or`; XOR `xor`; NOT `not`; SHL y SAL `shl-sal`; SHR `shr`; SAR `sar`; ROL y ROR `rol-ror`; RCL y RCR `rcl-rcr`; Máscaras `mascaras`; BT, BTS, BTR y BTC `bt`; BSF y BSR `bsf-bsr` |
| Comparaciones y control de flujo `control` | B / 5 | aritmetica, bits | Definición `definicion`; CMP `cmp`; TEST `test`; JMP `jmp`; Jcc de igualdad `jcc-igualdad`; Jcc con signo `jcc-signo`; Jcc sin signo `jcc-sin-signo`; Jcc de flags `jcc-flags`; SETcc `setcc`; CMOVcc `cmovcc`; LOOP y JRCXZ/JECXZ `loop`; if / else `if-else`; while y do-while `while`; for `for`; switch y tablas de saltos `switch` |
| Pila y subrutinas `pila` | B / 5 | control, memoria | Definición `definicion`; PUSH `push`; POP `pop`; CALL `call`; RET `ret`; Frame y variables locales `stack-frame`; ENTER y LEAVE `enter-leave`; Guardado de registros `guardar-registros`; Recursión `recursion` |
| Arreglos y estructuras `estructuras` | B / 6 | control, memoria, transferencia | Definición `definicion`; Punteros `punteros`; Arreglos `arreglos`; Recorrido y reducción `recorrido`; Matrices `matrices`; STRUC y ENDSTRUC `struc`; Padding y offsets `padding`; Búsqueda y ordenación `busqueda-ordenacion`; Límites y acceso inválido `limites` |
| Cadenas y bloques de memoria `cadenas` | B / 6 | estructuras, bits | Definición `definicion`; Longitud y terminación `longitud`; DF, CLD y STD `df`; MOVS `movs`; LODS `lods`; STOS `stos`; CMPS `cmps`; SCAS `scas`; REP, REPE y REPNE `rep`; Copia y solapamiento `solapamiento` |
| Entrada/salida Linux `entrada-salida` | B / 7 | control, cadenas, herramientas | Definición `definicion`; SYSCALL y ABI Linux `syscall`; write `write`; read `read`; exit `exit`; int 0x80 en IA-32 `int-80`; Retornos y errores `errores`; Conversión decimal a texto `entero-texto`; Texto a entero `texto-entero`; Archivos y descriptores `archivos`; Consola y secuencias ANSI `consola` |
| ABI e interoperabilidad con C `abi` | B / 8 | pila, estructuras, entrada-salida | Definición `definicion`; System V AMD64 `sysv-amd64`; Registros caller/callee-saved `registros-abi`; Argumentos y retorno `argumentos`; Alineación de pila y red zone `stack-abi`; System V i386 / cdecl `sysv-i386`; Funciones ASM desde C `asm-desde-c`; C desde ASM `c-desde-asm`; printf y funciones variádicas `variadicas`; Ensamblado de C con gcc `gcc-s`; ABI Microsoft x64 `ms-x64` (C / 13); Enlace con C++ y extern C `cpp` (C / 13) |
| Preprocesador y módulos `modulos` | C / 11 | sintaxis, abi | Definición `definicion`; %define y %assign `define-assign`; %macro y %endmacro `macro`; %if y %rep `condicional-repeticion`; %include `include`; Etiquetas locales de macro `etiquetas-macro`; Objetos y símbolos `objetos`; Relocaciones y PIE `relocaciones`; Bibliotecas y Makefile `bibliotecas` |
| Punto flotante `flotante` | C / 12 | aritmetica, abi | Definición `definicion`; IEEE 754 `ieee-754`; Redondeo, NaN e infinito `redondeo`; Pila x87 `x87`; FLD y FSTP `fld-fstp`; FADD, FSUB, FMUL y FDIV `aritmetica-x87`; Comparaciones x87 `comparar-x87`; XMM y MOVSS/MOVSD `xmm`; ADDSS/ADDSD, SUBSD, MULSD y DIVSD `aritmetica-sse`; UCOMISS/UCOMISD `comparar-sse`; Conversiones CVT `cvt`; Tolerancia numérica `tolerancia` |
| SIMD y capacidades `simd` | C / 12 | flotante, estructuras, bits | Definición `definicion`; Escalar y empaquetado `escalar-vector`; CPUID `cpuid`; MOVDQU y MOVDQA `movdqu-movdqa`; PADDD `paddd`; PAND, POR y PXOR `logica-simd`; AVX y AVX2 `avx-avx2`; XGETBV y requisitos de SO `xgetbv`; Colas y alineación `colas` |
| Dialectos y plataformas `dialectos` | C / 13 | herramientas, abi, modulos | Definición `definicion`; NASM frente a GAS Intel `nasm-gas`; Sintaxis AT&T `att`; MASM `masm`; ELF, PE/COFF y Mach-O `formatos`; Windows x64 `windows`; Linux i386 y compatibilidad `linux-i386` |
| Sistema y diagnóstico avanzado `sistema` | C / 13 | entrada-salida, modulos | Definición `definicion`; Excepciones e interrupciones `excepciones`; INT e IRET `int-iret`; IN y OUT `in-out`; NOP y UD2 `nop-ud2`; Segmentación y paginación `memoria-virtual`; Depuración de fallos `fallos`; Medición y optimización `optimizacion` |
| Ejercicios integradores `ejercicios` | D / 14 | control, pila, estructuras, cadenas, abi, entrada-salida | Definición `definicion`; Estadísticas de un vector `estadisticas`; Conversor de bases `conversor`; Rutina de ordenación interoperable `ordenacion`; Comparación x86 y x64 `comparacion` |

Las variantes de ancho de `MOV`, `DIV`, saltos, etc. viven en la misma ficha, con una etiqueta de perfil por ejemplo. Las diferencias de ABI se separan porque cambian el contrato de llamada. La ficha de `INT` enlaza a `int-80`, pero no sustituye la explicación de interrupciones. Cada ficha de instrucciones tiene: formas válidas, operandos explícitos e implícitos, ancho, flags (modificados, conservados, indefinidos), excepciones relevantes, requisitos de ISA/modo y ejemplo. No publicar formas no respaldadas por [INTEL] y [NASM].

### Ejercicio integrador principal: estadísticas de un vector

Programa NASM x64/Linux que recorre un arreglo de enteros con signo, calcula cantidad, suma en 64 bits, mínimo y máximo; llama una subrutina de conversión decimal y escribe el informe por `write`. Después, la variante C llama una función ASM que rellena una estructura de salida conforme a SysV. La variante i386 usa acumulación de dos registros para la suma si se conserva el rango de 64 bits. Probar arreglo vacío, negativos, duplicados y extremos de 32 bits. Prerrequisitos y resultados exactos en §4; SIMD no es requisito. Se puede ejecutar localmente con NASM/ld y, solo tras acreditación, en el perfil web correspondiente.

## 3. Contrato editorial y navegación

Fuente de verdad: `specs/asm.md`. No se crean fichas manuales duplicadas en MDX. `##` delimita grupo, `###` ficha, `####` ejemplo. Cada grupo tiene clave estable, cada ficha **Clave**, **Definición**, **Búsqueda**, **Para recordar** y **Nota** cuando proceda. Los ejemplos indican objetivo, perfil, requisitos, archivos/comandos, resultado esperado y evidencia real si existe. La forma exacta de representar campos de máquina (grupo, ejemplo, perfil) debe adaptarse al parser existente en punto 1, no introducir una segunda gramática sin verificar el contrato de AllDoc.

El campo opcional **Ver también** enlaza a fichas del temario mediante claves `grupo/ficha` entre backticks y separadas por comas. El generador valida sus destinos antes de emitir los apuntes.

**Muestra del Markdown de origen** (propuesta de campos, no contenido ya generado):

````markdown
## Transferencia y direccionamiento

**Clave:** transferencia

### Definición

**Clave:** definicion
**Definición:** Familia de operaciones para mover datos y calcular direcciones.
**Búsqueda:** transferencia, data movement, direccionamiento
**Para recordar:** Una dirección y el dato almacenado en ella son cosas distintas.

### MOV

**Clave:** mov
**Definición:** Copia el operando fuente al destino sin modificar los flags de estado.
**Búsqueda:** mov, mover, copiar, asignación, eax, rax, registro, memoria
**Para recordar:** En x86-64 escribir EAX pone a cero los 32 bits altos de RAX.
**Nota:** MOV general no permite dos operandos explícitos de memoria; usa un registro intermedio. Referencia: Intel SDM vol. 2, MOV; NASM cap. 3.

#### Escritura de EAX en modo de 64 bits

**Objetivo:** Observar la extensión con ceros al escribir un subregistro de 32 bits.
**Perfil:** nasm-linux-x64
**Requisitos:** NASM, GNU ld, Linux x86-64.
**Archivo:** main.asm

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
nasm -f elf64 -g -F dwarf main.asm -o main.o
ld -m elf_x86_64 -o main main.o
./main; echo $?
```

**Resultado esperado:** código de salida 42 (no stdout). Antes de `mov rdi, rax`, RAX = 0x000000000000002a; verificar en GDB con `break _start`, `run`, dos `si`, `p/x $rax`.
**Evidencia:** pendiente de ejecutar con NASM; el equivalente GAS se verificó por separado.
**Acción:** Ejecutar en tu entorno.
````

El ejemplo de `MOV` toma la semántica de [INTEL, vol. 1, registros generales; vol. 2, MOV]. La variante inválida `mov [rax], [rbx]` deberá documentar un error real de ensamblado (NASM puede informar combinación inválida de opcode y operandos), y su corrección `mov rcx, [rbx]` / `mov [rax], rcx`, suponiendo direcciones válidas de memoria de ocho bytes. No congelar el texto literal de diagnóstico antes de capturarlo en la versión fijada.

### Rutas e identidad

- Raíz `/apuntes/lenguajes/asm/`; grupo `/apuntes/lenguajes/asm/transferencia/`; ficha `/apuntes/lenguajes/asm/transferencia/mov/`. La raíz y el grupo pueden resolver a su definición conforme al patrón existente; confirmar trailing slash y forma exacta en el punto 1.
- Identidad lógica `asm/transferencia/mov`; ejemplo `asm/transferencia/mov/escritura-eax-64` (clave del ejemplo persistente aunque cambie el título); perfil separado `nasm-linux-x64`. No duplicar el contenido por alias `assembly`, `x86`, `x64`, `amd64`, `intel-64`, `ia-32`.
- Menú Lenguajes → ASM → grupo contraído por defecto; una ruta directa expande el grupo activo y muestra la ficha seleccionada. Búsqueda por título, alias, mnemónico, registro, instrucciones en código y errores disponibles; `jz`/`je` llevan a igualdad, `ja` a unsigned, `jg` a signed. Favorecer coincidencias exactas de mnemónicos sobre texto general y distinguir `mov` de `movzx`.
- Favoritos y recientes guardan identidad de ficha, no posición ni título. Acceso desde otra categoría de AllDoc comparte la identidad si es el mismo concepto. Los enlaces cruzados y las rutas se validan en build, incluida navegación directa y atrás/adelante. No crear rutas concretas distintas del generador real sin revisar su contrato.

## 4. Datos, archivos y proyectos

### Semillas y estado

No se requiere un dataset relacional ni un panel global Datos. La memoria forma parte de cada programa; las semillas son literales editables, deterministas y locales. En los ejemplos, el significado y ancho de cada valor se explican junto a `db`/`dd`/`dq`. Se puede reutilizar la siguiente colección de casos como fixtures editoriales y de pruebas, sin convertirla en un archivo externo obligatorio.

| Caso | Tipo y datos | Operación / resultado de referencia |
| --- | --- | --- |
| Vector base | `dd -7, 0, 12, -3, 12, 5`, n=6 | suma 19; min -7; max 12; orden `-7,-3,0,5,12,12` |
| Vacío | n=0, sin lecturas | suma 0; min/max ausentes; estado explícito de vacío |
| Uno / duplicados | `dd -3` / `dd 4,4,4` | min=max=-3 o 4; sumas -3 y 12 |
| Extremos | `dd -2147483648,2147483647,2147483647` | suma 2147483646, acumulada sin truncar; min y max coinciden con los extremos |
| Overflow de 32 bits | `dd 2147483647,1` | suma en 64 bits 2147483648; ADD de 32 bits produce OF=1 |
| Bytes | `dd 0x12345678` | memoria `78 56 34 12` en orden ascendente |
| Texto | `db 'AllDoc',0`; UTF-8 `db 0xc3,0xa9,0` | 6 bytes o 2 bytes útiles; longitud de bytes no equivale a caracteres Unicode |
| División | -17 entre 5; divisor cero; mínimo signed entre -1 | cociente -3, resto -2; excepción #DE para los dos casos inválidos |
| Matriz | `dd 1,2,3,4,5,6`, 2 filas × 3 columnas | elemento [1][2] = 6; offset 20 bytes desde base |
| Flotante | `dq 1.5,2.25`; NaN y ±0 en fixtures separados | suma 3.75; comprobar unordered y redondeo según instrucción, no comparar representaciones indefinidas |

Un registro o flag que no se inicialice ni esté definido por el contrato no tiene valor esperado. No se depende de direcciones absolutas del cargador ni del orden de asignación de memoria. Mostrar valores de 64 bits con hexadecimal de 16 dígitos y decimal mediante `bigint` o cadenas, nunca `number` de JS para enteros de 64 bits arbitrarios.

Cada ejecución inicia un proceso/instancia nueva: registros y memoria reproducibles según perfil, pila nueva, stdout/stderr y estado de salida vacíos, stdin a partir de la entrada editada. No persistir RAM, archivos temporales ni flags entre fichas. Sí conservar borrador del código, archivos de texto y stdin por ejemplo/perfil, y opcionalmente el último resultado etiquetado como anterior. Reiniciar entorno descarta máquina y FS virtual, no borradores; Restaurar ejemplo repone la semilla original previa confirmación si hay cambios. No se autoriza conservar binarios descargados ni exponer archivos del dispositivo.

### Proyectos y comandos locales

**Preparación Linux:** instalar `nasm`, `binutils`, `gdb`, `gcc` y cabeceras/libc de desarrollo usando el gestor de la distribución (p. ej. `sudo apt install nasm binutils gdb gcc libc6-dev`). Registrar `nasm -v`, `ld --version`, `gcc --version`, `uname -m`; para i386 verificar soporte del kernel, o usar VM Linux de 32 bits. C de 32 bits requiere toolchain y libc multilib (`gcc-multilib`, `libc6-dev-i386` en distribuciones Debian/Ubuntu que los proporcionen). Windows puede usar WSL Linux x86-64 cuando el host y la instalación lo admitan; macOS/hosts no compatibles requieren VM o emulador x86-64, no se ejecuta ELF nativamente en macOS.

Proyecto A, ejecutable independiente, directorio `hello64/`, archivo `main.asm`:

```nasm
bits 64
default rel
global _start
section .rodata
    msg db 'Hola, ASM',10
    len equ $-msg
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

Desde `hello64/`: `nasm -f elf64 main.asm -o main.o && ld -m elf_x86_64 -o main main.o && ./main`. Esperado stdout `Hola, ASM\n` y salida 0. Este ejemplo omite manejo de escrituras parciales para enseñar la primera llamada, que se completa en `errores`. No es una plantilla de producción.

Proyecto B, `hello32/main.asm`, equivalente IA-32:

```nasm
bits 32
global _start
section .rodata
    msg db 'Hola, ASM',10
    len equ $-msg
section .text
_start:
    mov eax, 4
    mov ebx, 1
    mov ecx, msg
    mov edx, len
    int 0x80
    mov eax, 1
    xor ebx, ebx
    int 0x80
```

Desde `hello32/`: `nasm -f elf32 main.asm -o main.o && ld -m elf_i386 -o main main.o && ./main`. Mismo stdout y código de salida. Sin kernel compatible no se interpreta el fallo de arranque como error de ASM. No usar `int 0x80` en el perfil x64 para evitar mezclar ABI y punteros de distintos anchos. [LINUX].

Proyecto C, `sum-c/`, `sum.asm` y `main.c` (System V AMD64, Linux):

```nasm
; sum.asm
bits 64
global sum_i32
section .text
sum_i32:
    xor eax, eax
    test rsi, rsi
    jz .done
.loop:
    movsxd rdx, dword [rdi]
    add rax, rdx
    add rdi, 4
    dec rsi
    jnz .loop
.done:
    ret
section .note.GNU-stack noalloc noexec nowrite progbits
```

```c
/* main.c */
#include <stdint.h>
#include <stddef.h>
#include <inttypes.h>
#include <stdio.h>
extern int64_t sum_i32(const int32_t *a, size_t n);
int main(void) {
    int32_t a[] = {-7, 0, 12, -3, 12, 5};
    printf("%" PRId64 "\n", sum_i32(a, sizeof a / sizeof a[0]));
    return sum_i32(NULL, 0) != 0;
}
```

Desde `sum-c/`: `nasm -f elf64 -g -F dwarf sum.asm -o sum.o && gcc -Wall -Wextra -O2 main.c sum.o -o sum && ./sum`. Esperado `19\n`, exit 0. El contrato exige un puntero válido a n elementos si n>0 y una suma representable en 64 bits. La función hoja no toca registros callee-saved; no usa libc por sí misma. Verificar también con un arnés C que compruebe extremos, n=0, preservación de registros y alineación. [ABI64].

Proyecto D, `modulos/`, `main.asm` (entrada), `lib/math.asm` (rutinas exportadas), `include/constants.inc` (constantes) y `Makefile` (objetos independientes, dependencias de includes, enlace, `clean`). Desde `modulos/`: `nasm -I include/ -f elf64 main.asm -o main.o`, `nasm -I include/ -f elf64 lib/math.asm -o math.o`, `ld -m elf_x86_64 main.o math.o -o main`, `./main`. El fixture definitivo contendrá suma de 7+5 y salida de proceso 12; estos comandos describen el proyecto a crear, no archivos existentes. No introducir la compilación de C ni la resolución de includes externos en la primera fase de navegador.

## 5. Ejecución y alternativas de navegador

ASM x86 no se ejecuta directamente en JavaScript ni en WebAssembly: se necesita un motor que ejecute la ISA invitada. Un ensamblador compilado a Wasm produce bytes x86, no instrucciones Wasm ejecutables por sí mismas. La arquitectura del dispositivo lector no determina la arquitectura invitada del emulador. El resultado deberá proceder de la revisión editada, no de valores calculados por una tabla de instrucciones o un programa precompilado de muestra.

### Alternativas y decisión

| Alternativa | Capacidad documentada y límites | Licencia / versión / costo | Decisión |
| --- | --- | --- | --- |
| x86-64 Playground / Blink WASM [PLAY], [BLINK] | Proyecto estático con emulador de Linux x64 en Wasm, depuración, NASM y GNU Binutils entre los ensambladores disponibles. El ensamblado/enlace se realiza en cliente según su documentación; acepta ELF x64. No asumir que incluye GCC, libc completa, todos los servicios Linux o IA-32. | Playground y Blink ISC; NASM BSD-2-Clause; binutils GPL, revisar cada artefacto y fuente correspondiente. Submódulo `libblink` observado en revisión abreviada `2a8d116`; fijar commit completo, versiones efectivas de NASM/binutils/musl, flags, hashes y licencias al probar. Tamaño y memoria web no medidos. | **Candidato preferente** para x64: probar adaptación mínima del motor y toolchain existente, no importar la UI Svelte ni usar iframe remoto como integración. |
| NASM compilado con Emscripten + Unicorn WASM [NASM], [UNICORN] | NASM procesa directivas reales; Unicorn soporta CPU x86 16/32/64 según proyecto, no implementa un kernel Linux. Probar primero `-f bin` con carga plana y contrato de entrada/salida explícito. Un ELF exige cargador/enlace separado; un hook limitado de syscalls es un servicio simulado, no Linux real. | NASM 3.02 de referencia, Unicorn 2.1.4 como candidato de versión, port Wasm no acreditado. BSD-2-Clause y GPLv2 respectivamente; revisar obligaciones de redistribución y dependencias. Medir bundle y memoria. | Alternativa para x64/i386 en instrucciones y estado de CPU. No prometer compatibilidad NASM completa si se usa otro ensamblador. |
| v86 upstream [V86] | PC x86 emulado en navegador con Linux de 32 bits; según README upstream no admite kernels de 64 bits. Requiere imagen invitada con NASM/ld y canal de entrada/salida, arranque y FS. | BSD simplificada del emulador; imagen, kernel y paquetes con sus propias licencias. Fijar revisión e imagen; medir tamaño, RAM, arranque. | Candidato secundario i386 si merece el costo; no bloquear x64 por esta opción. |
| Entorno local / VM o playground externo | NASM/GAS + linker y SO real o VM compatible; C y archivos reales disponibles según instalación. Un servicio de compilación remoto no cumple el contrato de práctica local. | Versiones fijadas por entorno; disponibilidad y límites del proveedor externo no se garantizan. | Siempre mantener comandos locales. Enlace externo opcional a [PLAY] como demostración independiente, sin enviar código automáticamente. |

El enfoque preferido es reutilizar el motor y los binarios de herramientas del proyecto Blink, verificando reproducibilidad y licencias antes de redistribuirlos. No se ha ejecutado ni se ha auditado su port en esta sesión; que un tercero lo documente como offline no acredita aislamiento ni compatibilidad en AllDoc. Si fracasa la prueba, el contenido conserva **Ejecutar en tu entorno**, y se ensaya la alternativa plana. No implementar un intérprete propio parcial que aparente ser NASM.

### Matriz de familias y perfiles

Acciones al inicio: **Ejecutar en tu entorno** (E) en todas. **Probar este ejemplo** (P) solo se habilita por ejemplo y perfil al cerrar su prueba real; P en la tabla significa objetivo condicionado, no disponibilidad actual.

| Familia | Requisitos y resultado observable | Evidencia web actual | Acción actual → objetivo | Comprobación pendiente |
| --- | --- | --- | --- | --- |
| Primer programa, MOV/LEA y datos | NASM ELF64, ld, exit, bytes de memoria | Candidato Blink | E → P | editar, ensamblar/enlazar, salida y registro real |
| Aritmética, flags y bits | CPU invitada x64; capturas en punto de parada | Candidato Blink/Unicorn | E → P | CF/OF, signo, anchos, #DE, flags indefinidos no afirmados |
| Control, pila y subrutinas | memoria y stack válidos; caso de retorno | Candidato | E → P | saltos, bucle infinito, llamadas anidadas, restauración |
| Arreglos y cadenas | memoria, DF y acceso válido | Candidato | E → P | vacío, solapamiento, límite, REP |
| Linux x64 `write`, `read`, `exit` | ABI x64; stdout, stdin, retorno | Candidato Blink | E → P | I/O acotada y syscall no soportada; read EOF/longitud |
| IA-32 ELF32 e int 0x80 | kernel/entorno de 32 bits compatible | Sin acreditar; v86 o alternativa CPU | E → P selectiva | diagnóstico, modo, syscall, salida de texto |
| C/ASM, printf, multiarquivo | GCC, libc, linker y ABI; includes locales | Sin toolchain C acreditado | E | resultado nativo y tests ABI; no convertir a pseudo-C |
| Macros NASM | preprocesador e includes permitidos | Candidato para un archivo | E → P | expansión real; límites de tiempo/memoria; includes confinados |
| x87/SSE/SIMD | modelo CPU y extensiones requeridas | Sin acreditar por instrucción | E → P selectiva | CPUID/XGETBV donde proceda; resultados de referencia |
| MASM/PE, Mach-O, plataformas | toolchain y SO objetivo | Nativa | E | comandos por plataforma, salida y ABI |
| Privilegiadas, I/O de puertos, interrupciones, paging | documentación o VM especializada | No incluido | E / consulta | no ejecutar en perfil de usuario; explicar excepciones |
| GDB/objdump/readelf | herramientas reales, ELF | Depuración del candidato no equivalente a GDB completo | E; P solo para estado acreditado | capturas de registros/memoria y desensamblado contrastadas |

### Prueba técnica acotada (punto 9)

1. Fijar commit, hash y versión de cada herramienta. Crear aplicación de prueba estática con el mismo aislamiento, orígenes y CSP del panel; sin backend de compilación. Cargar bajo demanda y ejecutar `hello64/main.asm` desde su texto editable: verificar código de salida 0 y bytes exactos `Hola, ASM\n`.
2. Editar `msg` a `Adios, ASM` (longitud recalculada por `equ`), ensamblar/enlazar y ejecutar de nuevo. Verificar salida nueva; comprobar que el ELF generado cambia y corresponde a la nueva revisión. Editar a `mov [rax], [rbx]`: diagnóstico del ensamblador real con línea si existe, no ejecución de un ELF anterior. Arreglar y repetir.
3. Verificar RAX de la ficha MOV, flags con `mov al,0x7f; add al,1` (OF=1, CF=0), `DIV` entre cero, salto a dirección no mapeada, bucle infinito y límite de salida. El emulador debe reportar estado o trap real; si no permite capturar estado de CPU, mantener E para esos ejemplos.
4. Tras precarga, bloquear toda red con Playwright/intercepción offline y ejecutar una tercera edición, incluir una nueva sesión de ejecución con Worker recreado a partir de recursos ya cargados/caché local. Comprobar que no se requiere endpoint de compilación; inspeccionar solicitudes e impedir red invitada. No confundir offline tras carga con disponibilidad offline desde una primera visita.
5. Medir al menos tres arranques fríos y calientes en Chromium y Firefox de escritorio y Safari/iOS o dispositivo WebKit representativo; registrar SO, navegador exacto, RAM aproximada y método, artefactos (bytes en disco y transferidos, gzip/brotli), tiempos de descarga, inicialización, ensamblado, enlace y ejecución, memoria máxima observada, errores y trazas. No inventar cifras si no hay métrica fiable. Probar pantallas estrechas.
6. Cerrar con evidencia `verification/asm-point-9.md` y anexos de prueba automatizada, manifiesto de versiones/licencias, comandos de build, fixture fuente/edición/diagnóstico, resultado offline y límites. Si el entorno no permite medir WebKit o no supera el presupuesto, registrar bloqueo y cobertura reducida, no declarar aprobado globalmente.

Presupuesto inicial propuesto, sujeto a medición: ≤ 25 MiB por archivo estático (límite de Workers Static Assets [CF]); objetivo de descarga comprimida total ≤ 10 MiB x64, preparación fría p95 ≤ 8 s con red de prueba definida, caliente ≤ 2 s, RSS/heap/memoria lineal del motor medible objetivo ≤ 128 MiB por sesión (presupuesto de cliente, no límite de Cloudflare). Estos objetivos no son datos observados. Separar perfiles y cargar solo el requerido; no partir artefactos a ciegas ni añadir un backend para eludir el límite. Los assets versionados se alojan en el origen de práctica, con MIME `application/wasm`, hashes, CORS según el origen autorizado y caché inmutable en rutas con hash. El CSP del documento aislado/Worker permite exclusivamente recursos necesarios; habilitar compilación Wasm mediante `'wasm-unsafe-eval'` si el navegador lo requiere, no `'unsafe-eval'` general. No exigir COOP/COEP salvo dependencia demostrada de `SharedArrayBuffer`/hilos y pruebas de regresión. Revisar headers de ambos orígenes. [CF], [CF-HEADERS], [CSP].

## 6. Integración con el editor de AllDoc

### Flujo y contrato de práctica

Reutilizar el panel contextual React/TypeScript + CodeMirror y el protocolo aislado existente. No construir una segunda aplicación pública para ASM. La ficha pasa su identidad y perfil al panel; **Probar este ejemplo** carga la semilla o recupera el borrador de ese ejemplo, pero no ejecuta automáticamente. Cambiar de herramienta guarda el borrador y cambia de contexto; cambiar de ejemplo no arrastra el estado de CPU del anterior. El código de la documentación permanece seleccionable y copiable incluso si falla el entorno.

La unidad inicial de ejecución es `main.asm` completo, no una selección de instrucciones: se necesitan secciones, símbolos y punto de entrada. El botón Ejecutar y el atajo existente ejecutan exactamente la misma revisión completa. El modo de CPU, dialecto, formato, ABI y conjunto de servicios habilitados se declaran por perfil; no se deducen de la extensión `.asm` ni del contenido del buffer. No ofrecer selector de IA-32 hasta que ese perfil esté acreditado. Los fragmentos aislados de documentación necesitan un programa completo asociado, claramente visible, antes de ser ejecutables.

**Editor → Resultado**: título de ejemplo, estado del perfil y versión efectiva; editor y entrada stdin opcional (texto/bytes según ficha); acción ejecutar/cancelar; resultado con stdout, stderr, código de salida o trap, fase que falló (ensamblado, enlace, carga o ejecución), diagnósticos con archivo/línea/columna si disponibles. Añadir vistas plegables de registros, flags y memoria acotada cuando el motor pueda capturarlos en un punto verificable; indicar si son antes/después de una instrucción, antes de `exit` o estado de trap. No mostrar como estado final valores extraídos de una ejecución distinta ni banderas indefinidas. No hay panel Datos global: el código contiene sus datos; la memoria observada pertenece a Resultado. Desensamblado y avance instrucción a instrucción son mejoras condicionadas, no requisitos para fichas que solo muestran stdout.

Cada ejecución porta `runId`, identidad de ficha/ejemplo, perfil, versión de protocolo y `sourceRevision` (hash o revisión inmutable), límites y archivo de entrada. El resultado incluye esas mismas identidades y el estado final. Editar después de ejecutar marca el resultado como de una revisión anterior; no se descarta el borrador. Al cancelar o navegar, los mensajes tardíos se ignoran mediante identidad de ejecución. No aplicar diagnósticos con posiciones de una revisión antigua al código nuevo.

### Lenguaje del editor y sugerencias

Implementar resaltado NASM (comprobar si el soporte disponible de CodeMirror basta; no asumir que un modo genérico conoce sus directivas). Mantener nombres de mnemónicos y registros, números binarios/hexadecimales, cadenas, comentarios `;`, etiquetas, directivas y macros. Sugerencias iniciales estáticas con catálogo de ISA y NASM versionado: `mov`, `rax`, `section`, `db`, `global`, `byte`/`dword`, etc. Filtrar por perfil: `r8` no se propone en IA-32, no sugerir AVX donde no se acredite. Etiquetas y símbolos locales se extraen del texto con alcance comprobado (incluido `.local` respecto de etiqueta no local); no prometer un LSP o tipos de C. No ofrecer sugerencias dentro de cadenas/comentarios salvo intención específica. Los reemplazos conservan prefijos, delimitadores y texto fuera del intervalo editado; probar `mo` → `mov`, `r1` → `r10`, `[rel ms` → `[rel msg` y una etiqueta local en dos ámbitos. Los errores semánticos provienen del ensamblador real, no de completar con éxito.

### Aislamiento, hosting y ciclo de vida

- Mantener sitio en Pages, artefactos versionados en origen separado de Workers Static Assets y ejecución en Worker del navegador bajo el documento aislado actual. No confundir Worker web con Cloudflare Worker de servidor. Carga perezosa del editor y del motor; no descargar Blink ni NASM al entrar al catálogo o a una ficha que no active práctica.
- Validar `postMessage` por origen y ventana remitente en el canal exterior; si el sandbox tiene origen opaco, usar un `MessageChannel` vinculado a la instancia y protocolo/nonce, no tratar `null` o `*` como autenticación. En Worker validar esquema, tamaño y fase del mensaje, versión e identidades; no usar datos del invitado como HTML. Texto de stdout/stderr se presenta como texto (secuencias ANSI solo mediante parser limitado si se implementa).
- Denegar red al invitado; no mapear FS real, entorno, cookies, credenciales, almacenamiento del host, dispositivos ni sockets. Virtual FS efímero limitado con rutas normalizadas, sin escapadas ni symlinks externos; herramientas y recursos de solo lectura; impedir acceso de binarios emulados a APIs del host fuera del adaptador. Revisar syscalls, hooks y operaciones del port; si no se puede confinar Blink, no se distribuye ese perfil. No aceptar binarios subidos ni parámetros arbitrarios de línea de comandos en la primera entrega.
- Límites iniciales propuestos por ejecución: fuente 64 KiB, stdin 16 KiB, stdout+stderr 64 KiB, FS temporal 8 MiB, memoria invitada 32 MiB si el motor lo permite, 5 s de ensamblado/enlace y 3 s de ejecución tras inicialización, presupuesto de instrucciones si el motor lo expone; límite independiente de preparación 15 s. Confirmar mediante estrés real y ajustar por dispositivo. Truncar salida indicando el motivo; no bloquear UI por inundación de mensajes. Macros expansivas y bucles deben ser cancelables también durante el ensamblado.
- Cancelar termina el Worker cuando no hay interrupción segura, recreándolo desde recursos ya cargados. Timeout, trap y fallo de inicialización conservan el código y permiten reintento. Sin persistencia de estado máquina entre runs; revocar puertos, buffers y referencias al cerrar perfil. Limitar una ejecución activa por panel; probar carreras, clics repetidos y cambios de ficha.
- Estados visibles: sin preparar, preparando con progreso si disponible, listo, ensamblando, enlazando, ejecutando, terminado, error, cancelado y timeout; fallback local permanece disponible. Foco inicial y devolución al disparador, navegación por teclado y atajo sin conflictos, lectura de diagnósticos accesible, salida desplazable, layout 320/390/768 px y escritorio, rotación, tema claro/oscuro. No obligar al lector a abrir un emulador externo para consultar una definición.

## 7. Secuencia de entregas y TDD

Cada punto se implementará por solicitud. Los IDs 2–8 corresponden al bloque editorial A/B; el contenido avanzado de 11–14 puede avanzar aunque el motor no supere 9. El punto 10 depende del cierre técnico positivo de 9; si no hay candidato acreditado queda bloqueado, no se reemplaza por ejecución fingida. El punto 15 amplía por familia, sin retrasar las fichas locales. Para cada punto guardar prueba roja y verde con la misma aserción funcional, comandos reales del repositorio, versiones, resultados y capturas/trazas pertinentes en `verification/asm-point-<n>.md` (ruta propuesta según convención de la guía).

| Punto | Entregable y alcance | Dependencias | Prueba roja | Criterio de cierre y evidencia |
| --- | --- | --- | --- | --- |
| 1 | Inventario de fuentes, árbol, claves, perfiles y contrato editorial; fixture de grupo Transferencia + Definición + MOV | Este SDD y contrato existente del repo | El generador/catálogo no reconoce `asm/transferencia/mov` y falta su ruta/índice | Fixture procesado por parser real, clave única, Definición primero, búsqueda `mov` y ruta directa renderizada; validar patrón existente, aprobar árbol antes de ampliar. |
| 2 | Fundamentos, Herramientas y Sintaxis | 1 | Faltan fichas, alias o ejemplo completo de inicio | Todas las rutas del bloque, comandos de instalación/ensamblado, hello reproducible con NASM y versión registrada; grupos contraídos, enlaces correctos. |
| 3 | Registros, Datos y memoria, Transferencia | 2 | Faltan fichas de subregistros, LEA/MOV y ejemplo de RIP; test de contenido no cumple | Casos zero-extension, sign-extension, little-endian, memoria/LEA y error de operandos ejecutados con herramientas locales; aserciones de bytes/registros, no solo código de salida. |
| 4 | Aritmética y Bits | 3 | No existen casos para CF/OF, división, máscaras y carry | Casos `0x7f+1`, `0xff+1`, IDIV -17/5, #DE, desplazamientos, rotaciones y aritmética multiprecisión; resultados observados y flags válidos; build. |
| 5 | Control de flujo y Pila | 4 | No hay comparación signed/unsigned, loop acotado ni retorno verificable | Jcc con operandos iguales y extremos; if/else, while, for; pila equilibrada, llamadas anidadas y recursión con caso base; preservar estado acordado. |
| 6 | Arreglos, estructuras y cadenas | 5 | El fixture vacío/offset/DF no tiene implementación o ejemplo | Casos de §4, matriz, offsets, estructura con padding, copia y solapamiento; pruebas de límites y retorno de DF según contrato. |
| 7 | Entrada/salida y variante ELF32 | 5, 6 | No existen ejemplos separados de syscalls x64/i386 ni retorno de error | Hello64 y hello32, read EOF, longitudes, errores y código de salida; ejecución i386 en entorno compatible registrado, o bloqueo explícito; no intercambiar registros de ABI. |
| 8 | ABI e interoperabilidad C (excepto variantes avanzadas) | 5–7 | Función externa o arnés de ABI ausentes | Compilar C + NASM; casos n=0 y extremos, preservación callee-saved, alineación antes de llamadas, `%al` en variádicas AMD64, retorno de i386 con toolchain multilib. |
| 9 | Spike de motor x64; alternativa si falla | 2, 3, 7 | Test end-to-end no puede ejecutar una edición local ni informar diagnóstico real | Procedimiento §5: fuente → bytes → ejecución, edición observable, error real, offline, métricas, licencia y confinamiento; documentar go/no-go por perfil/familia. |
| 10 | Integración mínima panel ASM x64 | 1, 9 positivo | Botón no activa perfil real; código editado no altera resultado o se pierde al navegar | Resultado de hello editado, persistencia, protocolo, recuperación, offline, carga perezosa, revisión, diagnósticos, cancelación, aislamiento; probar regresión SQL/Rust y perfiles existentes. |
| 11 | Preprocesador y módulos | 8 | Macros/includes/relocaciones no tienen fixtures | Ejemplos nativos ensamblados con expansión real y dos objetos; enlace con y sin PIE según requisitos; diagnóstico de símbolo y dependencia faltante. |
| 12 | Punto flotante y SIMD | 8 | Faltan casos IEEE/x87/SSE y guardia de capacidades | Casos exactos/tolerantes de §4, NaN unordered, x87 stack equilibrada, resultados empaquetados y CPUID; AVX condicionado por CPU/SO. |
| 13 | Dialectos, plataformas, ABI Microsoft/C++ y sistema | 8, 11 | No hay variantes diferenciadas ni error de instrucción fuera de perfil | Equivalente GAS Intel/AT&T ensamblado; Windows x64/MASM comprobado en toolchain apropiado o marcado pendiente; documentación de privilegios y formatos sin ejecución integrada engañosa. |
| 14 | Ejercicios integradores | 6–8 | No existe programa que calcule estadísticas completas ni maneje vacío | Fixtures §4, informe exacto `n=6 sum=19 min=-7 max=12` y vacío `n=0 sum=0 min=NA max=NA`; C/ASM y variantes locales con resultados verificables. |
| 15 | Ampliar práctica por familias x64 y evaluar i386 | 9, 10 para web; 4–8, 11–14 por familia | Ejemplo carece de prueba editada, estado real o cobertura de perfil | Habilitar P solo en matriz acreditada; i386 requiere spike propio con ELF32/ABI y offline; x87/SIMD según capacidades; pruebas de aislamiento y UI repetidas por nuevo motor. |
| 16 | Cierre editorial y regresión | Todos los puntos de contenido y los de práctica efectivamente aprobados | Auditoría detecta ruta huérfana, ficha sin Definición, ejemplo sin resultado o P no acreditado | Validación de catálogo completo, búsquedas, enlaces, navegación, favoritos, recientes, tipo/build, accesibilidad y tamaños; listado de pendientes y cobertura real publicada. |

### Estrategia de pruebas transversal

- **Contenido:** validar estructura de Markdown, claves minúsculas únicas por padre, rutas resolubles, primera ficha Definición, referencias de ejemplo y perfil, requisitos y resultados. Cada ejemplo marcado P debe corresponder a evidencia de motor/versión y una prueba de edición, no solo a un resultado guardado. No aplicar a ejemplos nativos la obligación de ejecutarse en navegador.
- **Semántica nativa:** ensamblar con NASM y enlazar los ELF de cada perfil usando sus comandos. Capturar stdout/stderr, estado de salida, registros y memoria por GDB o arnés; contrastar emulación contra nativo para valores definidos. En pruebas de errores, verificar fase y propiedad (p. ej. operandos no válidos, #DE), texto exacto solo si se fija la versión. Distinguir señales del SO de traps del emulador. Verificar toolchains locales ausentes antes de interpretar fallos.
- **Frontend:** unitarias del catálogo de sugerencias y reemplazos, almacenamiento por perfil/ejemplo, protocolo y revisiones; integración del panel con Worker real; E2E en navegador por rutas, navegación, edición, diagnóstico y offline. Mocks solo para pruebas del contrato, nunca para acreditar ejecución. Medir solicitudes previas y posteriores a activar práctica. Probar mensajes de origen incorrecto, salida excesiva, bucle infinito, acceso a rutas fuera del VFS, red y cancelación durante las distintas fases.
- **Regresión:** conservar comportamiento del panel SQL, Rust y otros perfiles, sesiones y borradores; comprobar TypeScript y build estático del sitio; usar scripts reales del `package.json`/CI cuando estén disponibles, sin inventar sus nombres. Ejecutar Chromium/Firefox/WebKit según la matriz disponible; teclado, foco y responsive. Registrar infraestructura no disponible como bloqueo, no como prueba funcional roja.

## 8. Decisiones pendientes y referencias

### Decisiones abiertas

| Decisión | Evidencia necesaria | Impacto |
| --- | --- | --- |
| Confirmar slug `asm`, títulos y gramática de claves/rutas de AllDoc | Revisar parser, catálogo, SDD de SQL/Rust y guía editorial en repositorio; fixture 1 | Punto 1 y navegación; no bloquea propuesta de temario |
| Versión efectiva NASM/ld del motor frente a 3.02 documental | Manifiesto y build reproducible; ejecutar corpus y revisar cambios entre versiones | 9–10, 15; etiquetar diferencias reales por ejemplo |
| Blink frente a NASM + Unicorn para práctica | Evidencia offline/edición/diagnósticos, memoria y confinamiento, licencias de binarios y fuentes | 9–10; fallback local si no acredita |
| Alcance IA-32 integrado | ELF32 e int 0x80 ejecutados con herramienta y emulador compatible, costo de carga | 7, 15; no frena x64 ni documentación de x86 |
| Visualización de estado y paso a paso | API del motor, puntos de captura, equivalencia con arnés nativo | 10, 15; mantener E para fichas sin observación requerida |
| Archivos múltiples/C en navegador | Toolchain C/libc y linker completos, límites de FS, pruebas ABI y aislamiento | Futura ampliación opcional; 8, 11 siguen nativos |
| CSP, CORS, licencias, plataforma de CI y presupuesto | Revisar despliegue real y políticas, confirmar hashes/licencias, dispositivos/mediciones | Bloquea distribución web, no redacción local |

Los archivos auxiliares `sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md` y `practice-runtime-deployment.md` se citan en la guía pero no estaban disponibles como documentos independientes en los materiales consultados. No se ha inspeccionado el repositorio de AllDoc; nombres de perfiles, límites, rutas de evidencias y campos de integración son propuestas a contrastar con su código real.

### Evidencia de ejecución disponible al redactar el SDD

Comprobación parcial en contenedor Linux x86-64, kernel `6.18.57`, GNU Binutils `2.44`, GCC `14.2.0` (Debian). NASM y GDB no estaban instalados. Se reescribieron únicamente las directivas y operandos necesarios para equivalentes GAS `.intel_syntax noprefix`; **no se ejecutaron los archivos NASM literales del documento**. Esto comprueba parte del comportamiento x64 y del ABI local, no la sintaxis de NASM ni el navegador.

| Prueba real | Comando utilizado (archivos equivalentes GAS) | Observación |
| --- | --- | --- |
| Hello64 | `as --64 hello64.s -o hello64.o; ld -m elf_x86_64 -o hello64 hello64.o; ./hello64` | stdout `Hola, ASM\n`, salida 0 |
| Escritura de EAX | `as --64 mov.s -o mov.o; ld -m elf_x86_64 -o mov mov.o; ./mov` | salida 42; valor completo de RAX no inspeccionado en GDB |
| Suma de vector desde C | `as --64 sum.s -o sum.o; gcc -Wall -Wextra -O2 main.c sum.o -o sum; ./sum` | stdout `19\n`, salida 0 (incluye comprobación de n=0) |
| Operandos inválidos | `as --64 bad.s -o bad.o`, fuente `.intel_syntax noprefix` y `mov [rax], [rbx]` | salida 1, `bad.s:2: Error: operand size mismatch for 'mov'` (diagnóstico de GAS, no NASM) |
| Hello32 | `as --32 hello32.s -o hello32.o; ld -m elf_i386 -o hello32 hello32.o; ./hello32` | ensamblado y enlace exitosos; ejecución bloqueada por `Exec format error`, salida del shell 126. Repetir en kernel/VM con IA-32. |

No se han corrido pruebas TDD en el repositorio, ni ensamblado NASM real, ni probado motores Wasm, licencias de bundles, builds de AllDoc o UI. Todo criterio no cubierto por la tabla queda pendiente. La guía exige que cada punto se implemente después de solicitarlo; este SDD no simula esos cierres.

### Fuentes adjuntas (base principal)

- **[GUIA]** `guia-sdd-lenguajes.md`, guía de AllDoc suministrada: §§1–8, estructura, práctica bajo demanda, TDD y formato del entregable.
- **[UOC]** Miquel Albert Orenga y Gerard Enrique Manonellas, *Programación en ensamblador (x86-64)*, UOC, PID_00218269, material asociado a febrero de 2015 según metadatos, `programacion-en-ensamblador-x86-64.pdf`. CC BY-SA 3.0 España. Capítulos y páginas de §1; referencia principal del árbol, NASM, direccionamiento y programación con C. Las figuras/tablas de pp. 12–17 ayudan a distinguir modos y memoria; pp. 80–81 muestran evolución de pila, útil para diseñar observación de estado, no para imponer un ABI. Corregir las precisiones indicadas en §1 con documentación oficial.
- **[CARTER]** Paul A. Carter, *Lenguaje Ensamblador para PC*, traducción Leonardo Rodríguez Mújica, 9 de agosto de 2007 (copyright original 2001–2004), `lenguaje-ensamblador-para-pc.pdf`. IA-32/80386 y NASM; caps. 1–7 para representación, enteros, bits, subprogramas, arreglos, cadenas, x87 y estructuras. Respetar condiciones de reproducción del prefacio. Las explicaciones y ejemplos aquí son originales, no una redistribución de sus prácticas.
- **[QT]** Sergio Barrachina Mir et al., *Introducción a la arquitectura de computadores con QtARMSim y Arduino*, 2020, CC BY-SA 4.0, `introduccion-a-la-arquitectura-de-computadores-con-qtarmsim-y-arduino.pdf`, cap. 1 y ap. D, exclusivamente fundamentos generales.
- **[PI]** Antonio José Villena Godoy, Rafael Asenjo Plaza y Francisco J. Corbera Peña, *Prácticas de ensamblador basadas en Raspberry Pi*, Universidad de Málaga, `practicas-de-ensamblador-basadas-en-raspberry-pi.pdf`, prólogo y caps. 1–5, ARMv6, licencia CC BY-NC-ND 4.0. Identificado para exclusión de contenido ARM; no se adapta material de sus prácticas.
- **[AVR]** Felipe Santiago Espinosa, *El Microcontrolador ATMega328P de Microchip: Programación en Ensamblador, Lenguaje C y un enlace con Arduino*, UTM, 1.ª ed., 19-11-2021, `atmega328p-ensamblador-c-arduino.pdf`. Caps. 2–3 y ap. B, ISA AVR; excluido del temario.

### Documentación oficial y referencias de implementación complementarias

Consulta web para contrastar el alcance y localizar referencias técnicas, 2026-11-29. Los manuales dinámicos se fijarán a una revisión concreta con hash en punto 1/9 según su uso; no se certifica aquí la totalidad del repertorio ni se han reproducido pruebas de los proveedores.

- **[INTEL]** [Intel 64 and IA-32 Architectures Software Developer’s Manuals](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html), vols. 1 (modelo de programación), 2 (instrucciones y flags), 3 (modos, protección y excepciones). Referencia normativa para efectos, restricciones y arquitectura. Revisión exacta del manual a congelar en punto 1.
- **[NASM]** [Documentación y versiones](https://www.nasm.us/docs.html), versión 3.02 visible al consultar; [cap. 1](https://www.nasm.us/doc/nasm01.html) licencia y formatos, [cap. 3](https://www.nasm.us/doc/nasm03.html) sintaxis, [cap. 8](https://www.nasm.us/doc/nasm08.html) directivas `BITS`, `DEFAULT` y formatos relacionados. Referencia de sintaxis y empaquetado; revisar changelog de la versión real al fijar toolchain.
- **[ABI64]** [System V x86-64 psABI](https://gitlab.com/x86-psABIs/x86-64-ABI/-/tree/master), §3.2 convenciones de llamada y apéndice A Linux. **[ABI32]** [i386 psABI](https://gitlab.com/x86-psABIs/i386-ABI), convención de llamadas y ELF. Repositorios de especificación; revisión concreta pendiente de fijación. Los ejemplos SysV x64 enteros usan `RDI, RSI, RDX, RCX, R8, R9`, retorno `RAX`, preservan `RBX, RBP, R12–R15`, restauran `RSP`; `RSP` alineado a 16 antes de `call`, al entrar ordinariamente `RSP mod 16=8`. En i386 se enseñan argumentos de pila, retorno EAX y preservación correspondiente; confirmar alineación y variantes con la psABI fijada.
- **[LINUX]** [Linux man-pages, syscall(2)](https://man7.org/linux/man-pages/man2/syscall.2.html), tablas de arquitectura; números de syscalls se contrastarán también con cabeceras `asm/unistd_64.h` y `asm/unistd_32.h` del entorno fijado. AMD64: `RDI, RSI, RDX, R10, R8, R9`; i386: `EBX, ECX, EDX, ESI, EDI, EBP`. No confundir retorno negativo del syscall crudo con `errno` del wrapper C.
- **[GAS]** [GNU as](https://sourceware.org/binutils/docs/as.html), i386 dependent features, Intel/AT&T; [GNU Binutils](https://www.sourceware.org/binutils/docs/binutils.html), herramientas de objetos. Versión local comprobada 2.44. [GCC x86 options](https://gcc.gnu.org/onlinedocs/gcc/x86-Options.html), `-masm=intel`, `-m32` y ABI.
- **[MS]** [Microsoft x64 calling convention](https://learn.microsoft.com/en-us/cpp/build/x64-calling-convention?view=msvc-170), cuatro posiciones iniciales, enteros en RCX/RDX/R8/R9, shadow space de 32 bytes y alineación; documentación comparativa, no prueba MSVC. No reutilizar la red zone SysV en Microsoft x64.
- **[UNICODE]** Unicode Standard, [sitio oficial](https://www.unicode.org/standard/standard.html), codificación UTF-8; referencia complementaria para el punto 3, fijar edición cuando se redacte (no auditada en esta sesión).
- **[PLAY]** [robalb/x86-64-playground](https://github.com/robalb/x86-64-playground), [diseño](https://github.com/robalb/x86-64-playground/blob/master/docs/design.md), [demo independiente](https://x64.halb.it/). README documenta NASM/GNU Binutils/Fasm, ejecución y depuración client-side en Blink WASM; repositorio ISC, licencias de terceros separadas. Versión de binarios internos pendiente.
- **[BLINK]** [jart/blink](https://github.com/jart/blink), emulación Linux x86-64, ISC. No usar tamaño del binario nativo como estimación de bundle web.
- **[UNICORN]** [unicorn-engine/unicorn](https://github.com/unicorn-engine/unicorn), x86 16/32/64, GPLv2; [releases](https://github.com/unicorn-engine/unicorn/releases), 2.1.4 como referencia de candidato, no versión Wasm comprobada.
- **[V86]** [copy/v86](https://github.com/copy/v86), emulador PC x86 en navegador; README excluye kernels 64-bit. BSD simplificada; imagen invitada a seleccionar y auditar.
- **[CF]** [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/), límite de 25 MiB por asset; [CF-HEADERS] [Static Assets headers](https://developers.cloudflare.com/workers/static-assets/headers/), configuración de headers. **[CSP]** [MDN Content-Security-Policy: script-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src), referencia de implementación a comprobar contra CSP real en punto 9.
