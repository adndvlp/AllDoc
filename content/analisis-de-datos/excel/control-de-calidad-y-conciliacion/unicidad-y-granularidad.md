---
titulo: Granularidad
orden: 20
busqueda: [primary key, duplicate id, granularidad, unicidad, grain, qué es una fila]
ensena: granularidad
terminos: [granularidad]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa, analisis-de-datos/excel/matrices-dinamicas/unique, analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion]
referencia: https://learn.microsoft.com/es-es/fabric/data-warehouse/dimensional-modeling-fact-tables
---

## Qué aprenderás

A decir qué representa cada fila de una tabla y a comprobarlo con una fórmula.

## Para qué sirve

Te piden cuántos clientes compraron. La tabla de pedidos tiene 8 filas y contestas 8. Pero hay clientes que compraron varias veces, y los contaste cada vez.

## Idea intuitiva

En una boda hay esta lista de invitaciones:

```datos
tablas:
  - nombre: 'invitaciones'
    columnas: ['familia', 'sillas']
    filas: [['Soto', '4'], ['Ruiz', '2'], ['Vega', '3']]
descripcion: Tres invitaciones. Familia Soto, 4 sillas. Familia Ruiz, 2 sillas. Familia Vega, 3 sillas.
```

¿Cuántos son? La lista tiene 3 filas, pero harán falta 9 sillas. Cada fila es una familia, no una persona.

## Definición precisa

La **granularidad** (grain) de una tabla es lo que representa cada una de sus filas. Se dice con una frase: «hay una fila por…». En la boda, hay una fila por familia.

La frase se comprueba con la columna que nombra lo que hay en cada fila. En la boda es la columna familia. Si de verdad hay una fila por familia, ninguna se repite, y hay tantas familias distintas como filas:

filas − valores distintos = 0

Si la resta no da 0, esa frase no es la de esta tabla, o hay filas repetidas por error. Si da 0, los datos no contradicen la frase. Quien sabe si es la buena eres tú, porque sabes qué se anota en cada fila.

## Ejemplo [1] · Comprobar pedidos únicos

```datos
tablas:
  - nombre: 'Sales, tabla tSales'
    columnas: ['order_id', 'customer_id', 'amount']
    filas: [[101, 'C1', 200], [102, 'C2', 300], [103, 'C1', 600]]
    resaltar: {filas: [1, 3]}
descripcion: Las tres primeras filas de tSales. Pedido 101, cliente C1, 200. Pedido 102, cliente C2, 300. Pedido 103, cliente C1, 600. Están resaltados los dos pedidos de C1.
```

En tSales, order_id es el número del pedido y customer_id, el código del cliente. ¿Hay una fila por pedido o una fila por cliente? Se prueban las dos frases.

1. En ventas.xlsx, abre Scratch y ve a A2525 con el cuadro de nombres.
2. Escribe la primera fórmula en A2525 y la segunda en A2526. Pulsa Entrar después de cada una y vuelve a seleccionar A2526.

```excel probar
=ROWS(tSales[order_id])-ROWS(UNIQUE(tSales[order_id]))
=ROWS(tSales[customer_id])-ROWS(UNIQUE(tSales[customer_id]))
```

- **ROWS** (FILAS) cuenta las filas de la columna.
- **UNIQUE** (UNICOS) deja cada valor una sola vez, y el segundo ROWS cuenta los que quedan.

### Resultado

```text
0
4
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ROWS(tSales[customer_id])-ROWS(UNIQUE(tSales[customer_id]))'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['0', '']
    - ['4', '']
    - ['', '']
  desde: A2525
  pestana: Scratch
  mostrar: A2525:B2527
  seleccionar: A2526
descripcion: Excel en la hoja Scratch. A2525 muestra 0 y A2526, seleccionada, muestra 4. La barra de fórmulas contiene =ROWS(tSales[customer_id])-ROWS(UNIQUE(tSales[customer_id])).
```

Con order_id da 0, y sabes que en cada fila se anota un pedido: la frase «hay una fila por pedido» vale. Con customer_id sobran 4 filas, porque son 8 y solo hay 4 clientes distintos. Al contar filas de tSales cuentas pedidos, no clientes.

## Comprueba

Una panadería guarda esta tabla. ¿Qué da la resta con la columna pedido? ¿Hay un error? Di la frase de esta tabla.

```datos
tablas:
  - nombre: 'pedidos de la panadería'
    columnas: ['pedido', 'producto']
    filas: [['501', 'pan'], ['501', 'queso'], ['502', 'pan']]
descripcion: Tres filas. Pedido 501, pan. Pedido 501, queso. Pedido 502, pan.
```

### Respuesta

Da 1: son 3 filas y 2 pedidos distintos. No es un error. En el pedido 501 compraron dos cosas, y hay una fila por cada producto de cada pedido. Lo que no debería repetirse es la pareja: el mismo pedido con el mismo producto.

## Error frecuente

Sumar un número que pertenece a algo más grande que la fila. A la panadería le añaden el total del pedido:

```datos
tablas:
  - nombre: 'pedidos de la panadería'
    columnas: ['pedido', 'producto', 'total']
    filas: [['501', 'pan', '30'], ['501', 'queso', '30'], ['502', 'pan', '12']]
    resaltar: {filas: [1, 2]}
descripcion: Las mismas tres filas con el total de su pedido. 501, pan, 30. 501, queso, 30. 502, pan, 12. Están resaltadas las dos filas del pedido 501.
```

La suma de total da 72, pero la panadería cobró 42. El pedido 501 costó 30 una sola vez, y como tiene dos filas, sus 30 se sumaron dos veces.

Guarda el total en otra tabla que tenga una fila por pedido, y súmalo allí.

## Nota

UNIQUE está en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores, cuenta cuántas veces sale cada valor con una columna de COUNTIF, igual que cuando buscaste filas duplicadas. Si todas dan 1, ningún valor se repite.

## Para recordar

Si no sabes terminar la frase «hay una fila por…», todavía no sumes ni cuentes nada.

Un código repetido puede ser normal o ser un fallo. Lo decide esa frase.

## Ejercicio

Un gimnasio anota las entradas de esta semana. Cada socio paga una cuota de 35 al mes. Hazlo en papel.

```datos
tablas:
  - nombre: 'entradas'
    columnas: ['día', 'socio', 'cuota']
    filas: [['lunes', 'Ana', '35'], ['lunes', 'Luis', '35'], ['martes', 'Ana', '35'], ['jueves', 'Ana', '35'], ['jueves', 'Eva', '35']]
descripcion: Cinco entradas. Lunes, Ana, 35. Lunes, Luis, 35. Martes, Ana, 35. Jueves, Ana, 35. Jueves, Eva, 35.
```

1. Termina la frase: «hay una fila por…».
2. ¿Qué da filas − socios distintos? ¿Es un fallo?
3. La columna cuota suma 175. ¿Cuánto pagan al mes estos socios?
4. Nadie entra dos veces el mismo día. ¿Qué dos columnas juntas no deberían repetirse?

### Solución

1. Por cada entrada de un socio.
2. 5 − 3 = 2. No es un fallo: Ana vino tres días.
3. 3 socios × 35 = 105. La cuota es del socio y del mes, no de cada entrada.
4. día y socio.
