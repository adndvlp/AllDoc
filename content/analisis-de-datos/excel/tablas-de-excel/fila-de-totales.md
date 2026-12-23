---
titulo: Fila de totales
orden: 40
ensena: fila-de-totales
terminos: [fila de totales, filas de totales]
anticipa: [funcion-subtotal]
referencia: https://support.microsoft.com/es-es/office/sumar-los-datos-de-una-tabla-de-excel-6944378f-a222-4449-93d8-474386b11f20
busqueda: [total row, total visible]
---

## Qué aprenderás

A añadir debajo de una tabla de Excel una fila que resume cada columna.

## Para qué sirve

Quieres ver el total de los importes de tSales debajo de los datos, sin escribir la fórmula y sin que se quede viejo.

## Idea intuitiva

Es la última línea de un ticket de compra: debajo de todo, el total.

```datos
tablas:
  - nombre: ticket
    columnas: [línea, importe]
    filas:
      - [pedido 101, '200']
      - [pedido 102, '300']
      - [seis pedidos más, '1600']
      - [Total, '2100']
    resaltar: {filas: [4]}
descripcion: Un ticket con tres líneas, 200, 300 y 1600, y debajo, resaltada, la línea Total con 2100.
```

## Definición precisa

Según la ayuda de Excel, la **fila de totales** se activa con la casilla Fila de totales, en Diseño de tabla. Cada celda de esa fila tiene una lista para elegir el cálculo, como la suma. Excel escribe la fórmula por ti, con SUBTOTAL (SUBTOTALES en Excel en español). El 109 de la fórmula significa «suma sin las filas ocultas»; no hace falta memorizarlo.

## Ejemplo [1] · Total de importes

1. Haz clic en cualquier celda de tSales.
2. En Diseño de tabla, marca Fila de totales:

```interfaz
app: excel-diseno-de-tabla
resaltar: opciones
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos, Diseño de tabla]
  nombre-de-tabla: tSales
  opciones: ['☑ Fila de encabezado', '☑ Fila de totales', '☑ Filas con bandas', '☑ Botón de filtro']
elegir: {cinta: Diseño de tabla}
descripcion: La pestaña Diseño de tabla está elegida y el nombre de tabla es tSales. En las opciones de estilo, resaltadas, Fila de totales está marcada.
```

3. Excel añade la fila 10, con Total en A10 y la suma de amount en I10.
4. Haz clic en I10. A su derecha aparece ▾, el botón de su lista.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUBTOTAL(109,[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [order_id, order_date, customer_id, product_id, quantity, unit_price, status, channel, amount]
    - ['101', '2026-01-05', C1, P1, '2', '100', completed, Online, '$200.00']
    - ['102', '2026-01-10', C2, P2, '1', '300', completed, Store, '300']
    - ['103', '2026-01-20', C1, P2, '2', '300', cancelled, Online, '600']
    - ['104', '2026-02-02', C3, P1, '3', '100', completed, Online, '300']
    - ['105', '2026-02-05', C2, P3, '2', '50', completed, Store, '100']
    - ['106', '2026-02-05', C1, P3, '4', '50', completed, Online, '200']
    - ['107', '2026-02-10', C4, P2, '1', '300', pending, Store, '300']
    - ['108', '2026-02-15', C3, P3, '2', '50', completed, Online, '100']
    - [Total, '', '', '', '', '', '', '', '2100']
  pestana: Sales
  mostrar: H1:I10
  seleccionar: I10
  tabla: A1:I10
  lista: I10
descripcion: Excel en la hoja Sales. La tabla ocupa A1:I10, y su última fila es la de totales, con Total en A10. Se ven las columnas H e I. I10, seleccionada, muestra 2100 y, a su derecha, el botón de su lista. La barra de fórmulas, resaltada, muestra =SUBTOTAL(109,[amount]).
```

Los ocho importes suman 2100. Con el formato de número de I2 puedes ver $2,100.00. La barra de fórmulas muestra la fórmula que escribió Excel.

## Comprueba

Haz clic en F10, el total de unit_price, pulsa su botón ▾ y elige el máximo (Máx). ¿Qué muestra?

### Respuesta

300, el precio más alto de la columna.

## Error frecuente

Escribir un pedido nuevo debajo de la fila de totales. La tabla termina en el total, así que el pedido queda fuera y tSales no lo ve. Quita antes la fila de totales.

## Para recordar

Una casilla añade el resumen.

La lista de cada celda elige el cálculo.

## Ejercicio

Si I2 pasara de 200 a 250, ¿qué mostraría I10?

### Solución

2150: el total se recalcula solo.
