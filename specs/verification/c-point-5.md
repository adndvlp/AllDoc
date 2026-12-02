# C · Punto 5. Práctica C17 en el editor

Siete fichas del bloque A ofrecen **Probar este ejemplo**. La acción abre `main.c` en el panel habitual y conserva el borrador de esa ficha. El botón Ejecutar y el atajo compilan el archivo completo. Las fichas también ofrecen **Ejecutar en tu entorno**. [Recetas habilitadas](../../src/practice/adapters/c/examples.ts)

Clang, LLD y el sysroot se cargan al abrir la práctica. El iframe de origen separado verifica los binarios, y Workers separados compilan y ejecutan. El Worker del programa empieza cada ejecución con stdin vacío, argumentos fijos y sin directorios preabiertos. El panel muestra compilación, enlace, ejecución, stdout, stderr, estado de salida y diagnósticos de la revisión ejecutada. Una ubicación física de `main.c` permite volver al editor.

La fuente se limita a 64 KiB y la memoria lineal del programa a 64 MiB. El watchdog concede dos segundos de ejecución y se mantiene fuera del Worker. La sesión prepara un Worker de reserva para recuperar la primera cancelación incluso sin conexión. Reiniciar el entorno destina nuevos Workers y conserva el borrador. Restaurar una edición solicita confirmación.

## Verificación

- La fase roja confirmó que C carecía de un perfil, un workspace por receta y validación del archivo en el puente. Pasaron 70 pruebas dirigidas de protocolo, catálogo, borradores, sesiones, sugerencias y regresiones de SQL y Rust, además de ambos chequeos de tipos.
- El compilador en Chromium acreditó las siete recetas, incluida la ubicación del identificador sin declarar. También comprobó enlace fallido, canales separados, código de salida, límites, cancelación y recuperación sin red.
- GitHub Actions acreditó la prueba técnica previa en Chromium, Firefox y WebKit por HTTP a 50 Mbps. El flujo de despliegue incluye una prueba de la compilación editada sin red y el diagnóstico de C en Firefox y WebKit antes de publicar. [Matriz del motor](https://github.com/adndvlp/AllDoc/actions/runs/46965055259)
- Pasaron los builds locales del runtime y de Docusaurus acotado a Lenguajes y las rutas de SQL. La distribución conserva los avisos de los componentes y aplica CSP de Worker con `connect-src 'none'`. [Avisos](../c/browser-licenses.txt)
- Pasaron los seis casos del editor de C y los tres de Rust en Chromium para celular, iPad y laptop. SQLite devolvió los resultados correctos en los tres tamaños. En laptop, la captura del panel y del documento coincide con la referencia. La diferencia de la captura completa se limita al sidebar de Análisis de datos del build acotado. [Pruebas del editor de C](../../tests/ui/c-practice.spec.ts)

```sh
npm run prepare:c:browser
npm run probe:c:browser -- --smoke --recipes
npm run typecheck
npm run typecheck:tests
```
