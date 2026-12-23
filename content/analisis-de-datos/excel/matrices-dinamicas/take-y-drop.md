---
titulo: TAKE y DROP
orden: 80
busqueda: [top n, take, drop]
ensena: recorte-de-matriz
terminos: [TAKE, TOMAR, DROP, EXCLUIR, recorte de matriz]
referencia: https://support.microsoft.com/es-es/excel/functions/take-function
---

## Qué aprenderás

A conservar o quitar un número de filas al principio o al final de una lista.

## Para qué sirve

Hay tiempo para revisar solo dos pedidos. Te piden los dos de mayor importe, aunque alguno esté cancelado. En caso de empate interesa primero el número más bajo.

## Idea intuitiva

Ordena las tarjetas por importe y toma las dos de arriba. Si en cambio retiras las dos primeras, te quedas con el resto del montón.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600'], ['104', '300'], ['105', '100'], ['106', '200'], ['107', '300'], ['108', '100']]
    resaltar: {filas: [2, 3]}
descripcion: En Sales se resaltan los pedidos 103 y 102 de la columna order_id. El 103 tiene 600 en amount (importe). El 102 es el menor número entre los pedidos de 300.
```

## Definición precisa

TAKE (TOMAR) conserva filas y DROP (EXCLUIR) las retira. El primer argumento es la lista de partida. El segundo cuenta filas desde el principio si es positivo o desde el final si es negativo. Un tercer argumento permite hacer lo mismo con las columnas.

## Ejemplo [1] · Conservar los dos pedidos de mayor importe

1. En Sales identifica las columnas order_id y amount de tSales. En la fórmula, SORTBY ordena los pedidos por importe de mayor a menor con -1 y por número de menor a mayor con 1 para resolver los empates.

2. En A1201 de Scratch escribe TAKE. Su primer argumento es la lista ordenada, así que SORTBY va entera dentro de los paréntesis de TAKE. Cuando la cierres, escribe una coma y la cantidad 2. Deja libre la celda de abajo, pulsa Entrar y selecciona A1201.

```excel probar
=TAKE(SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1),2)
```

### Resultado

```text
103
102
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TAKE(SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1),2)'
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
    - ['102', '']
  desde: A1201
  pestana: Scratch
  mostrar: A1201:B1202
  seleccionar: A1201
descripcion: En Scratch, tras pulsar Entrar, A1201 muestra 103 y A1202 muestra 102. Con A1201 seleccionada, la barra de fórmulas muestra =TAKE(SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1),2).
```

La lista ordenada comienza por 103, 102, 104 y 107. El recorte conserva solo 103 y 102. Los otros dos pedidos de 300 quedan fuera porque ya se completaron las dos plazas.

## Comprueba

Sobre los ocho pedidos en su orden original, ¿qué devuelve `=DROP(tSales[order_id],-6)`?

### Respuesta

101 y 102. El signo negativo hace que se descarten las últimas seis filas de la tabla.

## Error frecuente

`=TAKE(tSales[order_id],0)` da `#CALC!`, error de cálculo. No queda ninguna fila que mostrar. Usa una cantidad distinta de cero para obtener datos.

## Nota

TAKE y DROP están en Microsoft 365 y Excel 2024. En Excel 2021 escribe solo la parte de SORTBY y lee las dos primeras filas del resultado.

## Para recordar

El nombre de la función decide si guardas o quitas. El signo decide desde qué extremo cuentas.

## Ejercicio

Obtén 107 y 108 en el orden original, primero conservando dos filas y después retirando seis. ¿Por qué coinciden las respuestas?

### Solución

`=TAKE(tSales[order_id],-2)` toma las dos últimas y `=DROP(tSales[order_id],6)` descarta las seis primeras. Hay ocho pedidos en la tabla, así que ambas dejan 107 y 108. Al añadir otro pedido solo la primera seguirá devolviendo dos filas.
