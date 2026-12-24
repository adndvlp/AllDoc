---
titulo: Métricas de negocio
orden: 10
busqueda: [KPI, indicador, métricas ventas]
ensena: metrica
terminos: [métrica, métricas]
referencia: https://support.microsoft.com/es-es/excel/key-performance-indicators-kpis-in-power-pivot
---

## Qué aprenderás

A dejar escrito qué cuenta un número antes de calcularlo.

## Para qué sirve

En una reunión, una persona dice que se vendió 2100 y otra dice que 1200. Las dos usaron la misma hoja y las dos sumaron bien. Una sumó todos los pedidos. La otra, solo los que se completaron.

## Idea intuitiva

¿Cuánto mide Iván? Con zapatos, 173 centímetros. Descalzo, 170. Los dos números están bien medidos, pero contestan a preguntas distintas. Si quieres comparar a dos personas, mídelas igual: las dos descalzas.

```datos
tablas:
  - nombre: altura de Iván
    columnas: [cómo se mide, centímetros]
    filas: [[con zapatos, 173], [descalzo, 170]]
descripcion: La misma persona mide 173 centímetros con zapatos y 170 descalza.
```

## Definición precisa

Una **métrica** es un número que dice cómo va algo, como un negocio, y que se calcula siempre de la misma manera. Para que todos obtengan el mismo resultado, escribe cuatro cosas:

- Qué se suma o se cuenta: importes, pedidos, clientes.
- Qué filas entran: por ejemplo, solo los pedidos completados.
- De qué fechas.
- En qué se mide: dinero, número de pedidos, porcentaje.

## Ejemplo [1] · Ventas completadas

1. Escribe la métrica con sus cuatro partes:

```datos
tablas:
  - nombre: ventas completadas
    columnas: [parte, decisión]
    filas: [[qué se suma, los importes], [qué filas, pedidos completados], [qué fechas, todas], [se mide en, dinero]]
descripcion: Las cuatro partes de la métrica. Se suman los importes de los pedidos completados, de todas las fechas de la hoja, y el resultado es dinero.
```

2. En la hoja de ventas (Sales), busca los pedidos que entran. La columna status dice el estado: completed es completado, cancelled es cancelado y pending es pendiente. El importe está en amount.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_date, status, amount]
    filas: [['2026-01-05', completed, '200'], ['2026-01-10', completed, '300'], ['2026-01-20', cancelled, '600'], ['2026-02-02', completed, '300'], ['2026-02-05', completed, '100'], ['2026-02-05', completed, '200'], ['2026-02-10', pending, '300'], ['2026-02-15', completed, '100']]
    resaltar: {filas: [1, 2, 4, 5, 6, 8]}
descripcion: Los ocho pedidos con su fecha (order_date), su estado y su importe. Están resaltados los seis completados. El tercero está cancelado y el séptimo, pendiente.
```

3. Abre Scratch, la hoja de pruebas. Para llegar a A2171, escríbelo en el cuadro de nombres y pulsa Entrar.
4. Escribe la fórmula y pulsa Entrar. SUMIFS (SUMAR.SI.CONJUNTO) suma los importes de las filas cuyo estado es completed. También sirve con una sola condición.

```excel probar
=SUMIFS(tSales[amount],tSales[status],"completed")
```

### Resultado

```text
1200
```

Vuelve a seleccionar A2171 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMIFS(tSales[amount],tSales[status],"completed")'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['1200', '']
    - ['', '']
    - ['', '']
  desde: A2171
  pestana: Scratch
  mostrar: A2171:B2173
  seleccionar: A2171
descripcion: Excel en la hoja Scratch. A2171, seleccionada, muestra 1200. La barra de fórmulas contiene =SUMIFS(tSales[amount],tSales[status],"completed").
```

Los ocho pedidos suman 2100. Quedan fuera los 600 del cancelado y los 300 del pendiente: 2100 − 600 − 300 = 1200.

## Comprueba

Otra métrica se llama «pedidos completados de febrero» y se mide en número de pedidos. Mira la tabla de arriba. ¿Cuánto vale? ¿Qué pedido de febrero queda fuera?

### Respuesta

Vale 4. En febrero hay cinco pedidos, y el del día 10 queda fuera porque está pendiente.

## Error frecuente

Decir solo «ventas» y sumar toda la columna. `=SUM(tSales[amount])` da 2100, con un pedido cancelado y otro pendiente dentro. Excel no avisa, porque la suma está bien hecha. El problema es que nadie dijo qué filas entraban.

## Nota

Una métrica que se vigila porque mide un objetivo importante se llama indicador clave (key performance indicator, KPI).

## Para recordar

Si dos personas traen números distintos, compara primero sus definiciones y después sus cuentas.

## Ejercicio

Una tienda anota lo que pasa con sus paquetes:

```datos
tablas:
  - nombre: paquetes
    columnas: [día, estado]
    filas: [[28 de febrero, entregado], [3 de marzo, entregado], [5 de marzo, devuelto], [9 de marzo, entregado], [1 de abril, entregado]]
descripcion: Cinco paquetes. Cuatro están entregados, el 28 de febrero, el 3 y el 9 de marzo y el 1 de abril. El del 5 de marzo está devuelto.
```

La métrica es «paquetes entregados en marzo». ¿Cuánto vale? ¿Cuánto saldría si alguien se olvida de mirar la fecha? ¿Y si se olvida del estado?

### Solución

Vale 2: los del 3 y el 9 de marzo. Sin mirar la fecha saldrían 4, todos los entregados. Sin mirar el estado saldrían 3, todos los de marzo, con el devuelto dentro.
