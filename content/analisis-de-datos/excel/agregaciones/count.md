---
titulo: COUNT
orden: 40
ensena: funcion-count
terminos: [COUNT, CONTAR]
referencia: https://support.microsoft.com/es-es/excel/functions/count-function
busqueda: [CONTAR, contar números]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/fecha-como-numero]
---

## Qué aprenderás

A contar cuántas celdas de un rango tienen un número.

## Para qué sirve

Cada pedido tiene un número en order_id y un código de cliente en customer_id. ¿Cuál de las dos columnas te sirve para contar pedidos con COUNT?

## Idea intuitiva

Fíjate en la primera fila de datos. Excel puede hacer cuentas con 101. En cambio, trata C1 como texto, aunque lleve una cifra.

```datos
tablas:
  - nombre: tres pedidos de tSales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, customer_id]
    filas: [['101', C1], ['102', C2], ['103', C1]]
  - nombre: COUNT en esas tres filas
    columnas: [columna, resultado]
    filas: [[order_id, '3'], [customer_id, '0']]
    resaltar: {filas: [1]}
descripcion: En los tres primeros pedidos de tSales, COUNT cuenta los números 101, 102 y 103 de order_id y da 3, resaltado. Los códigos C1, C2 y C1 de customer_id son texto y el recuento da 0.
```

## Definición precisa

En un rango, la función COUNT cuenta las celdas que contienen números, incluidas las fechas que Excel reconoce. Omite las celdas vacías, el texto, los valores lógicos y los errores. En español se llama CONTAR.

## Ejemplo [1] · Contar pedidos

1. En Scratch, ve a A131. Para contar toda la columna de números de pedido, escribe la fórmula con la referencia estructurada de order_id.

```excel probar
=COUNT(tSales[order_id])
```

2. Pulsa Entrar y vuelve a seleccionar A131.

### Resultado

```text
8
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNT(tSales[order_id])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['8', '']
    - ['', '']
  desde: A131
  pestana: Scratch
  mostrar: A131:B132
  seleccionar: A131
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A131, seleccionada, muestra 8, y la barra de fórmulas, resaltada, muestra =COUNT(tSales[order_id]).
```

Hay ocho pedidos. Cada fila de la columna order_id tiene un número, así que las ocho cuentan.

## Comprueba

En tSales, status guarda el estado de cada pedido. Hay seis completados, uno cancelado y uno pendiente. ¿Qué da `=COUNT(tSales[status])`?

```datos
tablas:
  - nombre: fecha y estado de los tres primeros pedidos
    fuente: excel-ventas@1/Sales
    columnas: [order_date, status]
    filas: [['2026-01-05', completed], ['2026-01-10', completed], ['2026-01-20', cancelled]]
descripcion: Las tres primeras fechas de order_date son el 5, el 10 y el 20 de enero de 2026. En status se lee completed, completed y cancelled.
```

### Respuesta

Da 0. Las ocho celdas contienen texto, aunque todas estén llenas.

## Error frecuente

Usar la columna de pedidos sin revisar si los números están guardados como texto. Si uno de los ocho lo estuviera, COUNT devolvería 7.

## Para recordar

Para contar pedidos con COUNT, elige una columna con un número por pedido.

## Ejercicio

La columna order_date contiene ocho fechas. El 5 de febrero se repite. ¿Qué da `=COUNT(tSales[order_date])` y por qué?

### Solución

Da 8. «Fecha como número» explica cómo almacena Excel las fechas para hacer cálculos con ellas. Cada fecha cuenta como un número, incluso cuando aparece dos veces.
