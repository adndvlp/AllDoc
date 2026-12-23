---
titulo: Rangos de fechas
orden: 100
busqueda: [ventas por mes, intervalo fechas]
ensena: intervalo-fechas
terminos: [rango de fechas, rangos de fechas, intervalo de fechas]
referencia: https://support.microsoft.com/es-es/excel/functions/sumifs-function
---

## Qué aprenderás

A incluir en un total todos los pedidos completados de un mes, aunque tengan hora.

## Para qué sirve

Quieres cerrar enero sin sumar cancelaciones ni dejar fuera compras de la última tarde del mes.

## Idea intuitiva

Imagina una puerta que se abre al empezar enero y se cierra justo cuando comienza febrero.

```datos
tablas:
  - nombre: enero de 2026
    columnas: [momento, ¿entra?]
    filas: [[1 de enero, sí], [31 por la tarde, sí], [1 de febrero, no]]
    resaltar: {filas: [2]}
descripcion: Entra todo enero, incluso la tarde del último día resaltada. El primer instante del 1 de febrero queda fuera.
```

## Definición precisa

Un intervalo de fechas queda delimitado por un comienzo y un final. Con SUMIFS pide fechas mayores o iguales al comienzo y menores que el inicio del mes siguiente. Las dos comparaciones se aplican sobre la misma columna.

## Ejemplo [1] · Sumar las ventas de enero

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_date, status, amount]
    filas: [['2026-01-05', completed, '200'], ['2026-01-10', completed, '300'], ['2026-01-20', cancelled, '600'], ['2026-02-02', completed, '300'], ['2026-02-05', completed, '100'], ['2026-02-05', completed, '200'], ['2026-02-10', pending, '300'], ['2026-02-15', completed, '100']]
    resaltar: {filas: [1, 2]}
descripcion: Las fechas de order_date se leen como año, mes y día. En enero hay tres pedidos. Los dos completados, de 200 y 300, se resaltan. El de 600 dice cancelled, cancelado. En febrero hay uno de 300 con estado pending, pendiente.
```

1. En la hoja Sales localiza la tabla tSales. La referencia estructurada `tSales[amount]` abarca todos sus importes. La columna status indica el estado y order_date la fecha del pedido. Busca completed (completado).

2. En A831 de Scratch escribe primero los importes. Agrega la condición de estado y dos condiciones de fecha. El signo `&` une cada comparación con la fecha que construye DATE. Pulsa Entrar y selecciona A831.

```excel probar
=SUMIFS(tSales[amount],tSales[status],"completed",tSales[order_date],">="&DATE(2026,1,1),tSales[order_date],"<"&DATE(2026,2,1))
```

### Resultado

```text
500
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUMIFS(tSales[amount],tSales[status],"completed",tSales[order_date],">="&DATE(2026,1,1),tSales[order_date],"<"&DATE(2026,2,1))'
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
    - ['500', '']
    - ['', '']
  desde: A831
  pestana: Scratch
  mostrar: A831:B832
  seleccionar: A831
descripcion: En Scratch, tras pulsar Entrar, A831 muestra 500. Con A831 seleccionada, la barra de fórmulas muestra =SUMIFS(tSales[amount],tSales[status],"completed",tSales[order_date],">="&DATE(2026,1,1),tSales[order_date],"<"&DATE(2026,2,1)).
```

Las dos primeras filas de enero aportan 200 y 300. La tercera está cancelada. El resto corresponde a febrero. El resultado de enero es 500.

## Comprueba

Si no compruebas el estado, ¿cuánto sumarías en enero?

### Respuesta

Sumarías 1100. Se añadirían los 600 del pedido cancelado a los 500 completados.

## Error frecuente

Usar como máximo el 31 de enero a las cero horas deja fuera esa tarde. Por ejemplo, el 31 a mediodía suma medio día a su fecha. Usa un límite estricto anterior al 1 de febrero.

## Para recordar

Encadena meses completos haciendo coincidir el final excluido de uno con el inicio incluido del siguiente.

## Ejercicio

Ajusta las fechas de la fórmula para sumar febrero de 2026. ¿Qué total queda después de excluir el pedido pendiente?

### Solución

`=SUMIFS(tSales[amount],tSales[status],"completed",tSales[order_date],">="&DATE(2026,2,1),tSales[order_date],"<"&DATE(2026,3,1))` da 700. Aportan 300, 100, 200 y 100. Los 300 pendientes quedan fuera.
