# C · Punto 11. Preprocesador, proyectos y depuración

El bloque D incorpora 32 fichas y 34 recetas para ejecutar en el entorno propio. C suma 211 fichas. Las recetas de varios archivos incluyen 13 ZIP con las mismas fuentes, cabeceras y Makefile que se muestran en las fichas. [Apuntes](../c.md) · [Secuencia del SDD](../c-sdd.md#7-secuencia-de-entregas-y-tdd)

| Grupo | Fichas | Casos verificados |
| --- | ---: | --- |
| Preprocesador | 11 | Macros con argumentos, guardas ante doble inclusión, configuración con `-D` y diagnóstico de `#error`. |
| Compilación y proyectos | 10 | Intermediarios `.i`, `.s` y `.o`, enlace separado, bibliotecas estáticas y dinámicas, Make, tipos opacos e interoperabilidad con C++. |
| Errores y depuración | 11 | Fallo de compilación, símbolo ausente y su corrección, advertencia con salida exitosa, código de salida explícito, sanitizadores y punto de ruptura. |

## Verificación

- Rojo. Fallaron las cuatro pruebas iniciales de inventario, navegación, archivos de proyecto y clasificación de diagnósticos.
- Verde. Apple Clang 21.0.0 ejecutó las 34 recetas en macOS ARM64 con los comandos del apunte. ASan detectó el acceso fuera del bloque y UBSan detectó el desbordamiento de `int`. GCC 15.2.0 ejecutó las otras 32 recetas. En esa instalación de GCC, la comprobación previa de los dos sanitizadores quedó sin soporte.
- GNU Make 3.81 comprobó que, al cambiar únicamente la cabecera, se reconstruyen los dos objetos y el programa sigue dando `Subtotal: 24`. El ZIP conserva los bytes de todos los archivos de la ficha.
- LLDB resolvió el punto de ruptura de `subtotal` a partir de los símbolos de ambos compiladores. El recorrido con ejecución y argumentos está incluido para GDB cuando esté disponible en Linux.
- Pasaron 34 pruebas de regresión, incluidas las 181 recetas previas, el catálogo, las rutas, la búsqueda y la práctica de archivos. El generador cotejó las 211 fichas y sus descargas.
- El flujo de GitHub Actions comprueba las recetas en Linux y abre la ficha del ZIP y la del error de enlace en Chromium. La prueba del lector se dejó para ese flujo para evitar otra compilación completa con el espacio disponible en el equipo. [Verificar apuntes de C](../../.github/workflows/c-docs.yml) · [Prueba del lector](../../tests/ui/c.spec.ts)
