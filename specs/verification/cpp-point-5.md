# C++ · Punto 5. Editor inicial en vista previa

El perfil `cpp-browsercc` se habilita al compilar la aplicación y el runtime con `PRACTICE_CPP_PREVIEW=1`. Abre cuatro recetas de B1 en el panel contextual. Cada receta conserva su propio borrador de `main.cpp`, stdin y argumentos, y mantiene disponible el comando local. [SDD](../cpp-sdd.md#6-integración-con-el-editor-de-alldoc)

| Ficha | Caso probado con los binarios empaquetados |
| --- | --- |
| Introducción | Escribe `Hola, C++`. |
| `argc` y `argv` | Trata `Ana María` como un solo argumento. |
| `std::cin` | Lee la cantidad del ejemplo desde stdin y escribe `Cantidad: 4`. |
| Referencias `T&` | Modifica el entero original y escribe `5`. |

El panel prepara el runtime al abrirse. Durante la preparación, informa los bytes de toolchain verificados. El usuario ejecuta el archivo completo con el botón o el atajo del editor. La sesión distingue compilación, enlace y ejecución, presenta stdout y stderr, conserva la revisión ejecutada y permite ir a la línea y columna que Clang señaló. CodeMirror ofrece completado léxico de palabras clave, cabeceras y algunos miembros de `std::`. La entrada del programa se puede desplegar debajo del encabezado.

El iframe de C++ usa el origen separado de práctica y el canal de mensajes existente. En ambos Workers se aplica `connect-src 'none'`. El perfil inicial usa C++20 sin excepciones y conserva las cuotas verificadas en el prototipo, incluidos 64 KiB de fuente, 32 KiB de stdin, hasta 32 argumentos con un total de 8 KiB, 64 KiB combinados de salida y dos segundos de ejecución. La compilación tiene su propio plazo. Los grupos posteriores y las recetas que requieren otra capacidad conservan **Ejecutar en tu entorno**. [Prototipo](cpp-point-3.md)

## Evidencia

- La prueba roja sobre `75553d3` rechazó la solicitud válida de `main.cpp`. La misma aserción pasó con el perfil nuevo y las pruebas conservaron el rechazo de selección, segundo archivo, argumentos inválidos y exceso de bytes.
- Pasaron 36 pruebas dirigidas de C++, C, rutas, inventario de recetas y HTTP. También pasaron ambos chequeos de tipos. Los casos comprueban separación de borradores, compatibilidad del entorno, rangos de completado, columna UTF-16 y validación del progreso por sesión.
- La compilación del runtime produjo el iframe y los binarios de C++ con sus reglas de caché y CSP. Las cuatro recetas de la tabla se ejecutaron con ese runtime en Workers de Node 26.13.1 y sin descargas posteriores a la preparación. Las salidas coincidieron con los apuntes. La prueba del contador final registró tres incrementos que sumaron 29 397 634 bytes verificados.
- La compilación de la vista previa generó las 169 fichas de C++ y sus 17 rutas cortas antes del ajuste final del contador. Playwright encontró 21 recorridos para celular, tableta y laptop, 12 de C++ y nueve de regresión de C, Rust y SQLite. La ejecución y el build del panel final quedan en CI. El servidor local devolvió `EPERM` y Chromium abortó al solicitar el puerto Mach. [Workflow del editor](../../.github/workflows/cpp-editor.yml)
- Cloudflare staging sigue pendiente. El workflow de producción conserva su configuración actual y la vista previa requiere la activación explícita del perfil. [Matriz de la prueba de concepto](https://github.com/adndvlp/AllDoc/actions/runs/47295869757)

```sh
npm run prepare:cpp:browser
PRACTICE_CPP_PREVIEW=1 npm run build:runtime
node --test tests/cpp-practice.test.ts tests/c-practice.test.ts
PRACTICE_CPP_PREVIEW=1 npm run test:ui -- tests/ui/cpp-practice.spec.ts --project=laptop
```
