---
titulo: Campos y elementos calculados
orden: 60
busqueda: [calculated field, calculated item, fórmula en tabla dinámica]
ensena: campo-calculado
terminos: [campo calculado, campos calculados, elemento calculado, elementos calculados, Campo calculado]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion]
referencia: https://support.microsoft.com/es-es/excel/calculate-values-in-a-pivottable
---

## Qué aprenderás

A añadir a una tabla dinámica una cuenta tuya, hecha con sus totales.

## Para qué sirve

La tienda paga una comisión del 10 % sobre lo que vende. La tabla tSales tiene el importe de cada pedido, pero no la comisión. Quieres verla en el resumen, al lado de cada suma, sin añadir columnas a los datos.

## Idea intuitiva

Tienes la hoja con el total de cada tienda. Quieres el 10 %, que es 10 de cada 100: 10 ÷ 100 = 0.10. Tomas la calculadora, multiplicas cada total por 0.10 y apuntas el resultado al lado. No vuelves a los tickets: trabajas con los totales.

```datos
tablas:
  - nombre: totales
    columnas: [tienda, suma]
    filas: [[norte, 40], [sur, 25]]
  - nombre: totales con comisión
    columnas: [tienda, suma, comisión]
    filas: [[norte, 40, 4], [sur, 25, 2.5]]
    resaltar: {columnas: [comisión]}
operacion: multiplicar cada total por 0.10
descripcion: Norte suma 40 y sur 25. Al multiplicar cada total por 0.10 sale la comisión, resaltada, 4 en norte y 2.5 en sur.
```

## Definición precisa

Un **campo calculado** (calculated field) es un campo nuevo de la tabla dinámica que defines con una fórmula. En la fórmula escribes nombres de otros campos, no celdas. Excel suma primero cada campo en su grupo y aplica la fórmula a esas sumas.

Un **elemento calculado** (calculated item) es otra cosa: añade una fila a un campo a partir de otras filas suyas. Por ejemplo, dentro de status, una fila que junte completed y pending. Esta ficha practica el primero.

## Ejemplo [1] · Comisión fija

1. Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha.
2. Abre la pestaña Analizar tabla dinámica (PivotTable Analyze), que está en la cinta mientras tengas elegida una celda del resumen. Pulsa Campos, elementos y conjuntos (Fields, Items, & Sets) y elige Campo calculado:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos, Analizar tabla dinámica]
  boton: Campos, elementos y conjuntos ▾
  lista: [Campo calculado…, Elemento calculado…]
elegir: {cinta: Analizar tabla dinámica, lista: Campo calculado…}
descripcion: La pestaña Analizar tabla dinámica elegida. Debajo, el botón Campos, elementos y conjuntos con su lista abierta y resaltada. Campo calculado está elegido; debajo está Elemento calculado.
```

3. En Nombre (Name) escribe Commission (comisión). En Fórmula (Formula), borra lo que haya y escribe `=amount*0.10`. Si tu Excel usa la coma para los decimales, escribe `=amount*0,10`.

```interfaz
app: excel-campo-calculado
resaltar: [nombre, formula]
valores:
  nombre: Commission
  formula: =amount*0.10
  campos: [order_id, order_date, customer_id, product_id, quantity, unit_price, status, channel, amount]
descripcion: El cuadro Insertar campo calculado. Nombre, resaltado, dice Commission. Fórmula, resaltada, dice =amount*0.10. Debajo está la lista de campos de tSales y, abajo, los botones Aceptar y Cerrar.
```

4. Pulsa Aceptar (OK).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '60'
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Etiquetas de fila, Suma de amount, Suma de Commission]
    - [cancelled, '600', '60']
    - [completed, '1200', '120']
    - [pending, '300', '30']
    - [Total general, '2100', '210']
  desde: A3
  pestana: Resumen
  mostrar: A3:C7
  seleccionar: C4
  dinamica: A3:C7
descripcion: La tabla dinámica con una columna nueva, Suma de Commission. Cancelled tiene 60, completed 120 y pending 30. El total general es 210.
```

completed (completados) suma 1200, y 1200 × 0.10 = 120. El total sale igual: 2100 × 0.10 = 210. En Sales no hay ninguna columna nueva; Commission solo existe en la tabla dinámica.

## Comprueba

Cambias la fórmula por `=amount*0.10+5`. En completed hay seis pedidos que suman 1200. ¿El resultado es 120 + 5 o 120 + 30?

### Respuesta

120 + 5 = 125. La fórmula se aplica una sola vez, a la suma del grupo. No recorre los pedidos, así que no añade 5 por cada uno.

## Error frecuente

Multiplicar dos campos que cambian en cada pedido, como la cantidad por el precio: `=quantity*unit_price`. En completed, las cantidades suman 14 y los precios, 650. El campo calculado multiplica esas sumas y da 14 × 650 = 9100, cuando lo vendido son 1200. Haz esa multiplicación en la tabla de datos, pedido a pedido, y resume después el resultado. En tSales ya está hecha: es amount.

## Nota

Más adelante harás tablas dinámicas con varias tablas a la vez. En ellas no hay campos calculados: esas cuentas se hacen de otra forma, que tiene sus propias fichas.

## Para recordar

Antes de fiarte de un campo calculado, haz la cuenta a mano en un grupo que tenga más de un pedido.

Sirve bien para multiplicar un total por un número fijo, como un impuesto o una comisión.

## Ejercicio

Añade un campo calculado llamado Tax (impuesto) que sea el 16 % de amount. ¿Qué fórmula escribes? ¿Qué sale en cada estado y en el total?

Al acabar, borra los dos campos. Abre otra vez el cuadro del paso 2, elige Commission en la lista que se abre con el botón ▾ de Nombre y pulsa el botón de eliminar (Delete). Haz lo mismo con Tax y pulsa Aceptar.

### Solución

```interfaz
app: excel-campo-calculado
resaltar: [nombre, formula]
valores:
  nombre: Tax
  formula: =amount*0.16
  campos: [order_id, order_date, customer_id, product_id, quantity, unit_price, status, channel, amount]
descripcion: El cuadro Insertar campo calculado. Nombre, resaltado, dice Tax. Fórmula, resaltada, dice =amount*0.16.
```

- cancelled: 600 × 0.16 = 96.
- completed: 1200 × 0.16 = 192.
- pending: 300 × 0.16 = 48.
- Total general: 2100 × 0.16 = 336, lo mismo que 96 + 192 + 48.
