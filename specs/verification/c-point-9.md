# C · Punto 9. Estructuras, memoria y biblioteca estándar en WASI

El editor habilita 20 recetas autocontenidas del bloque C. El total de recetas acreditadas sube a 43. Cada ficha conserva su borrador y sus argumentos. Las recetas de archivos se ofrecen para el entorno propio. [IDs y recetas habilitadas](../../src/practice/adapters/c/examples.ts)

| Familia | Recetas verificadas |
| --- | --- |
| Tipos agregados | Seis recetas de estructuras, acceso a miembros, inventario, unión etiquetada, alineación y array flexible. |
| `<stdlib.h>` | Reserva y liberación de bloques, crecimiento con `realloc`, cálculo de tamaño, cadenas y matrices dinámicas, ordenación, búsqueda, valores absolutos y semilla reproducible. |
| `<math.h>` | `sqrt`, `pow`, `floor`, `ceil` y `fabs`. La sonda compara las raíces de 2 con un error absoluto menor que `1e-12`. |
| `<stddef.h>` y `<stdint.h>` | `offsetof`, `_Alignof`, `size_t` y comprobación con `SIZE_MAX`. |
| `<stdarg.h>` y `<time.h>` | Argumentos variádicos de tipo `double` e intervalo determinista mediante `difftime`. |

## Verificación

- Rojo. Las rutas nuevas carecían de un contexto de práctica y el editor aún no sugería `realloc`.
- Verde. Pasaron 63 pruebas dirigidas y la prueba de teclado en Chromium. `Ctrl+Espacio` muestra la función o cabecera y `Enter` reemplaza el token completo, incluido el texto a la derecha del cursor. En la sandbox se ejecutó el mismo caso de teclado con Chromium en un solo proceso.
- Clang 20.1.2 y LLD compilaron y ejecutaron las 43 recetas con Chromium 159.0.8154.6 en Apple M1. Tras preparar el motor se bloquearon las peticiones y se registraron cero accesos de red durante la ejecución.
- La prueba de memoria conserva dos reservas de 16 MiB, comprueba el inicio en cero de `calloc` y verifica que `malloc` rechaza una reserva adicional de 40 MiB. Un `realloc` fallido conserva los datos previos. El invitado alcanzó 1024 páginas, rechazó una página adicional y la ejecución posterior empezó con 128 KiB. La cuota de 64 MiB abarca la memoria lineal, incluida la pila.
- Las 20 recetas nuevas tardaron entre 27 y 39 ms al sumar compilación, enlace y ejecución, con una mediana de 31 ms en una corrida local con entrega interceptada. El informe de la sonda guarda el desglose por receta. La matriz con Firefox, WebKit y descarga a 50 Mbps corre en el workflow existente. [Sonda de C en GitHub Actions](../../.github/workflows/c-browser-probe.yml)

```sh
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test --test-concurrency=1 tests/c-practice.test.ts tests/c-navigation.test.ts tests/c-browser-probe.test.mjs tests/practice-drafts.test.ts tests/practice-session.test.ts tests/sql-navigation.test.ts tests/rust-practice.test.ts
npm run probe:c:browser -- --smoke --recipes
node --test tests/c-editor.browser.mjs
npm run typecheck
npm run typecheck:tests
```
