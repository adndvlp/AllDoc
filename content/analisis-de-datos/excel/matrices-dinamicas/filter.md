---
titulo: FILTER
orden: 40
busqueda: [FILTRAR, filtro fórmula]
ensena: funcion-filter
terminos: [FILTER, FILTRAR, lista filtrada, error CALC]
referencia: https://support.microsoft.com/es-es/excel/functions/filter-function
---

## Qué aprenderás

A obtener una lista de pedidos que cumplen una condición y mostrar un aviso si queda vacía.

## Para qué sirve

Vas a revisar los pedidos cancelados. Copiar a mano cada número desde una lista larga te obliga a repetir la tarea cuando entran más pedidos.

## Idea intuitiva

Pon una marca junto a cada pedido cancelado. Lee los números marcados de arriba abajo y anótalos en otra hoja. La lista original se conserva.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, amount]
    filas: [['101', completed, '200'], ['102', completed, '300'], ['103', cancelled, '600'], ['104', completed, '300'], ['105', completed, '100'], ['106', completed, '200'], ['107', pending, '300'], ['108', completed, '100']]
    resaltar: {filas: [3]}
descripcion: La columna order_id indica el número de pedido, status su estado y amount su importe. Solo el 103, resaltado, figura como cancelled (cancelado). El 107 está pending (pendiente). Los demás están completed (completados).
```

## Definición precisa

FILTER (FILTRAR) recibe el rango que quieres devolver y una prueba que da TRUE (verdadero) o FALSE (falso) en cada fila. Conserva las filas donde da TRUE. El tercer argumento es el valor que se muestra si ninguna fila cumple la condición.

## Ejemplo [1] · Buscar pedidos cancelados

1. En Sales busca las columnas order_id y status de la tabla tSales. La referencia estructurada `tSales[order_id]` elige el número de pedido. La comparación `tSales[status]="cancelled"` comprueba el estado de cada fila.

2. En A1161 de Scratch escribe la fórmula con las dos partes en ese orden y añade el aviso `"Sin pedidos"`. Deja libres las celdas de abajo, porque el derrame puede ocupar una por pedido. Pulsa Entrar y selecciona A1161.

```excel probar
=FILTER(tSales[order_id],tSales[status]="cancelled","Sin pedidos")
```

### Resultado

```text
103
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=FILTER(tSales[order_id],tSales[status]="cancelled","Sin pedidos")'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - ['103', '']
    - ['', '']
  desde: A1161
  pestana: Scratch
  mostrar: A1161:B1162
  seleccionar: A1161
descripcion: En Scratch, tras pulsar Entrar, A1161 muestra 103. Con A1161 seleccionada, la barra de fórmulas muestra =FILTER(tSales[order_id],tSales[status]="cancelled","Sin pedidos").
```

El estado de la tercera fila de datos es el único que coincide con cancelled. FILTER toma de esa misma fila el número 103. La lista tiene una sola entrada.

## Comprueba

¿Qué verás si la prueba es `tSales[amount]>900` y conservas el mismo aviso?

### Respuesta

Sin pedidos. El importe mayor es 600, así que ninguna de las ocho filas pasa la prueba y se usa el tercer argumento.

## Error frecuente

`=FILTER(tSales[order_id],tSales[amount]>900)` muestra `#CALC!`. Este error CALC, de cálculo, aparece porque ninguna fila pasa la prueba y la fórmula no dice qué mostrar en ese caso. Añade el aviso como tercer argumento.

## Nota

FILTER está en Microsoft 365, Excel 2021 y Excel 2024.

## Para recordar

Separa lo que quieres leer de la prueba que decide qué filas entran en la lista.

## Ejercicio

Necesitas contactar a quien tiene un pedido pendiente. ¿Cómo extraes el número del pedido con estado pending?

### Solución

`=FILTER(tSales[order_id],tSales[status]="pending","Sin pedidos")` devuelve 107. Solo la séptima fila cumple la condición.
