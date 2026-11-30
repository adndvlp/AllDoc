# ASM x86/x64 · Punto 1. Inventario y contrato editorial

El [temario del SDD](../asm-sdd.md#2-temario-y-dependencias) propone 20 grupos y 196 fichas. Revisé las claves del árbol y la posición de Definición en cada grupo. La primera entrega publica **Transferencia y direccionamiento → Definición y MOV**. El catálogo muestra las fichas que ya se pueden abrir.

## Fuentes y perfiles

| Fuente | Uso previsto |
| --- | --- |
| UOC, *Programación en ensamblador (x86-64)*, PID_00218269 | Base para registros, NASM, memoria, control e interoperabilidad. Los detalles de ABI se cotejan con referencias actuales por plataforma. |
| Paul A. Carter, *Lenguaje Ensamblador para PC*, traducción de 2007 | Punto de partida para las variantes IA-32, pila y x87. Se reproducirán con el perfil ELF32 cuando corresponda. |
| *Introducción a la arquitectura de computadores con QtARMSim y Arduino*, 2020 | Prerrequisitos generales de arquitectura y representación. Las fuentes específicas de ARM se pueden retomar en su propio temario. |
| *Prácticas de ensamblador basadas en Raspberry Pi* y *El Microcontrolador ATMega328P de Microchip* | El inventario del SDD los identifica como referencias de ARMv6 y AVR, respectivamente. |
| Intel SDM, revisión 093, y manual NASM 3.02 | Referencias del primer ejemplo para escrituras de 32 bits en modo de 64 bits, formas de MOV y sintaxis NASM. |

El inventario de materiales adjuntos se registró a partir del SDD. Las referencias técnicas consultadas quedaron fijadas por revisión y versión. Queda pendiente archivar una copia de los manuales con sus hashes. [Intel SDM](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html) · [Sintaxis NASM 3.02](https://www.nasm.us/doc/nasm03.html)

El tema visible es **ASM x86/x64** y conserva la clave `asm` del SDD. Los perfiles documentales distinguen `nasm-linux-x64` (ELF64) de `nasm-linux-i386` (ELF32). ARM tendrá su propia identidad en Lenguajes y sus propios perfiles de práctica.

## Contrato probado

[specs/asm.md](../asm.md) es la fuente editorial. El [parser](../../scripts/lib/asm-notes.mjs) usa los grupos, campos y generador compartidos con Rust. Los ejemplos iniciales declaran una clave explícita, perfil, objetivo, archivo, bloque NASM, comandos y resultado esperado. La clave del ejemplo se conserva al cambiar el título. El tipo de resultado permite distinguir estado de salida, salida de texto, diagnóstico de ensamblado y error de ejecución.

La ruta de MOV es `/apuntes/lenguajes/asm/transferencia/mov`, con la convención de AllDoc de rutas sin barra final. El tema y su grupo empiezan contraídos en el catálogo. Los ejemplos muestran **Ejecutar en tu entorno** y el resultado esperado. La comprobación literal con NASM, GNU ld y Linux x86-64 queda pendiente. El SDD recoge la prueba anterior del equivalente GAS.

## Evidencia TDD

- Rojo. `node --test tests/asm-foundation.test.mjs` falló con «ASM x86 aparece en Lenguajes».
- Verde. La misma aserción pasó tras registrar el tema, sus dos fichas y palabras clave. La prueba verifica la coincidencia de `mov`, la ruta canónica, la unicidad del índice y el contexto editorial de la ficha.
- `npm run prepare:asm -- --check` reprodujo las dos fichas de forma determinista.
- Pasaron las 531 pruebas de `npm test` y los chequeos `npm run typecheck` y `npm run typecheck:tests`. Las páginas generadas de ambas fichas incluyen su encabezado, receta local y resultado esperado.
- `npm run build:ui` compiló cliente y servidor con Docusaurus 3.10.2 y Node 26.0.0. La primera generación estática se detuvo con `ENOSPC`. El reintento con `DOCUSAURUS_SKIP_BUNDLING=true` y `DOCUSAURUS_SSR_CONCURRENCY=8` reutilizó esa compilación y terminó. El sitemap incluyó las dos fichas entre sus 5246 rutas canónicas.
- Playwright descubrió 42 casos con `npm run test:ui:asm -- --list`. La sesión de desarrollo devuelve `EPERM` al abrir el servidor y Chromium se cierra al arrancar.
- En la terminal del usuario pasaron los 35 casos de navegación. Se revisaron las seis capturas actualizadas del catálogo de Lenguajes. Los siete casos de ASM encontraron dos coincidencias para `main.asm`. Se acotó el selector al bloque de código y se confirmó en el HTML generado que encuentra exclusivamente el título.
- `PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:asm -- -g 'asm:'` pasó los siete casos de ASM en 16,6 s. Entre las dos ejecuciones pasaron los 42 casos en los siete tamaños.
