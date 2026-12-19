---
titulo: Columna calculada y @
orden: 30
ensena: columna-calculada
terminos: [columna calculada, columnas calculadas]
referencia: https://support.microsoft.com/es-es/office/usar-columnas-calculadas-en-una-tabla-de-excel-873fbac6-7110-4300-8f6f-aafa2ea11ce8
busqueda: ["[@quantity]", calculated column]
---

## Qué aprenderás

A escribir una fórmula una sola vez y que la tabla de Excel la copie en toda la columna.

## Para qué sirve

En tTargets quieres la diferencia entre lo vendido (actual) y la meta (target) de cada mes. Copiar la fórmula a mano es lento, y es fácil olvidarla en los meses nuevos.

## Idea intuitiva

La arroba, @, se lee «de esta fila»: `[@actual]` es una referencia estructurada al actual de la misma fila que la fórmula.

```datos
tablas:
  - nombre: tTargets con la columna nueva
    columnas: [month, target, actual, difference]
    filas:
      - ['2026-01-01', '600', '500', '-100']
      - ['2026-02-01', '650', '700', '50']
    resaltar: {columnas: [difference]}
descripcion: En cada fila, difference resta target de actual, los de esa misma fila. 500 menos 600 da -100, y 700 menos 650 da 50. La columna difference va resaltada.
```

## Definición precisa

Según la ayuda de Excel, una **columna calculada** usa una sola fórmula, que Excel aplica de forma inmediata a todas las celdas de la columna. La @ toma solo las celdas de la misma fila que la fórmula. Si escribes justo a la derecha de la tabla, Excel la amplía sola.

## Ejemplo [1] · Calcular la diferencia

1. En Targets, escribe difference en D1 y pulsa Entrar. La tabla crece hasta la columna D.
2. En D2, escribe =, haz clic en C2, escribe - y haz clic en B2.
3. Pulsa Entrar.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=[@actual]-[@target]'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [month, target, actual, difference]
    - ['2026-01-01', '600', '500', '-100']
    - ['2026-02-01', '650', '700', '50']
  pestana: Targets
  mostrar: B1:D3
  seleccionar: D3
  tabla: A1:D3
descripcion: Excel en la hoja Targets después de pulsar Entrar. La tabla ocupa A1:D3, con la columna nueva difference; se ven las columnas B a D. D2 muestra -100 y D3, seleccionada, 50. La barra de fórmulas, resaltada, muestra =[@actual]-[@target].
```

Al hacer clic, Excel escribió `[@actual]` y `[@target]`. Después rellenó D3 solo, con la misma fórmula.

## Comprueba

D3 tiene la misma fórmula que D2. ¿Por qué da 50?

### Respuesta

Porque la @ toma la fila 3: 700 menos 650.

## Error frecuente

Cambiar la fórmula en una sola celda de la columna. Esa celda deja de seguir a las demás, y Excel la marca con un triángulo verde en la esquina.

## Para recordar

Una fórmula sirve para toda la columna.

La @ significa esta fila.

## Ejercicio

Sin escribirla: si en tSales añadieras una columna con `=[@quantity]*[@unit_price]`, ¿qué mostraría en la fila 4?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '2'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja: {datos: excel-ventas@1, pestana: Sales, mostrar: E1:F4, seleccionar: E4, tabla: A1:I9}
descripcion: Excel en la hoja Sales, con la tabla tSales. La columna quantity muestra 2, 1 y 2 en las filas 2 a 4, y la columna unit_price, 100, 300 y 300.
```

### Solución

600: 2 unidades por 300. Coincide con su amount.
