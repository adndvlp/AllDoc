# AllDoc — SDD de ASM ARM

**Estado:** propuesta para revisión; no implica implementación ni acreditación del runtime.  
**Identidad propuesta:** `asm-arm` · **Área:** Lenguajes · **Fecha:** 2026-11-29.  
**Base didáctica:** ARM de 32 bits (ARMv6 y Thumb Cortex-M0); ampliación a Cortex-M3 y ARM de 64 bits (AArch64).  
**Fuentes:** manuales adjuntos [F1–F5], documentación oficial [R1–R8] y documentación de herramientas [M1–M9], identificadas en §8. Las decisiones de diseño son propuestas; los resultados indicados son criterios de aceptación salvo los expresamente observados en §8.3.

## 1. Punto de partida y alcance

### 1.1 Objetivo

Incorporar una referencia práctica de ensamblador ARM que permita consultar una instrucción, conocer sus operandos y efectos, entender cómo se transforma un programa en código máquina y practicar sobre registros, memoria y control de flujo. El lector podrá pasar de programas pequeños a subrutinas, interoperabilidad con C y, en bloques separados, aplicaciones Linux y sistemas embebidos.

No existe una versión única de «ASM» independiente de la CPU: la ISA define instrucciones y efectos; el ensamblador transforma texto y directivas en código objeto; el enlazador resuelve símbolos y reubicaciones; el cargador, sistema operativo o firmware prepara la ejecución; y la ABI define contratos entre funciones y componentes. WebAssembly será, en su caso, el formato del motor anfitrión, **no** el destino del código ARM del lector.

**Prerrequisitos:** operaciones aritméticas elementales; no se exige C ni experiencia en electrónica para el primer bloque. Se enseñarán binario, hexadecimal, complemento a dos y memoria antes de usarlos. Para los grupos de ABI/C se requiere C básico (tipos, punteros, funciones); para hardware, conocimientos básicos de GPIO y lectura del manual de la placa.

### 1.2 Perfiles de referencia

Se propone GNU assembler (`gas`, sintaxis unificada UAL para A32/T32, sintaxis A64 para 64 bits) como referencia editorial, en little-endian. GNU Binutils 2.44 es una versión de referencia propuesta para fijar una primera matriz reproducible, no una afirmación sobre la última versión disponible. Se comprobarán los comandos con la versión efectivamente instalada y se fijará por perfil la versión del ensamblador de navegador. La nomenclatura A32/T32/A64 y sus diferencias se contrastan con [R1, R2, R3]; las directivas con [R4].

| Perfil (clave estable propuesta) | ISA / objetivo | Uso en AllDoc | Límites |
| --- | --- | --- | --- |
| `armv6-a32` | ARM1176JZF-S, ARMv6 con extensiones del procesador; A32, registros de 32 bits | Perfil principal; fundamentos y Raspberry Pi original; Linux EABI o CPU aislada según el ejemplo | No asumir Thumb-2, división hardware ni NEON; VFP requiere perfil explícito |
| `armv6m-thumb` | ARMv6-M, Cortex-M0, T32 de repertorio restringido | Variante pedagógica desde el inicio, según QtARMSim | No equivale a A32; restricciones de operandos y codificación; no ARM state |
| `armv7m-thumb` | ARMv7-M, Cortex-M3, T32/Thumb-2 | Ampliación y Arduino Due ATSAM3X8E | No A32; sin FPU en Cortex-M3; periféricos específicos |
| `armv8a-a64` | ARMv8-A, AArch64, A64, base de enteros | Ampliación moderna ARM64; Linux ELF64 | No equivale a x86-64 ni ejecuta automáticamente A32; SIMD/FP solo en su bloque |
| `armv7a-a32` | ARMv7-A, A32 (perfil auxiliar) | Comparativas y eventual uso externo de CPUlator | No sustituye silenciosamente ARMv6 ni valida sus restricciones |

ARMv6 y ARMv6-M no son intercambiables: el primer manual usa ARM1176JZF-S en Raspberry Pi con BCM2835 [F1, cap. 1, §1.1.1]; el segundo trabaja un subconjunto Thumb de Cortex-M0 y después Cortex-M3 de Arduino Due [F2, caps. 2–7 y §9.3, p. 220 impresa]. En AArch64, los registros `x0`–`x30` tienen vistas `w0`–`w30`, y escribir una vista W pone a cero la mitad superior; SP y los registros cero tienen reglas propias. A64 codifica instrucciones de 32 bits aunque opere con datos de 64 bits [R1]. No se usará la expresión «Thumb de 16 bits» para sugerir que sus registros tienen 16 bits o que todas sus instrucciones ocupan 16 bits.

**Entornos separados de ISA:** `cpu` (memoria/registros aislados), `linux-eabi` (ARM de 32 bits), `linux-aarch64` (ARM64), `qtarmsim` (firmware docente), `raspi-bcm2835` (bare metal), `arduino-due` (bare metal o proyecto Arduino, según ficha). Una instrucción puede ser compatible con varias ISA, pero un programa con `svc`, `printf`, GPIO o firmware no es portable solo por compartir ISA. No se mezclarán convenciones de llamada de aplicación y del kernel.

### 1.3 Inventario y destino del material inicial

Las páginas de las referencias F1 y F2 son las impresas en el libro (no el índice físico del PDF). No se proporcionó un temario ARM de AllDoc anterior que deba migrarse.

| Material | Alcance real y uso | Destino / ajustes |
| --- | --- | --- |
| [F1] Prácticas de ensamblador basadas en Raspberry Pi, cap. 1, pp. 1–30 | ARMv6, GNU, registros, flags, aritmética, lógica, desplazamientos, multiplicación, GDB | G01–G05, G07, G13: mantener la progresión; separar arquitectura, sintaxis y herramientas; sustituir las instrucciones de instalación antiguas por comandos reproducibles |
| [F1] cap. 2, pp. 31–54 | Direccionamiento, datos, saltos, traducción de estructuras, vectores | G06–G09: separar acceso y representación de datos de algoritmos |
| [F1] cap. 3, pp. 55–82 | Pila, `ldm`/`stm`, AAPCS, C, recursión, mínimo y ordenación | G10–G12, G14: desglosar contrato ABI, marcos de pila, macros y proyectos |
| [F1] caps. 4–5, pp. 83–143, apéndices A–D | Bare metal, BCM2835, GPIO, timer, IRQ/FIQ, macros de vectores, placa auxiliar y bootloader | G17–G18: documentar por placa; no reutilizar direcciones de memoria en otras Raspberry Pi; no hacer obligatorio el bootloader histórico |
| [F2] Introducción a la arquitectura de computadores con QtARMSim y Arduino, cap. 1 y ap. D | CPU, memoria, buses, representación numérica | G01–G02: extraer prerrequisitos; no convertir la sección Lenguajes en tratado completo de arquitectura |
| [F2] caps. 2–5, pp. 37–148, ap. E | Sintaxis Thumb, constantes, datos, carga/almacenamiento, transformación y saltos | G03–G09: conservar la secuencia de prácticas, marcar restricciones Cortex-M0; aislar firmware en G15 |
| [F2] caps. 6–7, pp. 149–186, ap. B | Subrutinas, paso de parámetros, pila y estructuras de programación | G09–G12: completar reglas de ABI con documentación oficial |
| [F2] caps. 8–10, pp. 189–266, ap. A, pp. 271–312, ap. C | E/S, Arduino Due, PIO, temporizadores, interrupciones, DMA y firmware del simulador | G15, G17, G19: distinguir QtARMSim, Arduino Due y hardware real; ampliar por separado con Cortex-M3 |
| [F3] ATmega328P (2021) | AVR de 8 bits; Arduino Uno | Fuera del temario ARM. No importar registros, instrucciones, mapas ni vectores AVR |
| [F4] Programación en ensamblador (x86-64) | x86-64, C y manual de instrucciones | Excluido como fuente técnica y curricular de ARM |
| [F5] Lenguaje Ensamblador para PC (2007) | IA-32, NASM, entorno PC | Excluido como fuente técnica y curricular de ARM |
| [R1–R8] Complementos oficiales | ISA, ABI, GNU, Linux y ejecución en sistemas modernos | Completar G10–G16 y G20–G22, especialmente A64, no desarrollado por los libros adjuntos |

La licencia de F1 es CC BY-NC-ND 4.0; F2, CC BY-SA 4.0. Se usarán como referencias, con atribución y ejemplos redactados desde cero, sin copiar sus ejercicios, tablas, diagramas ni firmware. Si se decide incorporar material derivado o código de terceros, resolver antes sus permisos y obligaciones de redistribución.

### 1.4 Bloques de publicación

| Bloque | Grupos | Alcance |
| --- | --- | --- |
| B1 | G01–G05 | Fundamentos, representación, sintaxis, registros y aritmética; primeras fichas A32 y variantes Thumb compatibles |
| B2 | G06–G09 | Bits, memoria, datos, control de flujo y recorridos |
| B3 | G10–G14 | Subrutinas, pila, AAPCS32, proyectos, GNU/GDB y C |
| B4 | G15–G16 | Firmware docente y Linux ARM EABI; E/S y procesos |
| B5 | G20–G22 | AArch64 moderno (prioridad sobre periféricos avanzados si se aprueba el alcance) |
| B6 | G17–G19 | Cortex-M3, Raspberry Pi bare metal, Arduino Due e interrupciones |
| B7 | G23 | Extensiones, concurrencia y rendimiento con requisitos explícitos |

Cada bloque puede publicarse con pasos locales antes de disponer de runtime web. Quedan fuera: x86/x64, AVR, NASM, sistemas operativos completos, drivers de producción, arquitectura RISC-V, cobertura exhaustiva de instrucciones privilegiadas, SVE/SME, TrustZone, GPU y dependencias específicas no verificadas. Se prevé SIMD/FP introductorio en B7, no una referencia completa de extensiones.

## 2. Temario y dependencias

### 2.1 Árbol del catálogo

Cada fila es un grupo y enumera sus fichas hijas en orden; el texto antes del paréntesis es el título visible y el texto entre backticks es la clave local. G01–G23 y B1–B7 son identificadores de planificación internos, nunca títulos del sitio. Todas las fichas **Definición** tienen clave local `definicion` y clave global compuesta por grupo y ficha. Las fichas de instrucción se agrupan por consulta habitual, no por opcode binario; las variantes de una instrucción comparten ficha salvo cuando sus reglas arquitectónicas sean sustancialmente distintas.

| Grupo · clave | Fichas (título — clave) | Prerrequisitos · bloque |
| --- | --- | --- |
| G01 Arquitectura ARM (`arquitectura`) | Definición (`definicion`); ISA y código máquina (`isa`); CPU y ciclo de instrucción (`cpu`); RISC y load/store (`load-store`); A32, T32 y A64 (`conjuntos-instrucciones`); Perfiles y versiones (`perfiles`); Memoria y buses (`memoria-buses`); ISA, ABI y entorno (`isa-abi-entorno`) | Ninguno · B1 |
| G02 Representación de datos (`representacion`) | Definición (`definicion`); Binario y hexadecimal (`bases`); Byte, halfword, word y doubleword (`tamanos`); Enteros sin signo (`sin-signo`); Complemento a dos (`complemento-a-dos`); Carry y overflow (`carry-overflow`); Little-endian (`endianness`); ASCII y cadenas de bytes (`ascii`) | G01 · B1 |
| G03 Sintaxis y estructura (`sintaxis`) | Definición (`definicion`); Mnemónicos, operandos y comentarios (`operandos`); Etiquetas y símbolos (`etiquetas`); Inmediatos (`inmediatos`); `.syntax unified`, `.arch` y `.cpu` (`arquitectura-directivas`); `.arm`, `.thumb`, `.thumb_func` (`estado-directivas`); `.text`, `.data`, `.bss`, `.rodata` (`secciones`); `.global`, `.type`, `.size` (`simbolos`); `.equ` y `.set` (`constantes`); Primer programa (`primer-programa`) | G01–G02 · B1 |
| G04 Registros y estado (`registros`) | Definición (`definicion`); R0–R12 (`registros-generales`); SP, LR y PC (`sp-lr-pc`); CPSR y APSR (`estado`); N, Z, C y V (`nzcv`); Sufijo S (`sufijo-s`); MOV y MOVS (`mov`); MVN y MVNS (`mvn`); NOP (`nop`) | G01–G03 · B1 |
| G05 Aritmética entera (`aritmetica`) | Definición (`definicion`); ADD y ADDS (`add`); ADC y ADCS (`adc`); SUB y SUBS (`sub`); SBC y SBCS (`sbc`); RSB y negación (`rsb`); CMP (`cmp`); CMN (`cmn`); MUL y MULS (`mul`); MLA y MLS según ISA (`mla-mls`); UMULL y SMULL (`multiplicacion-larga`); División entera (`division`); Aritmética de varias palabras (`multiprecision`) | G02–G04 · B1 |
| G06 Lógica y bits (`bits`) | Definición (`definicion`); AND (`and`); ORR (`orr`); EOR (`eor`); BIC (`bic`); TST (`tst`); TEQ (`teq`); LSL (`lsl`); LSR (`lsr`); ASR (`asr`); ROR y RRX (`ror-rrx`); Máscaras (`mascaras`); Extensión SXTB/SXTH y UXTB/UXTH (`extension`); REV y orden de bytes (`rev`) | G04–G05 · B2 |
| G07 Memoria y direccionamiento (`direccionamiento`) | Definición (`definicion`); Direcciones y punteros (`punteros`); Alineación (`alineacion`); LDR (`ldr`); STR (`str`); LDRB y STRB (`byte`); LDRH y STRH (`halfword`); LDRSB y LDRSH (`carga-signo`); Offset inmediato y por registro (`offset`); Preindexado y postindexado (`indexado`); Offset escalado (`escalado`); ADR y LDR =expresión (`direcciones-literales`); Pools de literales y `.ltorg` (`literal-pool`); LDM y STM (`ldm-stm`) | G03–G06 · B2 |
| G08 Datos y estructuras (`datos`) | Definición (`definicion`); `.byte`, `.hword`, `.word` (`datos-numericos`); `.ascii` y `.asciz` (`cadenas`); `.space` y `.zero` (`reserva`); `.balign` y `.p2align` (`alinear-datos`); Variables y constantes en memoria (`variables`); Vectores (`vectores`); Matrices por filas (`matrices`); Registros de datos y padding (`estructuras`); Límites de acceso (`limites`) | G02, G07 · B2 |
| G09 Control de flujo (`control-flujo`) | Definición (`definicion`); B y BX (`b-bx`); Condiciones EQ/NE (`eq-ne`); Comparación con signo LT/LE/GT/GE (`condiciones-signo`); Comparación sin signo LO/LS/HI/HS (`condiciones-sin-signo`); MI/PL, VS/VC (`otras-condiciones`); Ejecución condicional A32 (`predicacion`); If y else (`if-else`); While (`while`); Do-while (`do-while`); For (`for`); Suma y mínimo de vector (`recorrido`); Búsqueda lineal (`busqueda-lineal`) | G05–G08 · B2 |
| G10 Subrutinas (`subrutinas`) | Definición (`definicion`); BL y BLX según perfil (`bl-blx`); Retorno BX LR (`retorno`); Función hoja (`funcion-hoja`); Llamadas anidadas (`llamadas-anidadas`); Parámetros y retorno (`parametros`); Recursión y caso base (`recursion`) | G04, G07, G09 · B3 |
| G11 Pila y marcos (`pila`) | Definición (`definicion`); Stack pointer y pila descendente (`stack-pointer`); PUSH y POP (`push-pop`); Guardar LR (`guardar-lr`); Marco de activación (`marco`); Variables locales (`locales`); Alineación de pila (`alineacion-pila`); Restauración de registros (`restauracion`) | G07, G10 · B3 |
| G12 ABI de 32 bits e interoperabilidad (`aapcs32`) | Definición (`definicion`); Registros de argumentos y retorno (`argumentos`); Caller-saved y callee-saved (`preservacion`); Parámetros en pila (`argumentos-pila`); Alineación en interfaz pública (`interfaz-publica`); Funciones desde C (`desde-c`); Llamar a C desde ASM (`llamar-c`); Estructuras y retorno de agregados (`agregados`); ABI soft-float y hard-float (`abi-float`) | G08, G10–G11; C para las variantes mixtas · B3 |
| G13 Herramientas y depuración (`herramientas`) | Definición (`definicion`); Ensamblar con GNU as (`gnu-as`); Enlazar con ld/GCC (`enlazado`); ELF y secciones (`elf`); Símbolos y reubicaciones (`reubicaciones`); objdump, readelf y nm (`inspeccion`); GDB y breakpoints (`gdb`); Step, registros y memoria (`paso-a-paso`); Errores de ensamblado y enlace (`diagnosticos`); C a ASM con `gcc -S` (`gcc-s`) | G03; G07–G12 para ejercicios avanzados · B3 |
| G14 Organización de proyectos (`proyectos`) | Definición (`definicion`); Archivos `.s` y `.S` (`archivos`); `.include` (`include`); `.macro` y `.endm` (`macros`); Símbolos externos (`externos`); Makefile (`makefile`); Algoritmo de ordenación (`ordenacion`); Proyecto vector ASM+C (`proyecto-vector`) | G08–G13 · B3 |
| G15 QtARMSim (`qtarmsim`) | Definición (`definicion`); Preparación y primer programa (`instalacion`); Registros y memoria del simulador (`inspeccion`); Firmware y sus funciones (`firmware`); Consola LCD virtual (`lcd-virtual`); División asistida por firmware (`division-firmware`); Diferencias con GNU y hardware (`compatibilidad`) | G03–G11 · B4 |
| G16 Linux ARM EABI (`linux-arm`) | Definición (`definicion`); `_start` frente a `main` (`entrada`); SVC y ABI de syscall (`svc`); `exit` (`exit`); `write` (`write`); `read` (`read`); libc y `printf` (`libc`); Errores y retorno (`errores`); QEMU user-mode (`qemu`) | G07, G10–G13 · B4 |
| G20 AArch64: registros e instrucciones (`aarch64`) | Definición (`definicion`); Xn, Wn, SP y XZR/WZR (`registros-a64`); NZCV (`nzcv-a64`); MOVZ/MOVK/MOVN e inmediatos (`inmediatos-a64`); ADD/SUB/ADC/SBC (`aritmetica-a64`); MUL/MADD/MSUB (`multiplicacion-a64`); SDIV/UDIV (`division-a64`); AND/ORR/EOR/ANDS (`logica-a64`); LSL/LSR/ASR/ROR (`desplazamientos-a64`); CSEL y variantes (`csel`); B.cond, CBZ/CBNZ, TBZ/TBNZ (`saltos-a64`) | G01–G09 · B5 |
| G21 AArch64: memoria y ABI (`aapcs64`) | Definición (`definicion`); LDR y STR por ancho (`cargas-a64`); LDRSW y extensiones (`extension-a64`); ADR y ADRP (`adrp`); LDP y STP (`pares`); BL, BLR y RET (`llamadas-a64`); Argumentos y retorno AAPCS64 (`argumentos-a64`); Registros preservados (`preservacion-a64`); Pila y alineación de 16 bytes (`pila-a64`); Funciones con C (`c-a64`) | G07–G12, G20 · B5 |
| G22 Linux AArch64 (`linux-aarch64`) | Definición (`definicion`); ELF64 y herramientas cruzadas (`elf64`); SVC y registros de syscall (`svc-a64`); `exit` (`exit-a64`); `write` (`write-a64`); `read` (`read-a64`); QEMU AArch64 (`qemu-a64`); Proyecto equivalente ARM32/ARM64 (`proyecto-a64`) | G13, G16, G20–G21 · B5 |
| G17 Bare metal y Cortex-M3 (`bare-metal`) | Definición (`definicion`); Arranque sin OS (`arranque`); Linker script y mapa de memoria (`linker-script`); Tabla de vectores (`vectores-excepcion`); MMIO (`mmio`); Polling (`polling`); Thumb-2 y formas `.w` (`thumb-2`); IT, CBZ y CBNZ (`control-thumb2`); MOVW/MOVT (`movw-movt`); SDIV/UDIV (`division-thumb2`); Excepciones ARMv6 vs Cortex-M (`excepciones`) | G03–G14 · B6 |
| G18 Raspberry Pi BCM2835 (`raspberry-pi`) | Definición (`definicion`); Modelo de placa y direcciones (`placa`); Imagen y carga (`imagen`); GPIO y selección de función (`gpio`); LED y pulsador (`led-pulsador`); System Timer (`timer`); IRQ y FIQ (`irq-fiq`); CPSR/SPSR y contexto (`contexto`); Vector de interrupción y retorno (`vector-retorno`); Proyecto LED temporizado (`proyecto-led`) | G17, G06–G11 · B6 |
| G19 Arduino Due ATSAM3X8E (`arduino-due`) | Definición (`definicion`); Cortex-M3 y entorno Arduino (`entorno`); PIO (`pio`); SysTick (`systick`); NVIC y prioridades (`nvic`); MSP/PSP, xPSR y EXC_RETURN (`contexto-m`); Rutina de excepción (`handler`); Temporizadores y RTC (`temporizadores`); DMA introductorio (`dma`); Proyecto pulsador y LED (`proyecto-due`) | G17, G06–G12 · B6 |
| G23 Extensiones y rendimiento (`extensiones`) | Definición (`definicion`); VFP y coma flotante (`vfp`); FP escalar A64 (`fp-a64`); Advanced SIMD/NEON introductorio (`neon`); Cargas y almacenes exclusivos (`exclusivos`); Barreras DMB/DSB/ISB (`barreras`); Alineación y acceso eficiente (`acceso-eficiente`); Medición y límites del simulador (`rendimiento`) | G12–G14, G20–G21; plataforma explícita por ejemplo · B7 |

En el orden de publicación G20–G22 preceden a G17–G19; los identificadores G permanecen estables. G13 se puede consultar anticipadamente desde la primera ficha de código. Para las instrucciones de G05–G07, una variante que requiere ARMv7, Cortex-M3 o A64 no se rotula como disponible en ARMv6: por ejemplo, división hardware no existe en el ARM1176JZF-S; G05 muestra una alternativa por software y enlaza las variantes de perfiles posteriores. El caso de división por cero se documentará por ISA y configuración, no como un único comportamiento universal.

### 2.2 Reglas de progresión y variantes

- En B1–B3, A32 es el texto base; T32 Cortex-M0 figura junto al concepto cuando sea soportado. Las restricciones de registros bajos, inmediatos, formas de dos operandos y efectos de flags se especifican para la codificación concreta. No afirmar que todas las instrucciones Thumb actualizan flags (véase [F2, §9.3] y contraste con [R2]).
- Diferenciar `ldr r0, [r1]` (carga desde memoria), `ldr r0, =expresion` (pseudoinstrucción del ensamblador) y `adr` (dirección calculada); no enseñar las tres como equivalentes [R4].
- Separar carry de overflow, signo de representación y comparación signed/unsigned. En una resta ARM, C representa ausencia de préstamo, no préstamo. Incluir casos de `CMP` que tengan diferentes resultados según se interprete el dato [R1–R2].
- Las familias A64 se reúnen en sus propios grupos porque cambian registros, direccionamiento, sintaxis condicional y ABI. Los enlaces de equivalencia desde A32 conducen a estas fichas, sin duplicarlas para otra sección.
- AAPCS32 básico: argumentos enteros iniciales en r0–r3, retorno entero simple en r0, preservar registros que exige la ABI (r4–r8, r10–r11 y r9 cuando el PCS aplicable lo exige), SP preservado y alineado a 8 bytes en interfaz pública. AAPCS64: argumentos enteros iniciales x0–x7, retorno entero simple x0, x19–x29 preservados, SP alineado a 16 bytes según ABI, x18 sujeto a plataforma. LR debe conservarse cuando su valor se necesite tras otra llamada. Los agregados y punto flotante requieren reglas adicionales [R5].

### 2.3 Ejercicios integradores

**B2 — análisis de un vector de enteros:** recorrer la semilla `[-3, 7, 0, -1, 7, 2]`, obtener suma 12, mínimo -3 y número de valores positivos 3. Usar carga por índice o incremento de puntero, comparaciones con signo y bucles. Probar vector vacío (suma y conteo 0, mínimo no definido; indicador de vacío explícito) y de un solo elemento. Resultado: registros o memoria según contrato de la ficha; no exigir una consola.

**B3 — biblioteca de estadísticas:** reutilizar el recorrido como funciones AAPCS32 y comprobarlas desde un `main.c`; verificar preservación de registros y SP, datos vacíos y duplicados. Requiere compilador cruzado con sysroot o Linux ARM32, C y GDB/QEMU opcionales. En B5 se añade implementación equivalente AAPCS64 con el mismo conjunto de pruebas y diferencias de ABI documentadas.

**B6 — señalización física:** programar un LED que cambie de estado por eventos de temporizador y pulsador, con perfiles distintos para Raspberry Pi BCM2835 y Arduino Due; medir el efecto, no inferir ciclos ni usar direcciones ajenas a la placa. Requiere hardware y preparación verificados; no candidato al navegador inicial.

## 3. Contrato editorial y navegación

### 3.1 Fuente y formato

Fuente propuesta: `specs/asm-arm.md`; el generador de AllDoc produce las fichas MDX. `##` identifica un grupo, `###` una ficha, `####` un ejemplo. Se mantienen **Clave**, **Definición**, **Búsqueda**, **Para recordar** y **Nota** cuando corresponda. El perfil del ejemplo, entorno, requisitos, efecto observable y evidencia son parte del ejemplo. El perfil es obligatorio para código ejecutable, no inferido a partir del resaltado `asm`.

Se propone añadir metadatos normalizados al catálogo (adaptar al esquema existente, no imponer un parser sin inspección): `languageId`, `groupId`, `conceptId`, `exampleId`, `isaProfile`, `environment`, `entry`, `files`, `expected`, `practiceStatus`, `engineVersion`, `evidenceRef`. Los nombres son conceptuales; la implementación debe reutilizar las interfaces existentes. Una ficha puede contener más de un ejemplo, y solo los acreditados reciben **Probar este ejemplo**. Cada instrucción especificará sintaxis, anchos, operandos, flags afectados/no afectados, efectos en memoria y restricciones relevantes. Cada error intencional tiene diagnóstico de referencia, línea esperada y corrección.

### 3.2 Ficha de muestra (fragmento literal de `specs/asm-arm.md`)

````markdown
## Aritmética entera

**Clave:** aritmetica

### Definición

**Clave:** definicion

**Definición:** Operaciones enteras sobre registros de la CPU. La anchura y la
codificación de cada instrucción determinan el resultado y sus indicadores.

**Búsqueda:** aritmética, suma, resta, ALU, integer arithmetic

**Para recordar:** Distingue resultado modular, carry y overflow.

### ADD y ADDS

**Clave:** add

**Definición:** ADD suma sus operandos y guarda el resultado en el registro
indicado. En A32, ADDS es la variante que actualiza N, Z, C y V.

**Búsqueda:** add, adds, suma, addition, acarreo, overflow, nzcv

**Para recordar:** En A32, ADD sin S no actualiza los flags. En Thumb para
Cortex-M0 se deben respetar las formas de operandos admitidas; ADDS es una
forma de suma que actualiza los indicadores.

**Nota:** La disponibilidad y la codificación de los inmediatos dependen
 del perfil. No utilizar una forma A32 como si fuera Thumb.

#### Sumar dos enteros

**Objetivo:** sumar 7 y 5 y observar el resultado.
**Perfil:** armv6-a32
**Entorno:** linux-eabi
**Requisitos:** GNU as/ld para ARM EABI y Linux ARM32 o QEMU user-mode.
**Archivo:** main.s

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
arm-linux-gnueabi-as -mcpu=arm1176jzf-s -o main.o main.s
arm-linux-gnueabi-ld -e _start -o main main.o
qemu-arm -cpu arm1176 ./main
printf 'Estado: %s\n' "$?"
```

**Resultado esperado:** estado de salida 12 (no imprime 12 por sí mismo).
Al cambiar `#5` por `#9`, estado 16.
**Práctica:** Ejecutar en tu entorno.
**Evidencia:** ensamblado y enlace contrastados con Clang/LLD 17; ejecución
Linux y comandos GNU/QEMU aún por acreditar. Referencias: R1, R4, R6.
````

### 3.3 Rutas, claves y búsqueda

Prefijo `/apuntes/lenguajes/asm-arm/` (slug propuesto; confirmar contra catálogo existente). Rutas objetivo: `/apuntes/lenguajes/asm-arm/aritmetica/definicion/`, `/apuntes/lenguajes/asm-arm/aritmetica/add/`, `/apuntes/lenguajes/asm-arm/direccionamiento/ldr/`, `/apuntes/lenguajes/asm-arm/aarch64/registros-a64/`. La identidad conceptual propuesta es `asm-arm:<grupo>:<ficha>` y la identidad de práctica añade `exampleId` y perfil; adaptar a la estrategia de claves del proyecto sin romper existentes.

Los grupos empiezan contraídos; la ruta directa abre el lenguaje y grupo activo, selecciona la ficha, y muestra su ubicación. No generar contenido duplicado si ARM aparece también en arquitectura o electrónica. Favoritos y recientes resuelven la clave canónica independientemente del acceso; el borrador se distingue por variante. Indexar mnemónicos sin distinguir mayúsculas, aliases `sp`/`r13` (solo AArch32), `aarch64`, `arm64`, `thumb-2`, `load/store`, `cpsr`, `nzcv`, y términos españoles. Búsquedas `ldr =`, `.word`, `bx lr`, `b.eq`, `invalid instruction` deben encontrar fichas pertinentes sin confundir perfiles; si hay alias semánticos, enlazar en lugar de duplicar resultados.

Pruebas: encabezados, claves válidas/únicas, Definición primera, enlaces internos resolubles, cobertura del árbol, navegación por ruta directa y recarga, búsqueda por tokens con puntuación, persistencia de favoritos y recientes, render MDX de bloques `asm` y `bash`, y ausencia de etiquetas de práctica integrada sin evidencia.

## 4. Datos, archivos y proyectos

### 4.1 Estado de la práctica y datos

No se propone una base de datos global al estilo SQL. La unidad de práctica es un programa autocontenido, con datos declarados en el propio código (`.data`, `.rodata`, `.bss`) o, cuando el ejemplo se centra en una función, una preparación de registros y memoria declarada y visible. El valor de los registros y memoria no se comparte entre programas. La semilla de vectores se reutiliza editorialmente, pero cada programa contiene su propia copia.

| Caso reproducible | Representación | Observación |
| --- | --- | --- |
| 7 y 5 | dos enteros de 32 bits | suma 12; edición de 5 a 9 produce 16 |
| `0xffffffff + 1` | unsigned32 | 0, Z=1, C=1, V=0, N=0 en ADDS |
| `0x7fffffff + 1` | signed32, complemento a dos | `0x80000000`, N=1, V=1, C=0, Z=0 en ADDS |
| `0x80`, `0xff`, `0x7f` | bytes | LDRB amplía con ceros y LDRSB con signo; `0xff` produce 255 o -1 |
| `0x12345678` | palabra little-endian | bytes `78 56 34 12` en orden ascendente |
| `[-3,7,0,-1,7,2]` | seis int32 alineados a 4 bytes | suma 12, mínimo -3, positivos 3; búsqueda de 7 en índices 1 y 4 (base cero) |
| vacío y `[42]` | vector, longitud 0 o 1 | nunca leer fuera de rango; suma 0/42; mínimo explícitamente no definido/42 |
| `[[1,2,3],[4,5,6]]` | int32, row-major | suma de segunda fila 15, desplazamiento de `[1][2]` = 20 bytes |
| `"ARM\n"` | bytes ASCII | cuatro bytes, cinco si se declara con `.asciz`; distinguir longitud y NUL |

Para A64 se añadirán los límites de 64 bits y prueba de escritura de Wn que limpia la mitad alta de Xn. En C se usarán `int32_t`/`uint32_t` e `int64_t`/`uint64_t`, sin asumir el tamaño de `long` en todos los ABI. Las direcciones concretas de las etiquetas pueden cambiar con el enlace; comparar valores o desplazamientos relativos, no direcciones absolutas innecesarias.

Persistencia: al cambiar de ejemplo, recuperar el borrador por clave de práctica, sin trasladar RAM, registros, pila, entrada/salida ni resultados de otro programa. **Ejecutar** ensambla el documento completo y prepara una instancia limpia; **Reiniciar ejecución** restaura la imagen y los registros iniciales de la revisión actual, mientras **Restaurar ejemplo** repone el texto original con confirmación si hay cambios. En depuración por pasos, conservar estado únicamente dentro de la sesión hasta ejecutar, cancelar, reiniciar o cambiar el perfil. Si se muestra una salida previa después de editar, marcarla como desactualizada y asociarla a su revisión. No habrá panel global **Datos** en esta versión; los datos embebidos se editan en código y se inspeccionan en Resultado → Memoria. Si un ejemplo posterior admite entrada controlada, su preparación será local al ejemplo y visible.

### 4.2 Entorno local de referencia

En GNU/Linux Debian/Ubuntu se propone instalar, según el bloque y disponibilidad de la distribución:

```bash
sudo apt install binutils-arm-linux-gnueabi gcc-arm-linux-gnueabi qemu-user gdb-multiarch
sudo apt install binutils-aarch64-linux-gnu gcc-aarch64-linux-gnu
sudo apt install binutils-arm-none-eabi gcc-arm-none-eabi qemu-system-arm gdb-multiarch
```

Registrar `as --version` de la herramienta cruzada concreta, `gcc --version`, `qemu-arm --version`, `qemu-aarch64 --version` y `gdb-multiarch --version`. No se presupone que una instalación `arm-linux-gnueabihf` ni un sysroot con requisito ARMv7 sean utilizables en ARM1176; comprobar arquitectura de todo el ejecutable y de las bibliotecas. Para funciones bare metal se usa `arm-none-eabi` sin Linux. En Linux ARM nativo se permiten herramientas equivalentes si producen la misma ISA/ABI; si el host no soporta esa ISA, se usa QEMU user-mode o una máquina ARM real. En macOS y Windows documentar GNU/Linux en VM/contenedor o toolchain cruzado; no usar Mach-O ni PE como si fueran ELF Linux. [R4–R7]

### 4.3 Proyectos y comandos

Las rutas siguientes son relativas a la carpeta de cada ejemplo descargable; se proponen como recursos del catálogo, no como archivos ya presentes en el repositorio. Los ejemplos simples constan de `main.s`; las dependencias y comandos se muestran junto al código. No exigir instalar QtARMSim ni QEMU para leer las fichas.

**Proyecto A — función Thumb sin sistema operativo (`thumb-suma/`).**

`sumar.s` contiene:

```asm
.syntax unified
.cpu cortex-m0
.thumb
.text
.global sumar
.type sumar, %function
.thumb_func
sumar:
    adds r0, r0, r1
    bx lr
.size sumar, .-sumar
```

Desde `thumb-suma/`:

```bash
arm-none-eabi-as -mcpu=cortex-m0 -mthumb -o sumar.o sumar.s
arm-none-eabi-objdump -dr sumar.o
```

Resultado esperado: objeto ARM ELF32 y desensamblado de una suma y retorno. Para observar r0=12 al ejecutar se requiere un harness que establezca r0=7, r1=5, SP válido y retorno a una dirección centinela en Thumb, o un programa equivalente compatible con QtARMSim. No se presenta un objeto `.o` como programa ejecutable. [F2, caps. 2 y 6; R2, R4–R5]

**Proyecto B — programa Linux ARM32 sin libc (`linux-suma/`).** Archivo `main.s` de §3.2. Ejecutar los comandos de esa ficha desde su directorio. Para GDB, en dos terminales del mismo directorio:

```bash
qemu-arm -cpu arm1176 -g 1234 ./main
```

```bash
gdb-multiarch ./main
# En GDB:
# target remote :1234
# break _start
# stepi
# info registers
```

El puerto de depuración es local; no exponerlo a internet. La comprobación de GDB debe demostrar el cambio de r0 tras la instrucción, no depender del color de la interfaz.

**Proyecto C — ASM+C (`vector/`).** Archivos `main.c` (harness), `suma.s` (función), `Makefile` (objetivos build/test/clean propuestos), sin dependencias de terceros distintas de la libc y toolchain.

`main.c`:

```c
#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
extern int32_t suma_vector(const int32_t *v, uint32_t n);
int main(void) {
    const int32_t v[] = {-3, 7, 0, -1, 7, 2};
    int32_t s = suma_vector(v, sizeof v / sizeof v[0]);
    printf("%d\n", (int)s);
    return s == 12 && suma_vector(NULL, 0) == 0 ? 0 : 1;
}
```

`suma.s` (perfil A32; suma modular de 32 bits; los datos del harness no desbordan el rango con signo):

```asm
.syntax unified
.cpu arm1176jzf-s
.arm
.text
.global suma_vector
.type suma_vector, %function
suma_vector:
    mov r2, #0
    cmp r1, #0
    beq fin
bucle:
    ldr r3, [r0], #4
    add r2, r2, r3
    subs r1, r1, #1
    bne bucle
fin:
    mov r0, r2
    bx lr
.size suma_vector, .-suma_vector
.section .note.GNU-stack,"",%progbits
```

Desde `vector/` (sysroot con libc y runtime ARMv6 compatibles):

```bash
arm-linux-gnueabi-gcc -march=armv6 -marm -mfloat-abi=soft -static -o vector main.c suma.s
qemu-arm -cpu arm1176 ./vector
```

Resultado esperado: stdout `12\n`, estado 0. Si la libc está construida para una ISA superior, reconstruir con sysroot adecuado o usar la plataforma explícita compatible; el comando no constituye evidencia de compatibilidad por sí solo. `make test` deberá ejecutar los mismos casos; agregar harness de preservación de registros antes de ampliar el ejemplo. Para A64, usar `main.c` idéntico y `suma-a64.s` con AAPCS64; los comandos serán `aarch64-linux-gnu-gcc -march=armv8-a -static -o vector64 main.c suma-a64.s` y `qemu-aarch64 ./vector64`, con sysroot correspondiente. La variante se implementará en B5.

**Proyecto D — Linux ARM64 mínimo (`linux-suma-a64/`).** `main.s`:

```asm
.arch armv8-a
.text
.global _start
_start:
    mov x0, #7
    add x0, x0, #5
    mov x8, #93
    svc #0
```

```bash
aarch64-linux-gnu-as -march=armv8-a -o main.o main.s
aarch64-linux-gnu-ld -e _start -o main main.o
qemu-aarch64 ./main
printf 'Estado: %s\n' "$?"
```

Resultado esperado: 12; al editar #5 a #9, 16. No depende de libc. Linux EABI ARM32 usa r7 para el número de syscall y r0 para el primer argumento/retorno; Linux AArch64 usa w8/x8 para el número y x0 para el primer argumento/retorno. No reutilizar números de syscall de una arquitectura en otra [R6].

**Proyectos de referencia de B6.**

- `stellaris-lm3s6965` (G17). El ZIP de Arranque sin OS contiene `reset.s`, `ejercicio.s`, `memoria.ld` y `Makefile`. Se enlaza para Stellaris LM3S6965EVB, con flash desde `0x00000000` y SRAM desde `0x20000000`. La máquina `lm3s6965evb` de QEMU system-arm permite arrancar el ELF y observar su SRAM con GDB. [Evidencia del punto 12](verification/asm-arm-point-12.md) · [QEMU, Stellaris](https://www.qemu.org/docs/master/system/arm/stellaris.html)
- `raspi-bcm2835/` (G18). El ZIP de Proyecto LED temporizado contiene `start.s`, `gpio.s`, `timer.s`, `memory.ld`, `Makefile`, `config.txt` y `README.md`. `make build` genera `kernel.elf` y `kernel.img` para Raspberry Pi Zero v1.3. El enlazador y la configuración fijan la entrada en `0x8000`. El README documenta la microSD y el cableado del LED en GPIO17 y el pulsador en GPIO27. El flujo `raspi0` de QEMU carga la imagen a esa dirección para depurar el startup y las IRQ. La medición del pulsador y del LED se hace en la placa. [Evidencia del punto 13](verification/asm-arm-point-13.md) · [Documentación de Raspberry Pi Zero](https://www.raspberrypi.com/documentation/computers/zero.html)
- `arduino-due/` (G19). El ZIP de Proyecto pulsador y LED contiene `start.s`, `pio.s`, `systick.s`, `memory.ld`, `Makefile` y `README.md`. `make build` genera `due.elf` y `due.bin` para la flash en `0x80000`, con Arm GNU Toolchain 13.3.Rel1 como referencia. El procedimiento de carga usa BOSSA `1.6.1-arduino` por el puerto USB de programación. PIOC IRQ13 inicia el antirrebote de D7/PC23 y SysTick mantiene el parpadeo del LED integrado D13/PB27. [Evidencia del punto 14](verification/asm-arm-point-14.md) · [Arduino Due](https://docs.arduino.cc/hardware/due)
- `extensiones/` (G23). Ocho fichas con recetas locales para VFPv2 en ARM1176 y para FP escalar, Advanced SIMD, accesos exclusivos, barreras y alineación en A64. La comparación de recorridos comprueba una suma común y cuenta instrucciones de bucle. La ficha explica cómo medir ciclos en el equipo que se quiere caracterizar. [Evidencia del punto 15](verification/asm-arm-point-15.md)

No se incluyen archivos físicos de los proyectos en este SDD único; sus contenidos completos y pruebas corresponden a los puntos de implementación. Los comandos GNU/QEMU indicados son referencias pendientes de ejecución aquí, con la evidencia parcial descrita en §8.3.

## 5. Ejecución y alternativas de navegador

### 5.1 Criterio de selección

La dificultad no es resaltar ASM ni ejecutar una demo: hay que ensamblar el texto ARM modificado, cargar las secciones y ejecutar código máquina en un entorno controlado. La práctica primaria puede observar registros, NZCV, memoria y finalización, sin simular Linux. Esto cubre más contenidos de los manuales que una consola de texto obligatoria. No inventar una implementación parcial de instrucciones en TypeScript como sustituto de la ISA; si se elige un simulador docente, anunciar su subconjunto y comprobarlo contra herramienta real.

**Candidato principal:** ensamblador LLVM MC compilado a WASM con un adaptador que emita objeto ELF o una imagen verificable + Unicorn en WASM para CPU aislada. Separar ambos motores para poder acreditar ensamblado y ejecución; WasmMC aporta un precedente concreto para la primera mitad, no garantiza integración lista, enlace de objetos ni compatibilidad completa con GNU. Requerir una prueba de arquitectura/CPU exacta antes de aceptar cualquier ejemplo Cortex-M0 o ARM1176. Si el port de LLVM no ofrece objetos o relocaciones, comenzar solo con fragmentos de `.text` autocontenidos y direcciones fijadas, o incorporar un enlazador WASM comprobado; nunca concatenar secciones ignorando reubicaciones. El diseño admite un segundo motor por perfil si comparte identidad y protocolo del panel.

### 5.2 Comparación de motores

Versiones indicadas como referencias iniciales, no como última versión del producto. Fijar release/commit, SHA-256, configuración de build y dependencias transitivas antes de desplegar. No se descargaron artefactos web ni se ejecutó una prueba en navegador en esta elaboración.

| Opción / referencia | Lo que documenta el proveedor | Limitaciones y decisión | Licencia y recursos |
| --- | --- | --- | --- |
| WasmMC / LLVM MC [M1] + Unicorn 2.1.4 [M2] | LLVM MC en navegador para A32, Thumb/Thumb-2 y AArch64, selección de CPU/features, errores del ensamblador; Unicorn ofrece ejecución ARM/ARM64, memoria y registros. El port WASM de Unicorn requiere build propio o evaluar el existente de [M4] | Principal para PoC; separar ensamblado de ejecución; comprobar emisión de objeto, relocaciones, perfiles y APIs. No hay libc, ELF loader ni syscall Linux garantizados por Unicorn. Versiones exactas LLVM/Emscripten del port: leer `LLVM_VERSION`, `EMSCRIPTEN_VERSION` del commit elegido | WasmMC Apache-2.0; LLVM y dependencias con sus avisos; Unicorn GPL-2.0, revisar obligaciones del binario distribuido y compatibilidad del conjunto. JS/WASM, manifiesto, licencias, tamaño y RAM por medir |
| Keystone 0.9.2 + Unicorn 2.1.4 [M2–M4] | Keystone ensambla ARM, Thumb y A64; existen demostraciones y ports Emscripten/WASM de la combinación | Alternativa para bloques de instrucciones, no asumir equivalencia GAS, emisión ELF, control exacto de CPU, macros, etiquetas externas ni linker. Port fijado por commit; verificar versión real de ambos núcleos | Keystone GPLv2 o licencia comercial según condiciones; Unicorn GPL-2.0. Revisar distribución. Medir dos módulos y memoria |
| ASim [M5] | Ensamblador/simulador A64 en JavaScript, subconjunto de opcodes, consola virtual y buffers de código; archivos `asim.min.js`, `asim.min.css` | Alternativa A64 ligera si acredita el subconjunto y puede aislarse/reutilizar CodeMirror; sin A32/Thumb, sin Linux ELF/libc implícitos. No confundir consola propia con syscall Linux | MIT; sin release publicado en repo consultado, fijar commit; medir JS, CSS si se utiliza y RAM |
| QtARMSim / ARMSim 2.0.4 [M6] | GUI local y motor ARMSim; la versión indicada integra un módulo Python que no necesita un servidor externo separado; fuente docente Cortex-M0 | Referencia local y alternativa experimental para Thumb. Habría que portar dependencias de ensamblado/ejecución a navegador, p. ej. evaluar módulo Python en Pyodide sin Qt; no hay prueba de ello ni de que toolchain nativo funcione en WASM. Firmware propio, no Linux | GPLv3+ para QtARMSim/ARMSim; componentes como Qfplib con licencia propia; auditar por archivo, no copiar firmware automáticamente. Medir Python/WASM si se adopta |
| CPUlator ARMv7 [M7] | Simulador en navegador con carga de ELF estático y modelos de dispositivos, pero su botón de ensamblado usa GNU as en servidor | Recurso externo, no integración AllDoc. Compilar en servidor incumple el contrato local; ARMv7 no acredita ARMv6 ni Cortex-M. Se puede estudiar su cargador solo si permiso y licencia lo permiten | Servicio externo; versión, derechos de redistribución y artefactos pendientes; no incluir en assets ni enviar código sin acción del lector |
| GNU as/ld + QEMU user/system [R4, R7] | Toolchain y emulación local, ELF Linux, posibilidad de emular máquinas soportadas | Referencia local/diferencial. QEMU user-mode no emula placa ni periféricos físicos. No se propone port de un Linux completo al navegador inicialmente | GPL y licencias de componentes; instalación por sistema; no recursos web en B1–B7 |

Los proyectos mixtos con C necesitarían compilador, linker, sysroot y runtime compatibles, no solo el ensamblador. Se mantienen locales. En la CPU aislada no existe una biblioteca estándar ARM automática, filesystem del anfitrión, red, stdin real, GPIO ni soporte de firmware por defecto. Los ejemplos que llamen a un servicio virtual solo podrán activarse con un perfil/contrato explícito, sus límites y pruebas propias.

### 5.3 Matriz de cobertura por familia

Situación inicial: **ningún ejemplo** tiene todavía acreditación AllDoc. `Local` significa mostrar **Ejecutar en tu entorno** hasta que se cumplan los criterios; no supone que los comandos ya estén probados. Las filas indican familias, y el catálogo conservará una decisión por ejemplo y variante.

| Ejemplo / familia | Requisitos | Evidencia en navegador | Acción prevista inicial | Comprobación pendiente |
| --- | --- | --- | --- | --- |
| G03–G06 A32: MOV, ADD, flags, CMP, bits | ensamblador A32 + CPU ARM1176 o modelo cuya equivalencia esté demostrada | candidato [M1–M4] | Local; primera familia a acreditar | edición cambia registro; C/V correctos; rechazo de instrucción no soportada |
| G03–G06 Thumb Cortex-M0 | ensamblador con CPU Cortex-M0, emulador Thumb/M-class válido | candidato sin validar | Local | operandos bajos, flags, BL y rechazo de ARM/Thumb-2 no compatible |
| G07–G09 cargas, datos, saltos y bucles | etiquetas, memoria, secciones, alineación; linker si se requiere | candidato | Local | lectura/escritura, literal pool, límites, ramas correctas |
| G10–G12 llamadas, pila y ABI simple | stack inicial, retorno centinela, harness determinista | candidato | Local | preservación de SP/registros, llamadas anidadas, recursión acotada |
| G13–G14 macros, objetos y enlace | directivas, varios archivos, ELF y relocaciones | ensamblador browser parcial posible | Local | diagnóstico y símbolo externo con build reproducible; no activar hasta loader/linker válido |
| G12/G14/G21 C + ASM y libc | compilador cruzado, ABI, sysroot, linker, libc | no cubierta | Local | salida y test de ABI reales |
| G15 QtARMSim y LCD/firmware | QtARMSim/ARMSim, firmware específico | sin prueba integrada | Local | versión, llamadas y resultado virtual del simulador local |
| G16/G22 Linux `svc`, read, write, exit | ELF y kernel Linux o emulador de ABI explícito | sin kernel en CPU aislada | Local | QEMU; si se añade adaptación web, limitar syscalls y declarar que son emuladas |
| G20–G21 A64 entero | A64 con registros de 64 bits, NZCV, memoria | candidato [M1–M5] | Local | W/X, aritmética 64 bits sin redondeo JS, restricciones de instrucción, pila AAPCS64 |
| G17 Cortex-M3 sin periféricos | T32, CPU Cortex-M3, ISA adecuada | candidato no validado | Local | instrucciones Thumb-2, flags, división y rechazo por CPU |
| G18–G19 bare metal, GPIO, timers, IRQ, DMA | firmware y placa exactos o máquina virtual con dispositivos equivalentes | no cubierta | Local | build, flasheo/arranque documentado y observación por placa; simulación solo si verificada |
| G23 FP/SIMD, atomics, barreras, rendimiento | extensiones/CPU y configuración explícitas | no acreditada | Local | vectores/FP y concurrencia con oráculos apropiados; sin prometer ciclos reales |

### 5.4 Prueba técnica acotada (gate obligatorio)

Punto 5 del plan: prototipo aislado, sin cambiar el catálogo público. Usar un fragmento de función sin syscalls, ensamblado del texto en cada ejecución. El adaptador proporciona memoria inicial, SP, PC y LR según perfil. Código A32 de prueba:

```asm
mov r0, #7
add r0, r0, #5
bx lr
```

El ensamblador se configura externamente en `armv6-a32`; si acepta directivas se añade `.syntax unified`, `.cpu arm1176jzf-s`, `.arm`, `.text` como parte visible del archivo. El loader mapea código RX y stack RW con páginas guardia; LR apunta a una dirección centinela de retorno válida, cuyo alcance detiene la ejecución. No agregar un `svc` o un `halt` ficticio sin explicarlo. Para Thumb repetir con `movs r0, #7`, `adds r0, r0, #5`, `bx lr` y dirección de retorno con estado Thumb válido; para A64, `mov x0, #7`, `add x0, x0, #5`, `ret` y x30 centinela. Comparar con assembler nativo para perfil y desensamblado, no solo texto de interfaz.

1. Preparar assets estáticos locales fijados por hash. Cargar bajo demanda, identificar motor, versión y target, ejecutar el fragmento y observar r0/x0=12.
2. Cambiar el inmediato a 9 en CodeMirror (o prototipo de entrada) y ejecutar; exigir bytes/instrucción nuevos y registro 16, no resultado cacheado. Registrar hash de fuente y de imagen.
3. Introducir `add r0, r16, #5` (A32) y una instrucción inválida para A64, exigir diagnóstico real, ubicación cuando exista, y ninguna ejecución de la imagen anterior. Para M0 intentar una instrucción exclusiva de Cortex-M3, por ejemplo `udiv r0, r0, r1`; verificar rechazo del ensamblador o del gate de CPU basado en evidencia, no solo del resaltado.
4. Cargar los recursos, bloquear la red en DevTools y ejecutar nuevamente texto nuevo y error. Debe seguir ensamblando y ejecutando sin fetch de compilación ni terceros. El requisito se refiere a una sesión ya cargada, no a disponibilidad offline del sitio entero tras recarga.
5. Ampliar: `adds` con carry/overflow de §4; acceso a memoria y error fuera de zona; bucle infinito (`b .` en A32), límite de instrucciones y cancelación; comprobar que otra ejecución correcta funciona sin perder texto.
6. Acreditar una variante a la vez. Si M0 no está soportado fielmente, A32 puede avanzar de forma independiente y Thumb permanece local. Si ARM1176 no tiene modelo soportado, documentar discrepancias y no etiquetar falsamente ARMv6; valorar un perfil ARMv7-A separado solo con autorización editorial.

**Presupuestos propuestos, no mediciones:** inicio sin descarga ARM en la navegación; prototipo con objetivo ≤15 MiB de transferencia comprimida por perfil y ≤128 MiB de memoria del motor/guest (medir por separado donde el navegador permita), tiempo de preparación en frío ≤5 s en entorno de referencia documentado, tiempo de ejecución ≤2 s por solicitud y máximo 100 000 instrucciones para ejercicios básicos, memoria guest inicial acotada a 2 MiB, fuente ≤64 KiB por ejemplo, stdout/diagnósticos ≤64 KiB. Los límites se calibran y justifican después de medir; si no se cumplen, no se amplía cobertura hasta decidir sobre split bundles y presupuesto. Registrar tamaño JS/WASM bruto y transferido, memoria peak observable y método de medición, arranque frío/caliente, versión y dispositivo, compilaciones repetidas, fugas, tiempo y error. Navegadores: Chromium, Firefox y Safari/WebKit de escritorio y pruebas móviles iOS/Android; versiones reales anotadas en evidencia, no supuestas.

La evidencia se guardará en `verification/asm-arm-point-5.md` y artefactos de pruebas reproducibles (nombres propuestos). La PoC acredita solo las capacidades que ejecutó. El botón público queda deshabilitado hasta punto 7 y manifest de evidencia por ejemplo.

## 6. Integración con el editor de AllDoc

### 6.1 Interacción y resultado

Reutilizar el panel contextual de práctica (Docusaurus + React + TypeScript + CodeMirror), no incorporar un segundo editor externo. El botón **Probar este ejemplo** abre el panel y prepara fuente y perfil; no ejecuta automáticamente. Si el lector tenía un borrador, ofrecer recuperarlo sin sustituirlo silenciosamente. Cambiar de ficha cambia el contexto; si el mismo concepto se ofrece desde otras áreas, conserva clave y borrador. Seleccionar otra variante ISA cambia el contexto de práctica y mantiene sus borradores separados.

Unidad inicial de ejecución: archivo fuente completo con su perfil y preparación; no selección parcial porque símbolos, etiquetas, datos y estado dependen del programa completo. Botón y atajo existente deben llamar a la misma operación. Ejemplos multifichero quedan locales hasta que se acredite un ensamblado/enlace de todos sus archivos. Para depuración, introducir **Paso** en una entrega posterior sobre la imagen ya ensamblada; editar invalida esa imagen hasta volver a preparar. No confundir paso con ensamblado de una línea.

**Editor → Resultado**, reutilizando el patrón existente:

| Zona | Contenido |
| --- | --- |
| Editor | perfil visible (p. ej. `ARMv6 · A32 · CPU aislada`), código, archivo, botón/atajo, restaurar borrador; resaltado de directivas, mnemónicos, registros y comentarios |
| Estado | sin preparar, preparando, listo, ensamblando, ejecutando, detenido/finalizado, error de ensamblado, error de ejecución, cancelado, límite superado; resultado previo obsoleto al editar |
| Resultado | motor/versión/target, revisión de fuente, motivo de finalización, número de instrucciones si el motor lo permite, valor de registros y flags realmente obtenidos |
| Registros | antes/después y cambios; A32/Thumb r0–r15 y flags disponibles; A64 Xn/Wn, SP, PC y NZCV; hex, decimal con/sin signo; representación exacta de 64 bits con BigInt o pares de palabras, no Number |
| Memoria | rangos acotados y permitidos, bytes hex y vista palabra, etiqueta/dirección si símbolos disponibles; mostrar endianness; sin exponer memoria del Worker anfitrión |
| Diagnósticos | etapa (ensamblado/enlace/carga/ejecución), mensaje del motor, línea/columna si disponibles, distinción entre error de usuario e infraestructura; salida real, no respuesta esperada simulada |
| Consola | solo para un perfil que acredite E/S; diferenciar stdout, salida virtual y código de salida; el programa de CPU aislada puede no producir texto |

Para la prueba inicial, la observación principal es r0=12, no un texto artificial `12`. El valor esperado pertenece a la ficha; Resultado contiene lo observado. Si falta información de una etapa, mostrar «no disponible», no inventar trazas ni diagnósticos. No ofrecer edición directa de registros/memoria inicialmente; eventual harness parametrizable será una interfaz separada, validada y reiniciable.

### 6.2 Sugerencias y navegación de diagnósticos

Lista de mnemónicos por `isaProfile` derivada de una tabla versionada contrastada con [R1–R4] y pruebas del ensamblador. Completar registros apropiados (`r0`, `sp`, `lr` frente a `x0`, `w0`, `xzr`), directivas admitidas y etiquetas/constantes declaradas en el archivo mediante parser local. No ofrecer directivas o instrucciones fuera del subconjunto acreditado; separar sugerencia de validación real del ensamblador. A64 no sugiere `push`, ni M0 `movw`; las sugerencias deben respetar comentarios, posición después de `#`/`[`, nombres de símbolos y prefijos de directivas. No se promete LSP, inferencia de tipos ni autocompletado de libc.

Pruebas: completar `ld` en A32 inserta `ldr` sin borrar operandos; `.gl` completa `.global` solo si soportado; `r1` no se convierte en `r10` involuntariamente; `x` en A64 lista registros X apropiados; en Thumb se filtran instrucciones incompatibles. Aceptar con teclado, cancelar sugerencia, preservar cursor y foco. Click en diagnóstico de línea real desplaza el editor a esa línea; si solo hay offset/PC, mostrarlo sin deducir línea ficticia. Verificar tras cambios de variante y revisión.

### 6.3 Arquitectura, aislamiento y hosting

Flujo propuesto: ficha → catálogo de ejemplos/perfiles → panel CodeMirror → entorno aislado de práctica existente → Worker dedicado → ensamblador WASM → cargador validado → emulador WASM → resultado tipado. El sitio de Cloudflare Pages no carga los motores hasta solicitar práctica; origen separado en Cloudflare Workers Static Assets sirve manifest, `.js`, `.wasm`, avisos y, si procede, imágenes/fixture de solo lectura. El Worker de navegador ejecuta CPU guest; no se ejecuta la fuente en un Cloudflare Worker servidor.

- Inspeccionar la topología de aislamiento del panel actual antes de modificar CSP. Si existe iframe aislado, mantener su contrato, verificar `event.origin` y `event.source` cuando se disponga de origen verificable; con origen opaco, autenticar canal MessagePort y nonce, vincular el frame esperado, validar esquemas y no aceptar mensajes globales arbitrarios. Worker se inicia desde contexto permitido, con carga de assets desde origen autorizado, no asumir que `new Worker()` permite cualquier URL cross-origin. No relajar `sandbox` combinando permisos que anulen su aislamiento.
- Assets con nombre por hash, versión de API y MIME `application/wasm`; CORS explícito para orígenes autorizados cuando haya fetch entre orígenes, sin credenciales innecesarias; `Cache-Control` inmutable para recursos versionados y revalidación de manifest. En Cloudflare usar `_headers` para respuestas de assets y configurar respuestas generadas por Worker aparte si existe script [M8]. Verificar límites del hosting, tamaño real, rutas 404 sin fallback HTML para WASM y headers con `curl -I`.
- CSP por contexto: `worker-src`, `script-src`, `connect-src` y `frame-src` mínimos conforme a la implementación; evaluar `wasm-unsafe-eval` si necesario y compatible, no habilitar `unsafe-eval` global ni script de terceros. Preferir build sin threads/SharedArrayBuffer para evitar requisitos COOP/COEP en primera entrega. Si fueran necesarios, comprobar políticas cross-origin en origen separado y efectos sobre otros perfiles. [M8–M9]
- Protocolo versionado y tipado: `prepare`, `ready`, `run`, `cancel`, `reset`, `result`, `error`; IDs de sesión/solicitud, perfil, versión, revisión, archivos normalizados; límites de tamaño y tipos, ignorar respuesta tardía de solicitud anterior. No concatenar fuente en HTML; diagnósticos y salida como texto. Fuente y datos no salen por red; sin telemetría de código y sin acceso a red/FS anfitrión desde guest. No ofrecer syscalls reales, ni llamadas al host delegadas desde instrucciones. Validar imagen de objeto (formato, límites, aritmética de offsets, secciones, permisos, entrypoint, reubicaciones soportadas); no ejecutar objetos no válidos ni rutas arbitrarias.
- Guest con páginas RX/RW según necesidad, límites de memoria e instrucciones; Worker terminable ante tiempo límite, bloqueo de ensamblador o ejecución. Cancelar detiene o termina la instancia y reconstruye motor si procede sin perder borrador. Controlar concurrencia (una ejecución activa por sesión), liberar recursos de motor y descartar buffers innecesarios. La emulación por sí misma no es una garantía de seguridad: auditar dependencias, licencias y superficie del sandbox; pruebas negativas de accesos, errores y mensajes falsos.

Pruebas de UI: ancho 320, 375, 768 y 1280 px propuestos, rotación, scroll y selección de código, navegación teclado/foco, botones disponibles/deshabilitados coherentemente, textos largos/64 bits sin desbordamiento, lector de pantalla y anuncios de estado. Pruebas de regresión para SQL/Rust y otros perfiles existentes: carga diferida, borrador y atajo sin cambiar su comportamiento. Confirmar versiones reales de Docusaurus, React, TypeScript y CodeMirror y comandos del repositorio antes de fijar interfaces; los SDD internos enlazados por la guía no estaban adjuntos.

## 7. Secuencia de entregas y TDD

Cada punto se ejecuta únicamente cuando se solicite. Los identificadores P son números de entregas, no grupos. La dependencia de publicación de contenido es distinta del gate de práctica. Un fallo rojo debe ser funcional y reproducible, no simplemente un paquete faltante; si falta toolchain, browser o placa, registrar bloqueo y no marcar verde. En las filas siguientes se indica la prueba roja y el cierre esperado, no pruebas ya ejecutadas.

| Punto | Entregable y alcance | Dependencias | Prueba roja (antes del cambio) | Criterio verde y evidencia de cierre |
| --- | --- | --- | --- | --- |
| 1 | Inventario, árbol, contrato y ficha ADD; `specs/asm-arm.md` mínimo y catalogación | Aprobar alcance, inspeccionar repositorio | Test del generador detecta ausencia de lenguaje/grupo/ficha o clave/ruta incorrecta | Muestra válida, Definición primera, claves y rutas únicas; informe de inventario, fuentes y test del parser/generador |
| 2 | B1 G01–G05 con perfiles y ejemplos locales | P1 | Validador exige grupos y resultados; fixture detecta variante A32 rotulada como M0 | Contenido completo y rutas, búsquedas, referencias, pruebas nativas de suma y casos de flags; registrar herramientas |
| 3 | B2 G06–G09 y ejercicio vector | P2 | Test de casos de signo, endian y vector vacío falla al usar fixture errónea | Fichas y casos límite correctos, comprobación real por perfil, navegación directa y búsqueda por `ldr =` |
| 4 | B3 G10–G14 y proyecto ASM+C | P2–P3 | Harness detecta SP/registro no preservado, símbolo sin resolver o vector vacío mal tratado | Ensamblado/enlace/ejecución de proyecto, salida 12, estado 0, ABI y depuración comprobadas; comandos y versiones |
| 5 | PoC de motor navegador, evaluación y licencia | P1 y primer ejemplo P2; independiente de P3–P4 | Sin ensamblado editable real, test no produce 12/16 ni diagnóstico real | §5.4 completo por perfil acreditado, hashes, logs, red bloqueada, licencia, tiempos/tamaños/RAM y decisión de go/no-go; no cambiar botón público |
| 6 | B4 G15–G16, QtARMSim y Linux EABI | P2–P4 | Test detecta confusión firmware/kernel, código de salida esperado ausente | Ejemplos locales documentados y ejecutados en versiones reales; identificar capacidades locales sin activar motor web |
| 7 | Integrar panel para familia A32 acreditada (o el perfil aprobado en P5), manifest y hosting | P2, P5 verde y revisión licencias | E2E no ejecuta el fuente editado; detecta descarga anticipada o muestra resultado obsoleto | Resultado real 12/16, error, persistencia, ruta, reset, cancelación, red bloqueada tras cargar, CSP/CORS, tests unitarios/E2E, build y smoke en browsers |
| 8 | Acreditar B1–B2 adicional: Thumb, flags, memoria, datos y control | P3, P5, P7; PoC por perfil | Fixture de M0 acepta opcode no permitido o RAM no se reinicia; bucle no se cancela | Gate verde por perfil/familia; test de flags, bytes, salto, límites y borrador; activar solo IDs con evidencia |
| 9 | Acreditar llamadas/pila/ABI CPU y sugerencias; depuración por paso si viable | P4, P7–P8 | Harness detecta LR/SP mal restaurado, atajo distinto, sugerencia incompatible, paso de revisión antigua | Llamadas, preservación y autocompletado reales; pruebas de errores, revisión, teclado, accesibilidad y regresiones; paso solo si se prueba |
| 10 | B5 G20–G22, AArch64 y proyectos locales | P2–P4, P6 | Faltan fichas A64 o se truncan 64 bits; syscall usa ABI ARM32 | Contenido y ejecución Linux A64, función C y alineación verificadas con herramientas reales; buscar `arm64` y `b.eq` |
| 11 | Acreditar familias A64 CPU, ampliar runtime | P10, P7, PoC A64 verde | r0/x0 incorrecto, escribir W no limpia mitad alta o resultado JS pierde precisión | Comparación contra nativo, ejecución editable, error, offline y UI de 64 bits; activar IDs acreditados sin alterar A32/Thumb |
| 12 | B6 G17, Cortex-M3 y bare metal general | P4 | Fixture de perfiles detecta mezcla de mapas/vectores/estados y falta de script de enlace | Documentación y build local reproducible del startup de referencia; Cortex-M3 CPU solo se acredita mediante PoC independiente |
| 13 | B6 G18, Raspberry Pi BCM2835 | P12 | Test de placa no encuentra modelo/pines/mapa o el artefacto no arranca | Build/imagen, instrucciones de carga y observación del LED/timer/IRQ en placa confirmada; no usar QEMU user como prueba de hardware |
| 14 | B6 G19, Arduino Due | P12 | Test detecta confusión Arduino Uno/Due o rutina que no atiende evento | Build y carga con core/toolchain fijado, observación PIO/SysTick/NVIC, resultado de prueba por placa |
| 15 | B7 G23, extensiones y rendimiento | P4, P10; hardware específico | Fixtures detectan opcode incompatible o afirmación de ciclos sin medición | Documentar perfil y capacidades, ejemplos con oráculos; ejecutar FP/SIMD/atomics en entorno apropiado; no activar por mera aceptación sintáctica |
| 16 | Auditoría de cobertura y regresiones | P1–P15 en el alcance aprobado | Manifest referencia una evidencia inexistente, enlace roto, ruta duplicada, o assets afectan otros perfiles | Informe final por ejemplo/entorno, pruebas verdes, revisión de fuentes/licencias, `typecheck`, tests, build, smoke producción y navegadores; documentar exclusiones restantes |

P5 puede adelantarse respecto de P3/P4 para resolver riesgo técnico; si falla, P6/P10/P12–P15 pueden continuar en local, y P7–P9/P11 permanecen pendientes. En cada cierre adjuntar comando exacto, versiones, plataforma, fecha, código de salida, logs de rojo/verde con el mismo criterio funcional y alcance. Las rutas propuestas `verification/asm-arm-point-<n>.md` y nombres de scripts deberán ajustarse a convenciones del repositorio. Para pruebas web utilizar el runner de UI existente si lo hay; no imponer un framework adicional antes de inspeccionar. Debe existir un test que impida publicar la acción integrada si falta evidencia real del ejemplo/perfil/motor.

La auditoría reúne la cobertura de los 280 ejemplos del temario y de la vista previa. El flujo de despliegue coteja el HTML y el runtime antes de publicar. [Auditoría final](verification/asm-arm-point-16.md) · [Inventario por ejemplo y entorno](verification/asm-arm-coverage.tsv)

## 8. Decisiones pendientes y referencias

### 8.1 Decisiones y evidencia requerida

| Decisión | Propuesta actual / evidencia que la resuelve | Impacto |
| --- | --- | --- |
| Nombre y slug | `ASM ARM` / `asm-arm`; contrastar si el catálogo tiene identidad `asm` o `arm` previa, reutilizar/migrar sin romper enlaces | P1 y claves, rutas |
| Orden y amplitud | A32 como referencia inicial, M0 como variante desde B1, A64 en B5 antes de hardware; si se prefiere ARM64 primero, reorganizar dependencias explícitamente sin eliminar ARM32 de fuentes | P1, P2, P10 |
| Motor y licencias | LLVM MC WASM + Unicorn como candidato, Keystone alternativo, ASim para A64; definir commit, coste real, licencia del conjunto y viabilidad del loader | P5, P7–P9, P11 |
| Modelo de CPU | comprobar `arm1176` y Cortex-M0/M3 concretos; si no hay soporte demostrable, mantener ejemplos locales o crear perfil auxiliar separado | P5, P8, P12 |
| ELF y relocaciones | verificar salida de ensamblador, loader y eventual linker. Si solo soporta instrucciones planas, limitar práctica a ellas y documentar diferencia | P5, P8–P9 |
| ABI Linux en navegador | no implementar syscalls al inicio. Reconsiderar una API virtual explícita o emulador con ABI limitada tras medir necesidad; sin acceso a servicios reales | P6, P10–P11 |
| Contrato de AllDoc | inspeccionar los archivos internos que cita la guía (`sql-sdd.md`, `rust-sdd.md`, `guia-apuntes-herramientas.md`, `practice-sdd.md`, `practice-runtime-deployment.md`) y repositorio; no disponibles en material recibido | P1, P7 |
| Hardware y versiones | confirmar disponibilidad de Raspberry Pi BCM2835, placa auxiliar o circuito equivalente, y Arduino Due; fijar datasheet, bootloader/core y pines. Si no hay hardware, marcar validación pendiente | P12–P14 |
| Presupuesto y despliegue | medir tamaños reales y tiempos, comprobar CSP/CORS en ambos orígenes y obligaciones de distribución, aprobar límites | P5, P7, P11 |

No hay otra decisión que impida revisar el árbol. Las tres que condicionan la implementación inicial son identidad del catálogo, alcance A32/Thumb/A64 y contrato editorial real; no requieren resolver hoy el emulador ni los periféricos.

### 8.2 Fuentes y decisiones sustentadas

**Material adjunto (base pedagógica).**

- **[F1]** Antonio José Villena Godoy, Rafael Asenjo Plaza y Francisco J. Corbera Peña, *Prácticas de ensamblador basadas en Raspberry Pi*, Universidad de Málaga, `practicas-de-ensamblador-basadas-en-raspberry-pi.pdf`, 196 páginas PDF. Edición/año no indicados de forma inequívoca en el ejemplar consultado; entorno histórico ARM1176JZF-S/BCM2835 y Raspbian Wheezy de 2014 (§1.1.4), no atribuir fecha de edición a partir de ello. Cap. 1 (arquitectura, instrucciones y herramientas), cap. 2 (datos y control), cap. 3 (AAPCS y subrutinas), caps. 4–5 (bare metal e interrupciones), ap. A–D. Figura 1.1 (p. 3 impresa) organiza los registros; figura 3.1 (p. 65) explica pila en llamadas; figura 5.1 (p. 105) muestra CPSR. Sustenta G01–G14 y G17–G18. CC BY-NC-ND 4.0.
- **[F2]** Sergio Barrachina Mir, Maribel Castillo Catalán, Germán Fabregat Llueca, Juan Carlos Fernández Fernández, Germán León Navarro, José Vicente Martí Avilés, Rafael Mayo Gual y Raúl Montoliu Colás, *Introducción a la arquitectura de computadores con QtARMSim y Arduino*, 2020, `introduccion-a-la-arquitectura-de-computadores-con-qtarmsim-y-arduino.pdf`, 386 páginas PDF. Caps. 1–7, ap. B, D y E; §9.3 p. 220 diferencia Cortex-M0/Thumb y Cortex-M3/Thumb II; caps. 8–10 y ap. A/C para E/S y firmware docente. La referencia a Arduino Uno no convierte a AVR en ARM. Sustenta G01–G12, G15, G17 y G19. CC BY-SA 4.0.
- **[F3]** Felipe Santiago Espinosa, *El Microcontrolador ATMega328P de Microchip: Programación en Ensamblador, Lenguaje C y un enlace con Arduino*, 1.ª ed., 19-11-2021, UTM. Caps. 2–3: AVR; excluido por arquitectura.
- **[F4]** Miquel Albert Orenga y Gerard Enrique Manonellas, *Programación en ensamblador (x86-64)*, PID_00218269, FUOC. Caps. 1 y 3 y anexo de instrucciones: x86-64; excluido. No se atribuye una edición o año que no consta en el fragmento identificado.
- **[F5]** Paul A. Carter, *Lenguaje Ensamblador para PC*, traducción Leonardo Rodríguez Mujica, 9-08-2007. Prefacio: 80386 y posteriores, NASM; excluido.
- **[G]** `guia-sdd-lenguajes(1).md`, guía adjunta para AllDoc. Sustenta estructura de ocho secciones, navegación, práctica y TDD; no contiene código del repositorio.

**Normas y documentación oficial complementaria.** Referencias consultadas en la elaboración o identificadas para comprobación por entrega, no sustituyen a los textos adjuntos. No se reclama una revisión exhaustiva de cada manual de ISA.

- **[R1]** Arm, [Arm Architecture Reference Manual for A-profile architecture, DDI0487](https://support.arm.com/documentation/ddi0487/maa/Preface/About-this-Manual?lang=en), revisión M.a identificada por la ruta; y [Arm Compiler for Embedded Reference Guide, 6.21](https://documentation-service.arm.com/static/6526c59c9e189a266cef83fa). Distinguen AArch32/A32/T32 y AArch64/A64. Para ARM1176, complementar con [Arm1176JZF-S Technical Reference Manual](https://developer.arm.com/documentation/ddi0301/latest/) y referencia ARMv6 de arquitectura en P2/P5; el manual de A-profile moderno no prueba disponibilidad en ARMv6 histórico.
- **[R2]** Arm, [Cortex-M0 Devices Generic User Guide, DUI0497A](https://developer.arm.com/documentation/dui0497/a/) y [Cortex-M3 Devices Generic User Guide, DUI0552](https://developer.arm.com/documentation/dui0552/latest/). Identificados también en [CMSIS-Core](https://arm-software.github.io/CMSIS_6/main/Core/index.html). ISA M0/M3 y modelos de excepciones; verificar revisión concreta para cada ejemplo M3.
- **[R3]** Arm, [A32 and T32 instruction set overview](https://support.arm.com/documentation/dui0801/j/Overview-of-AArch32-state/A32-and-T32-instruction-set-overview), Arm Compiler armasm 6.6.3; terminología e instrucciones. No usar directivas de `armasm` propietario como referencia de GNU as.
- **[R4]** GNU Binutils, [Using as](https://www.sourceware.org/binutils/docs/as.html), secciones ARM-Dependent y AArch64-Dependent Features; fijar [documentación Binutils 2.44](https://sourceware.org/binutils/docs-2.44/as.html) en P2. Directivas, sintaxis, target/CPU; revisar también `ld` y `objdump` de la versión instalada.
- **[R5]** Arm, [ABI for the Arm Architecture](https://github.com/ARM-software/abi-aa/releases), edición de referencia propuesta 2025Q4; [AAPCS32](https://github.com/ARM-software/abi-aa/blob/main/aapcs32/aapcs32.rst), [AAPCS64](https://github.com/ARM-software/abi-aa/blob/main/aapcs64/aapcs64.rst). Fijar los documentos de la release, no la rama mutable, en P4/P10. Sustenta argumentos, retornos, preservación, pila y ELF.
- **[R6]** Linux man-pages, [syscall(2), 6.20](https://man.archlinux.org/man/syscall.2.en), tabla por arquitectura; contrastar los números de syscall con UAPI de Linux y headers del sysroot en P6/P10. Diferencia ABI de syscall de AAPCS.
- **[R7]** QEMU, [User Mode Emulation](https://www.qemu.org/docs/master/user/main.html), documentación de referencia a fijar por versión instalada; ejecución ELF Linux cruzada. No garantiza compatibilidad bare metal.
- **[R8]** Documentación de placa pendiente de fijar en P13/P14: [BCM2835 ARM Peripherals](https://www.raspberrypi.com/documentation/computers/processors.html#bcm2835), [Arduino Due](https://docs.arduino.cc/hardware/due/) y [Microchip SAM3X8E](https://www.microchip.com/en-us/product/atsam3x8e). Confirmar hoja de datos/revisión, erratas, mapa, configuración de arranque y pines antes de generar ejemplos físicos. Los enlaces identifican referencias a revisar; no se ha validado aquí un mapa de periféricos.

**Motores, alternativas y despliegue.**

- **[M1]** [WasmMC](https://github.com/WasmMC/wasmmc.github.io), README de proyecto: ensamblado/desensamblado LLVM MC en WASM, targets y selección CPU; código Apache-2.0 y avisos de dependencias. Versiones en archivos del repo, fijar commit en PoC. Candidato de ensamblado, no motor de ejecución.
- **[M2]** [Unicorn Engine](https://github.com/unicorn-engine/unicorn), [release 2.1.4 y notas](https://github.com/unicorn-engine/unicorn/releases), [API de modos](https://github.com/unicorn-engine/unicorn/blob/master/include/unicorn/unicorn.h). GPLv2, ejecución de CPU ARM/ARM64; comprobar port WASM y modelo exacto.
- **[M3]** [Keystone Engine](https://github.com/keystone-engine/keystone), referencia 0.9.2, [API](https://github.com/keystone-engine/keystone/blob/master/include/keystone/keystone.h) y [licencia comercial](https://github.com/keystone-engine/keystone/blob/master/LICENSE-COM.TXT). Alternativa de ensamblado, no linker completo; GPLv2 o licencia comercial según sus términos.
- **[M4]** [OakSim](https://github.com/Wunkolo/OakSim) y [ret](https://github.com/futo-org/ret): precedentes de ensamblado y emulación ARM en navegador usando ports de Keystone/Unicorn; no se adopta su UI ni se acredita versión/compatibilidad por su sola existencia. Fijar commits y comprobar permisos/artefactos si se reutilizan.
- **[M5]** [ASim](https://github.com/computation-structures/asim), MIT, subconjunto A64, consola virtual; [lista de opcodes](https://github.com/computation-structures/asim/blob/main/OPCODES.md), confirmar ruta/commit y probar cobertura. Alternativa solo A64.
- **[M6]** [QtARMSim](https://lorca.act.uji.es/project/qtarmsim/), [código](https://github.com/barrachi/qtarmsim), [release 2.0.4 en PyPI](https://pypi.org/project/qtarmsim/2.0.4/). Motor Python in-process documentado, GUI local, GPLv3+ y licencias específicas de componentes; no prueba port browser.
- **[M7]** [CPUlator — documentación](https://cpulator.01xz.net/doc/), apartados Assembler y Web implementation: ensamblado GNU en servidor, emulación WASM en cliente; alternativa externa descartada para ejecución integrada del texto editado.
- **[M8]** Cloudflare, [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) y [Headers](https://developers.cloudflare.com/workers/static-assets/headers/). Configuración de origen de assets y `_headers`; revisar límites efectivos según cuenta y fecha de despliegue.
- **[M9]** MDN, [Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API), [WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly) y [CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP). Referencias de implementación a verificar en P5/P7 para Worker, MIME, CSP y restricciones cross-origin.

### 8.3 Evidencia obtenida durante esta elaboración

**Observada:** en un entorno Linux de elaboración con Clang 17.0.0 (LLVM commit `10999b6d034fe318f3d56c83bddb6572593a8bb0`) y LLD 17.0.0, se ejecutaron las siguientes comprobaciones independientes de AllDoc:

| Comprobación | Comando representativo | Resultado observado |
| --- | --- | --- |
| A32 de §3.2 | `clang --target=armv6-linux-gnueabi -mcpu=arm1176jzf-s -c main.s -o main.o` y `ld.lld -m armelf_linux_eabi -e _start main.o -o main` | Compilación/enlace correctos; `readelf -h` informó ELF32, Machine ARM y entrada `0x200b4` en ese enlace |
| A32 editado | sustituir `#5` por `#9`, ensamblar a `edit.o`; `cmp -s main.o edit.o` | Código de comparación 1: objetos distintos. No demuestra por sí solo que el registro cambie en ejecución |
| A32 inválido | sustituir la suma por `add r0, r16, #5`; ensamblar con Clang | Rechazo real: `bad.s:8:5: error: invalid instruction, any one of the following would fix this:`; nota en columna 13 sobre registro en rango `[r0, r15]`. Corregir `r16` por `r0` |
| Thumb M0 | `clang --target=arm-none-eabi -mcpu=cortex-m0 -mthumb -c thumb.s -o thumb.o` | Objeto ELF32, Machine ARM; fragmento equivalente a §4.3 A, sin las directivas opcionales `.type`/`.size` en la prueba realizada |
| A64 de §4.3 D | `clang --target=aarch64-linux-gnu -march=armv8-a -c a64.s -o a64.o`; `ld.lld -m aarch64linux -e _start a64.o -o a64` | Compilación/enlace correctos, ELF64, Machine AArch64, entrada `0x210120` en ese enlace |

**No observada / pendiente:** no estaban disponibles los ejecutables GNU cross-as ni QEMU user-mode consultados; tampoco módulos Python Unicorn/Keystone. No se verificó la ejecución de ELF ni registros/flags, ni las salidas 12/16, ni el proyecto C, ni firmware/hardware, ni versiones del repositorio AllDoc, ni pruebas UI/CSP/hosting/navegador. La diferencia de objetos y el diagnóstico nativo son evidencia parcial de ensamblado, no un TDD completado ni una integración. Los valores esperados son oráculos de aceptación para entregas posteriores. Los candidatos web se evaluaron por documentación pública, no por ejecución. Todas las acciones de práctica integrada siguen pendientes.
