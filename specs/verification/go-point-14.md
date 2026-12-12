# Go · Punto 14. Ejercicios integradores y cierre del temario

12 de diciembre de 2026. Base `c88cfec`. [SDD de Go](../go-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente del temario](../go.md#ejercicios-integradores)

B7 añade cinco fichas en Lenguajes. El catálogo de Go reúne **232 fichas en 26 grupos**. Los cuatro ejercicios incluyen un ZIP con fuentes, manifiesto y pruebas. La CLI y la API incluyen el mismo inventario de cinco productos en JSON.

| Ejercicio | Resultado que se comprueba |
| --- | --- |
| Inventario en memoria | 16 unidades, 25000 centavos, un agotado y grupos ordenados. La lista vacía suma cero. Se comprueban datos inválidos y la búsqueda del ID 99. |
| CLI modular | `go run ./cmd/inventario -id 3` imprime `Pan 7`. Las pruebas de tabla cubren el ID ausente, el ID inválido y la lectura del JSON. |
| Procesamiento concurrente | Dos workers procesan los cinco IDs exactamente una vez y suman 16 unidades. La cancelación se coordina con canales y espera a que ambos workers terminen. Se ejecuta también el detector de carreras. |
| API local | `GET /productos` lista cinco IDs ordenados, el ID 3 devuelve 200 y el ID 99 devuelve 404. Un ID mal formado devuelve 400. Los tests comprueban el JSON, el estado y las cabeceras con Recorder y por loopback. |

Los proyectos B7 se ejecutan con las instrucciones locales de cada ficha. La matriz previa conserva sus 142 recetas de navegador acreditadas. [Acreditación de Go](../go/browser-recipes.json)

## Verificación

En rojo fallaron cuatro comprobaciones porque faltaban el grupo B7, sus proyectos, sus entradas de catálogo y los resultados del buscador. Las cuatro pasaron con los archivos generados. La verificación compara los ZIP publicados con la fuente, incluidas las rutas y los bytes de los datos de entrada. [Contrato y proyectos](../../tests/go-foundation.test.mjs) · [Catálogo, búsqueda y enlaces](../../tests/go-navigation.test.ts)

Pasaron 76 pruebas de código y protocolo, los tipos de aplicación y pruebas, y el cotejo de la generación de Go. Con Go 1.27.4 en macOS ARM64 pasaron las cinco salidas, `gofmt`, `go vet`, las pruebas de los proyectos, el detector de carreras y el contrato de la API con Recorder. [Recetas nativas](../../tests/go-examples.native.mjs)

Pasó el build acotado de vista previa. Las 232 fichas de Go se renderizaron y las 44 descargas del build coincidieron byte por byte con la fuente. [Pruebas del lector](../../tests/ui/go.spec.ts)

La corrida en macOS ARM64 confirmó las cinco recetas con Go 1.27.4 y el contrato de la API por loopback. Pasaron seis casos de Chromium repartidos entre celular de 320 px, iPad y laptop. El recorrido nuevo comprueba la ruta corta, el catálogo por teclado, la búsqueda, el favorito tras recargar, el 404 y la descarga del ZIP. En la primera corrida se usó el título de la ficha en la ruta como título del encabezado. El lector muestra «Ejercicios integradores» y los tres casos pasaron tras corregir esa expectativa.
