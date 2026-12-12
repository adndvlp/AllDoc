# Go · Punto 11. Concurrencia y cancelación en el navegador

12 de diciembre de 2026. Base `2d4c4c1`. [SDD de Go](../go-sdd.md#7-secuencia-de-entregas-y-tdd) · [Recetas nativas de B5](go-point-7.md)

La vista previa añade 27 fichas de Goroutines y sincronización, Canales y Tiempo y cancelación. El inventario abre su `main.go` editable. El ZIP conserva `go.mod`, las pruebas de Go y las instrucciones para terminal. La ficha de carreras de datos y los comandos con `-race` se usan desde el entorno nativo. [Admisión por ficha](../../src/practice/adapters/go/environment.ts) · [Acreditación por receta](../go/browser-recipes.json)

El perfil WASI incorpora `cmp`, `context`, `runtime`, `sync`, `sync/atomic` y `time`. El compilador y el analizador usan la misma lista de paquetes. Cada programa se ejecuta en su Worker, con un hilo de ejecución para las goroutines de Go. El plazo del supervisor sigue siendo de tres segundos, incluso si el programa espera un temporizador propio. [Perfil y límites](../../scripts/lib/go-browser-contract.mjs)

## Invariantes

| Caso | Comprobación |
| --- | --- |
| Inventario de cinco registros | Cada ID aparece una vez, ordenado de 1 a 5. La suma es 16 unidades. |
| Inventario reordenado y editado | Se conservan los cinco IDs y la suma cambia a 18 unidades. |
| Cancelación durante el procesamiento | Los primeros dos registros arrancan antes de cancelar. Se ordenan sus IDs para compararlos, se entregan cero resultados y termina el grupo completo. |
| Canal cerrado | El dato encolado conserva `ok=true`. Una vez agotado el canal, `ok=false`. |
| Temporizadores | Un ticker entrega los dos ticks esperados y un plazo positivo resuelve la espera. |
| Interbloqueo | El diagnóstico fatal de Go y su código de salida se distinguen del tiempo máximo impuesto por el panel. |
| Detener desde el panel | El Worker ocupado termina, el texto se conserva y la siguiente ejecución puede completar el programa. |

Las aserciones del inventario usan IDs ordenados y totales, sin depender del orden de ejecución de las goroutines. Los ensayos de cancelación se coordinan mediante canales que indican cuándo arrancaron los workers. La prueba de espera positiva usa un plazo breve para recorrer el temporizador real del motor. [Matriz de ejecución](../../scripts/lib/go-verify-browser-recipes.mjs) · [Recorrido del panel](../../tests/ui/go-practice.spec.ts)

## Verificación

En rojo faltaban el contexto acreditado del inventario y las 28 recetas de B5. Las mismas pruebas pasan con el archivo único, la excepción de `-race` y la comprobación del error fatal. [Pruebas de B5](../../tests/go-b5.test.mjs)

Pasaron las 28 recetas de B5 y las tres variantes de reordenamiento, cancelación y temporizador positivo con Go 1.27.4 nativo en macOS ARM64. La matriz completa verificó 126 ejecuciones en cada navegador, incluidas las regresiones B2–B3. Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2 completaron los casos sin solicitudes HTTP. Los once casos de sugerencias incluyen las firmas de `context.WithCancel` y `sync.WaitGroup.Go`.

La entrega binaria suma 24 005 121 bytes. El archivo mayor mide 10 484 511 bytes. Pasaron también 90 pruebas de código, los tipos de aplicación y pruebas, y los builds del sitio acotado y del runtime. El ZIP servido coincide byte a byte con el proyecto de la ficha.

Los 12 recorridos del panel pasaron en Chromium de celular y escritorio, Firefox y WebKit. Verificaron el inventario editado sin red, la cancelación del contexto, el plazo del supervisor, la recuperación con el mismo editor y el acceso a las recetas locales de carreras de datos.

```sh
npm run prepare:go:browser
npm run verify:go:recipes
```

La CI ejecuta la matriz sin red antes del build de vista previa y prueba la cancelación y la recuperación en el panel. La publicación general sigue pendiente de medir la memoria total y de las pruebas en iOS y Android físicos. [Workflow](../../.github/workflows/go-editor.yml)
