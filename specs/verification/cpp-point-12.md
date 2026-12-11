# C++ · Punto 12. Cierre de verificación

11 de diciembre de 2026. Base `3832f81`. [SDD](../cpp-sdd.md#7-secuencia-de-entregas-y-tdd)

## Cobertura y entrega

| Elemento | Total |
| --- | ---: |
| Grupos del catálogo | 30 |
| Fichas con ruta canónica | 301 |
| Rutas cortas hacia las fichas de entrada | 31 |
| Recetas con instrucciones locales | 314 |
| Archivos de práctica | 13 ZIP y 3 datos de ejemplo |
| Recetas de vista previa | 4 iniciales y 38 acreditadas en la matriz anterior |

La auditoría coteja el sitemap, las redirecciones, los enlaces entre fichas, las instrucciones de cada receta y los SHA-256 de las descargas. Rechaza HTML huérfano, botones de una receta en el HTML entregado antes de detectar capacidades y precargas del compilador. El workflow de apuntes la ejecuta sobre el build completo. El workflow del editor comprueba además el manifiesto y las cabeceras del runtime aislado. El despliegue ordinario conserva las fichas, los pasos locales y las descargas. Antes de publicar, el CI comprueba que los archivos de la vista previa de C++ estén ausentes. [Apuntes](../cpp.md) · [Auditoría](../../scripts/verify-cpp-publication.mjs)

## TDD y regresiones

- **Rojo.** El cotejo en Git encontró `static/practice/cpp/proyectos/herramientas/build/construir-con-make-y-cmake.zip` ignorado por la regla general `build/`. La prueba del flujo de CI también falló al buscar la auditoría tras el build. **Verde.** Pasaron las mismas aserciones con la excepción de ruta y la auditoría incorporada a los workflows. `unzip -t` validó los tres archivos del ZIP. [Fallo en CI](https://github.com/adndvlp/AllDoc/actions/runs/48726394410)
- En la ejecución previa del panel, Enter llegaba antes de que CodeMirror aceptara la sugerencia. La prueba mantiene la comprobación de inserción y espera el intervalo de interacción. El reto de inventario comprueba una declaración visible del borrador y los resultados con la semilla y con datos editados. La regresión de SQLite ejecuta una selección real y comprueba varios resultados, cero filas y el tratamiento del HTML como texto. [Diagnóstico previo](https://github.com/adndvlp/AllDoc/actions/runs/48721032873)
- En macOS arm64 con Node 26.13.1 pasaron 37 pruebas de código, cinco de contrato y proyecto, los dos chequeos de tipos y el cotejo de las fuentes generadas de C y C++. El proyecto integrador pasó CMake/CTest con Apple Clang 21.0.0. La auditoría pasó sobre el build anterior de vista previa con 169 fichas, 17 rutas cortas, 177 recetas y 10 descargas. También validó la integridad y las cabeceras de su runtime desde disco.
- Playwright encontró 32 casos para la vista previa y las regresiones de C, Rust y SQLite. El caso de cierre abre por teclado a 320 px y 200 %, comprueba que Tab salga del editor, ejecuta C++ editado sin red y cierra con Esc devolviendo el foco. El build actualizado y la ejecución de esos 32 casos quedan pendientes en GitHub Actions. La sandbox local devuelve `EPERM` al abrir el servidor de pruebas. [CI de apuntes](../../.github/workflows/c-docs.yml) · [CI del editor](../../.github/workflows/cpp-editor.yml)

## Matriz y límites del editor

- La matriz anterior aprobó las 38 recetas nuevas con Clang y LLD 20.1.2 en Ubuntu 24.04. Los proyectos usaron Chromium 159.0.8154.6 de escritorio y móvil emulado, Firefox 159.0 y WebKit 27.2 de escritorio. El informe de medición conserva muestras, versiones, bytes y memoria observable. El trabajo de Windows de la entrega anterior pasó Win32 y Winsock con MSVC. [Resultados de las recetas](https://github.com/adndvlp/AllDoc/actions/runs/48721032873/artifacts/16491045128) · [Mediciones](https://github.com/adndvlp/AllDoc/actions/runs/48721032856/artifacts/16490368892) · [Windows](https://github.com/adndvlp/AllDoc/actions/runs/48726394410/job/149784816049)
- El compilador usa un `main.cpp` C++20 de hasta 64 KiB, con 32 KiB de entrada estándar y hasta 32 argumentos que suman 8 KiB. stdout y stderr comparten 64 KiB. Clang y LLD tienen un máximo de 224 MiB de memoria lineal cada uno y el programa tiene 64 MiB. El motor limita compilación y enlace a 15 s y la ejecución a 2 s. Las partes comprimidas suman 28,04 MiB y la mayor mide 14,36 MiB. [Toolchain, avisos y mediciones de referencia](cpp-point-3.md)
- El motor compila y ejecuta sin red tras la preparación en la misma sesión. C++23, excepciones, concurrencia, módulos, archivos de proyectos, varias unidades de traducción y APIs de plataforma se prueban con las instrucciones locales de cada ficha. El navegador debe admitir Workers, WASM, descompresión y verificación de integridad para abrir la práctica. Safari real en macOS/iOS, Chrome en un Android físico y la entrega de la vista previa en Cloudflare siguen pendientes de comprobar.

## Mantenimiento

Editar `specs/cpp.md`, regenerar con `npm run prepare:cpp` y conservar las fichas y las descargas generadas en Git. El chequeo de CI coteja ambas con la fuente. Para acreditar una nueva receta, incorporarla a la matriz de `cpp-web-recipes.mjs` con entrada, argumentos, salida y estado esperado. `npm run verify:cpp:recipes` vuelve a compilar y ejecutar en los cuatro perfiles. Si cambia la receta o el runtime, se requiere un informe que corresponda a sus nuevos hashes antes de ofrecer el botón en vista previa. [Matriz de recetas](../../scripts/lib/cpp-web-recipes.mjs)
