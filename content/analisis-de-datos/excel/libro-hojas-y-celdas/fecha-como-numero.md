---
monta: hoja-de-calculo/fecha
orden: 45
busqueda: [serial fecha, número de serie, fecha]
---

## Definición precisa

Excel almacena las fechas como números de serie secuenciales para poder usarlas en cálculos. Según su ayuda, el 1 de enero de 1900 es el número 1 y el 1 de enero de 2008, el 39448. El formato de fecha muestra ese número como día, mes y año.

## Ejemplo [1] · Ver el número de una fecha

En la hoja Sales, la columna B, order_date (fecha del pedido), guarda fechas. B2 es el 5 de enero de 2026.

1. Haz clic en B2.
2. En Inicio (Home), abre la lista de formatos de número, que ahora muestra un formato de fecha, y elige General.

```interfaz
app: excel
resaltar: [cinta, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  barra-de-formulas: '46027'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
elegir:
  cinta: Inicio
hoja:
  datos:
    - [order_id, order_date]
    - [101, 46027]
  pestana: Sales
  mostrar: A1:B2
  seleccionar: B2
descripcion: Excel con la hoja Sales y la pestaña Inicio elegida en la cinta. Con el formato General, la fecha del pedido 101, en B2, se ve como 46027.
```

### Resultado

B2 se ve 46027, el número de serie del 5 de enero de 2026. Para volver a verla como fecha, elige Fecha corta (Short Date) en la misma lista.
