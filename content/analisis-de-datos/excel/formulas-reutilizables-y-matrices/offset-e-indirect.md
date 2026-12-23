---
titulo: OFFSET e INDIRECT
orden: 70
busqueda: [DESREF, INDIRECTO, rango dinámico]
ensena: referencia-calculada
terminos: [OFFSET, DESREF, INDIRECT, INDIRECTO]
referencia: https://support.microsoft.com/es-es/excel/functions/offset-function
---

## Qué aprenderás

A llegar a una celda contando pasos desde otra o escribiendo su dirección como texto.

## Para qué sirve

Cada semana revisas el importe de un pedido distinto. Quieres cambiar un solo número y que la fórmula lea otra celda, sin volver a escribir la referencia.

## Idea intuitiva

Puedes guiar a alguien hasta una casa de dos maneras. Una es decir «desde la farmacia, una puerta más abajo». La otra es darle la dirección escrita en un papel.

```datos
tablas:
  - nombre: dos caminos a I3
    columnas: [función, indicación, valor]
    filas: [[OFFSET, I2 y 1 abajo, '300'], [INDIRECT, '"Sales!I3"', '300']]
descripcion: OFFSET parte de I2 y baja una fila. INDIRECT lee el texto Sales!I3. Las dos llegan a I3 y devuelven 300.
```

## Definición precisa

OFFSET (DESREF) parte de una celda, avanza las filas y las columnas que le indiques y devuelve lo que hay en la celda a la que llega. En las filas, un número positivo baja y uno negativo sube. En las columnas, uno positivo va a la derecha y uno negativo a la izquierda. El 0 no se mueve.

INDIRECT (INDIRECTO) recibe un texto que contiene una dirección y devuelve lo que hay en esa celda.

Excel vuelve a calcular las dos cada vez que cambias un dato del libro, aunque ellas no lean ese dato. Si hay muchas, el libro va más lento.

## Ejemplo [1] · Leer el importe del segundo pedido de dos maneras

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600']]
    resaltar: {filas: [2]}
descripcion: La columna amount contiene el importe de cada pedido (order_id). El 102, resaltado, está en la fila 3 y vale 300.
```

1. En Sales, localiza I2, el importe del pedido 101, e I3, el importe del 102.

2. En A1321 de Scratch escribe OFFSET con tres argumentos. `Sales!I2` es el punto de partida, `1` baja una fila y `0` deja la misma columna. Pulsa Entrar.

3. En A1322 escribe INDIRECT con la dirección entre comillas, `"Sales!I3"`. Pulsa Entrar y selecciona A1322.

```excel probar
=OFFSET(Sales!I2,1,0)
=INDIRECT("Sales!I3")
```

### Resultado

```text
300
300
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=INDIRECT("Sales!I3")'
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
    - ['300', '']
    - ['300', '']
  desde: A1321
  pestana: Scratch
  mostrar: A1321:B1322
  seleccionar: A1322
descripcion: En Scratch, tras pulsar Entrar, A1321 muestra 300 y A1322 muestra 300. Con A1322 seleccionada, la barra de fórmulas muestra =INDIRECT("Sales!I3").
```

OFFSET baja de I2 a I3. INDIRECT convierte el texto en la dirección de I3. Las dos muestran 300, el importe del pedido 102.

## Comprueba

¿Qué número cambias en OFFSET para leer el importe del pedido 103 y qué sale?

### Respuesta

El segundo argumento pasa a ser 2. `=OFFSET(Sales!I2,2,0)` llega a I4 y da 600.

## Error frecuente

`=INDIRECT(Sales!I3)` sin comillas muestra `#REF!`, error de referencia. La función lee lo que hay en I3, que es 300, y 300 no es una dirección. Escribe la dirección entre comillas.

## Nota

Para leer una posición de una lista suele bastar INDEX (INDICE). `=INDEX(Sales!I2:I9,2)` da el segundo importe, 300, y Excel solo la recalcula cuando cambian sus datos.

## Para recordar

Si ya sabes qué celda quieres, señálala directamente. Reserva estas funciones para cuando la posición sale de una cuenta o de un texto.

## Ejercicio

```datos
tablas:
  - nombre: Targets
    fuente: excel-ventas@1/Targets
    columnas: [month, actual]
    filas: [['2026-01-01', '500'], ['2026-02-01', '700']]
descripcion: En Targets, actual contiene lo vendido cada mes (month). El 500 de enero está en C2 y el 700 de febrero en C3.
```

En la hoja Targets, actual es lo vendido cada mes. Te piden el dato de la fila 3. ¿Cómo lo lees con OFFSET desde C1? ¿Y con INDIRECT, si unes el texto `"Targets!C"` y el número 3 con el signo `&`, que junta dos textos en uno?

### Solución

`=OFFSET(Targets!C1,2,0)` baja dos filas desde C1. `=INDIRECT("Targets!C"&3)` forma el texto Targets!C3 y lee esa celda. Las dos dan 700. Para leer la fila 2 escribirías 1 en OFFSET, que cuenta los pasos desde C1, y 2 en INDIRECT, que usa el número de la fila.
