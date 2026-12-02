# ASM x86/x64 · Punto 16. Cierre editorial

El temario de AllDoc abarca 20 grupos, 196 fichas y 216 recetas. Cada grupo empieza por Definición. Ocho fichas incluyen 17 enlaces controlados por el generador. Los tres ZIP se sirven desde las fichas de módulos, estadísticas y ordenación. [Fuente del temario](../asm.md) · [SDD](../asm-sdd.md)

## Cobertura de práctica

| Dónde | Casos |
| --- | --- |
| Panel ELF64 | Hello64, longitud de `write`, macro NASM, suma SSE2 e informe de estadísticas. Usa NASM 3.00, GNU ld 2.43.1 y Blink en un Worker. |
| Entorno propio | 211 recetas. Incluyen ELF32/i386, proyectos C y C++, archivos múltiples, depuración con GDB, MASM, x87, AVX y operaciones con requisitos de plataforma. |

El ensayo local del punto 15 ejecutó ocho revisiones ELF64 y comprobó que los dos ELF32 enlazados fueron rechazados al cargar en Blink con estado 127. Esta entrega mantiene esos cinco puntos de entrada del editor. Los estados intermedios de CPU, el avance paso a paso y la práctica con varios archivos quedan para ampliaciones. [Práctica ELF64 e i386](asm-point-15.md)

## Regresión y publicación

- Las pruebas empezaron fallando por la ausencia del enlace de **INT e IRET** a **int 0x80 en IA-32** y porque `JE` priorizaba **Jerarquía visual**. Las mismas aserciones comprobaron después el enlace, el rechazo de destinos huérfanos y la prioridad de los mnemónicos. Se cotejó el orden completo de seis consultas existentes, incluidas `filtrar en SQL`, `WHERE` y `SELECT`.
- La auditoría reconcilia las fichas del Markdown, los MDX, el índice de búsqueda y los ejemplos habilitados con casos de edición. También verifica que recientes y favoritos recuperen la identidad de la ficha. [Pruebas de contenido](../../tests/asm-foundation.test.mjs)
- `npm run verify:asm:publication -- .ui-build` comprueba las rutas directas, encabezados, recetas, enlaces cruzados y ZIP del HTML generado. La auditoría del build previo falló porque LEA todavía carecía de sus dos enlaces. CI comprueba tanto el sitio de pruebas como el build que se va a publicar. [Auditoría del HTML](../../scripts/verify-asm-publication.mjs) · [Workflow de despliegue](../../.github/workflows/deploy.yml)
- Pasaron 575 pruebas de código, ambos chequeos de tipos y el build estático con Node 26.13.1. La auditoría específica pasó para las 196 fichas de ASM. La auditoría general del sitio comprobó 5,582 páginas, incluidos sus encabezados principales y la configuración de zoom. El build se repitió tras liberar dos compilaciones temporales del punto 10 que ocupaban 573 MiB.
- Volvieron a pasar Hello64 original y editado en el ensayo de Node, y las ocho revisiones ELF64 con NASM, LLD y Blink. Los dos ELF32 enlazados volvieron a ser rechazados al cargar.
- `ASM-03` comprueba el enlace con teclado, atrás y adelante, favoritos y recientes, búsqueda por `JE` y lectura a 320 px con texto al 200%. Se añade a los casos del motor ELF64 y las regresiones SQL y Rust. El descubrimiento encontró 20 casos en los cuatro proyectos de Firefox y WebKit del workflow y 119 casos de la suite ASM en Chromium. [Pruebas del navegador](../../tests/cross-browser/practice-smoke.spec.ts) · [Medir ASM en navegador](../../.github/workflows/asm-browser-probe.yml)
- El puerto local devolvió `EPERM`. Chromium 159.0.8154.6 terminó al abrir una página por un error de permisos de MachPortRendezvous. Firefox y WebKit carecían de sus binarios de Playwright. Las pruebas de interfaz de este punto quedan pendientes de su corrida en CI.
- La suite nativa omitió sus seis grupos en macOS arm64. La ejecución con NASM, GDB y GCC queda en Linux x86-64, y MASM en Windows x64, mediante el workflow configurado. [Verificar ASM nativo](../../.github/workflows/asm-native.yml)

El commit `3bcd9a0` aprobó Hello64 en Firefox y el ensayo de NASM, GNU ld y Blink en los tres navegadores. Las dos corridas se detuvieron en `ASM-02` antes de que el botón «Ejecutar» se habilitara. En el sitio local, las cuatro recetas mostraban «Clave de borrador inválida» porque el almacén rechazaba el identificador adicional del ejemplo. [Pruebas previas a la publicación](https://github.com/adndvlp/AllDoc/actions/runs/46942373557) · [Ensayo de ASM en navegador](https://github.com/adndvlp/AllDoc/actions/runs/46942373579)

El almacén y el catálogo ya comparten la codificación de las claves y aceptan las cuatro recetas en el perfil ELF64. Al volver a abrir desde la ficha se recupera el borrador de esa receta. La regresión pasó en el gestor de sesión y en Chromium con IndexedDB, reutilizando el sitio y sustituyendo el módulo de práctica. En esa comprobación local, NASM, LLD y Blink ejecutaron los programas originales y editados, incluso después de recargar. [Regresión de borradores](../../tests/asm-practice.test.ts)

En `327c76a` pasaron los 20 casos de ASM, SQL y Rust en Firefox y WebKit, con dos tamaños por navegador. El despliegue aprobó sus 18 casos de navegador y publicó el sitio y el entorno de práctica en Cloudflare. [Verificación de ASM](https://github.com/adndvlp/AllDoc/actions/runs/46947189078) · [Publicación](https://github.com/adndvlp/AllDoc/actions/runs/46947189196)

En la verificación nativa previa, GDB falló al calcular las diferencias de direcciones en las fichas PUSH y RET. Las dos recetas y sus pruebas convierten ahora los registros a enteros de 64 bits antes de restarlos. La prueba ELF32 también reconoce el diagnóstico de Ubuntu para R8D en modo de 32 bits. El checkout de Windows descarga las rutas que necesita MASM y evita las rutas de los informes históricos que excedían el límite de longitud. En `7bf3768`, Linux aprobó 174 pruebas y Windows aprobó las tres de su plataforma. Ambos omitieron los casos de la otra plataforma. [Fallo inicial](https://github.com/adndvlp/AllDoc/actions/runs/46829738695) · [Verificación corregida](https://github.com/adndvlp/AllDoc/actions/runs/46953738678)
