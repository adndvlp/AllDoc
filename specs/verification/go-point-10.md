# Go · Punto 10. Práctica B2–B3 y sugerencias con tipos

12 de diciembre de 2026. Base `6475423`. [SDD de Go](../go-sdd.md#7-secuencia-de-entregas-y-tdd) · [Integración del editor](go-point-9.md)

La vista previa incorpora 88 fichas de Texto y Unicode, Arrays, Slices, Mapas, Punteros, Estructuras, Métodos, Interfaces, Errores y defer, y Genéricos. Cada ficha abre la primera receta acreditada según su orden editorial y conserva su borrador por separado. Cinco variantes adicionales, verificadas en la matriz, siguen accesibles desde las instrucciones de terminal de sus fichas. Las dos fichas del punto 9 también siguen disponibles en la vista previa. [Acreditación](../go/browser-recipes.json) · [Selección de ejemplos](../../src/practice/adapters/go/environment.ts)

## Matriz por receta

| Entorno | Versión | Recetas y ediciones | Casos de sugerencias |
| --- | --- | ---: | ---: |
| Go nativo en macOS ARM64 | 1.27.4 | 95/95 | |
| Chromium | 159.0.8154.6 | 95/95 | 9/9 |
| Firefox | 159.0 | 95/95 | 9/9 |
| WebKit | 27.2 | 95/95 | 9/9 |

La matriz contrasta las 93 recetas originales y dos ediciones representativas de Unicode y `append`. Incluye dos rechazos de compilación con línea y diagnóstico, y dos panics con código de salida 2. Para los panics se compara el mensaje inicial y la salida estándar, que conserva la llamada diferida a `liberar` cuando corresponde. Tras preparar los recursos, los tres motores compilaron, ejecutaron y analizaron sin enviar solicitudes HTTP.

La evidencia fija Go 1.27.4, el destino WASI, los tres motores y la huella de cada receta, incluidas sus expectativas. El build de vista previa verifica también la huella del motor. Si cambia una receta aprobada, su acción de práctica requiere evidencia nueva. [Contrato de acreditación](../../scripts/lib/go-browser-recipes.mjs) · [Matriz reproducible](../../scripts/lib/go-verify-browser-recipes.mjs)

## Sugerencias

El editor usa `go/types` y los archivos de exportación de la toolchain fijada para sugerir identificadores visibles, miembros y firmas. La vista previa añade los paquetes `encoding/json`, `io`, `iter` y `maps` para cubrir los ejercicios. El analizador aplica la lista de paquetes, trabaja en su propio Worker y dispone de 64 MiB de memoria lineal y 1,5 s por consulta. Ejecutar un programa interrumpe el análisis en curso. [Analizador Go](../../scripts/lib/go-browser-analyze.go) · [Motor WASI](../../scripts/lib/go-browser-engine.mjs)

Los casos incluyen un identificador fuera de ámbito, una importación con alias, un paquete sombreado por una variable, campos, métodos con receptor puntero, firmas de la biblioteca estándar y una importación fuera de la lista. La prueba Unicode cubre la posición UTF-16 del editor frente a los offsets UTF-8 del analizador. Al completar dentro de un identificador se reemplaza solo ese identificador, conservando su receptor. Los recursos binarios de compilación y análisis suman 23 936 921 bytes transferidos, con un archivo máximo de 10 484 511 bytes.

## Verificación

Las pruebas empezaron en rojo por la falta de contexto para una receta B2 acreditada y de validación de evidencia. Pasaron con el catálogo por capítulo, el borrador por receta y la comprobación de evidencia caducada, parcial o ajena. [Pruebas de contrato](../../tests/go-b23.test.mjs)

Pasaron los tipos, los builds acotados del sitio y del runtime, y 88 pruebas de código. Playwright aprobó 20 casos de panel con Chromium en celular y laptop, y Firefox y WebKit en escritorio. El recorrido nuevo selecciona un campo tras un identificador con acento, conserva su receptor y ejecuta el programa corregido. También demuestra la corrección de la restricción genérica desde el diagnóstico. La corrida incluyó las regresiones de SQLite y Rust. [Pruebas de interfaz](../../tests/ui/go-practice.spec.ts)

```sh
npm run prepare:go:browser
npm run verify:go:recipes
```

El informe reproducible se guarda en `tmp/go-browser-probe/recipes-report.json`. La CI prepara los recursos y ejecuta la matriz antes de probar el panel. [Workflow](../../.github/workflows/go-editor.yml)

La habilitación pública conserva el requisito de medir el consumo total de memoria y probar en iOS y Android físicos.
