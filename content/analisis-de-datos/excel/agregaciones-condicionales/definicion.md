---
titulo: Agregaciones condicionales
orden: 10
busqueda: [SUMIF, COUNTIFS, filtrar y agregar]
ensena: agregacion-condicional
terminos: [agregación condicional, agregaciones condicionales, criterio, criterios]
anticipa: [funcion-sumif]
referencia: https://support.microsoft.com/es-es/excel/functions/sumif-function
---

## Qué aprenderás

A decidir qué filas participan en un cálculo sin borrar las demás.

## Para qué sirve

El informe de ventas incluye pedidos cancelados y pendientes. Para comunicar cuánto se vendió quieres reunir solo los importes de los pedidos completados.

## Idea intuitiva

Imagínate marcando las líneas pagadas de una cuenta. Al final sumas las cantidades de esas líneas y dejas las otras a la vista.

```datos
tablas:
  - nombre: estado y venta
    columnas: [situación, importe, ¿sumar?]
    filas: [[completado, '80', sí], [cancelado, '40', no], [completado, '20', sí]]
    resaltar: {filas: [1, 3]}
descripcion: Las filas resaltadas suman 80 más 20, es decir, 100. El pedido cancelado de 40 se conserva, pero queda fuera de la suma.
```

## Definición precisa

Una **agregación condicional** resume los valores que pasan una prueba. La regla para admitirlos se llama criterio. La función SUMIF (SUMAR.SI) permite sumar con un criterio.

## Ejemplo [1] · Sumar solo pedidos completados

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, amount]
    filas: [['101', completed, '200'], ['102', completed, '300'], ['103', cancelled, '600'], ['104', completed, '300'], ['105', completed, '100'], ['106', completed, '200'], ['107', pending, '300'], ['108', completed, '100']]
    resaltar: {filas: [1, 2, 4, 5, 6, 8]}
descripcion: Los números de pedido (order_id) resaltados son 101, 102, 104, 105, 106 y 108. Los importes de 103 y 107 se excluyen por su estado.
```

1. En Sales, la tabla de Excel tSales contiene el estado (status) y el importe (amount). Busca completed, que significa «completado». Descarta cancelled (cancelado) y pending (pendiente).

2. En A401 de Scratch escribe la fórmula. Cada referencia estructurada usa el nombre de la tabla y la columna entre corchetes. Primero indica dónde mirar, después qué buscar entre comillas y por último qué sumar. Pulsa Entrar y vuelve a A401.

```excel probar
=SUMIF(tSales[status],"completed",tSales[amount])
```

### Resultado

```text
1200
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMIF(tSales[status],"completed",tSales[amount])'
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
    - ['1200', '']
    - ['', '']
  desde: A401
  pestana: Scratch
  mostrar: A401:B402
  seleccionar: A401
descripcion: En Scratch, tras pulsar Entrar, A401 muestra 1200. Con A401 seleccionada, la barra de fórmulas muestra =SUMIF(tSales[status],"completed",tSales[amount]).
```

Los seis importes elegidos suman 200 + 300 + 300 + 100 + 200 + 100 = 1200. La venta de 600 y la de 300 pendiente siguen en la tabla.

## Comprueba

Sin editar la tabla, imagina que se completa el pedido pendiente de 300. En ese caso, ¿qué total se verá?

### Respuesta

Se verá 1500. Al cambiar su estado, la fila aporta 300 a los 1200 anteriores.

## Error frecuente

`=SUM(tSales[amount])` arroja 2100. Incluye 600 cancelados y 300 pendientes porque no comprueba el estado. Aplica el criterio antes de sumar.

## Nota

El botón de práctica coloca la primera fórmula en A1 de Scratch y la segunda, si la hay, en A11. Los pasos indican otras celdas para guardar los ejemplos en tu libro.

## Para recordar

Decide qué filas merecen entrar y después qué cantidad aporta cada una.

## Ejercicio

Cambia el criterio para averiguar cuánto se canceló. ¿Qué fórmula y qué total obtienes?

### Solución

`=SUMIF(tSales[status],"cancelled",tSales[amount])` da 600. Solo una fila tiene ese estado.
