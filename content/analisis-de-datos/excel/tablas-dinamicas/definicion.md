---
titulo: Tablas dinámicas
orden: 10
busqueda: [PivotTable, pivot, agrupar, resumen por grupos]
ensena: tabla-dinamica
anticipa: [actualizar-tabla-dinamica]
terminos: [tabla dinámica, tablas dinámicas, Campos de tabla dinámica, Etiquetas de fila, Total general, Analizar tabla dinámica]
referencia: https://support.microsoft.com/es-es/excel/get-started/create-a-pivottable-to-analyze-worksheet-data
---

## Qué aprenderás

A resumir una tabla por grupos sin escribir ninguna fórmula.

## Para qué sirve

Quieres saber cuánto suman los pedidos de cada estado: completados, cancelados y pendientes. Con fórmulas necesitas una por estado, y antes tienes que averiguar qué estados hay. Si después te piden lo mismo por canal de venta, empiezas de nuevo.

## Idea intuitiva

Tienes tickets de compra mezclados. Los separas en montones, uno por tienda, y apuntas cuánto suma cada montón. Los tickets siguen iguales; lo nuevo es la hoja con las sumas.

```datos
tablas:
  - nombre: tickets
    columnas: [tienda, importe]
    filas: [[norte, 10], [sur, 20], [norte, 30], [sur, 5]]
  - nombre: hoja con las sumas
    columnas: [tienda, suma]
    filas: [[norte, 40], [sur, 25]]
operacion: separar los tickets por tienda y sumar cada montón
descripcion: Cuatro tickets, dos de la tienda norte, de 10 y 30, y dos de la tienda sur, de 20 y 5. En la hoja con las sumas, norte tiene 40 y sur tiene 25.
```

## Definición precisa

Una **tabla dinámica** (PivotTable) es un resumen que Excel calcula a partir de una tabla: junta las filas que tienen el mismo valor en una columna y hace una cuenta con cada grupo. No cambia los datos de los que sale.

A cada columna de la tabla original la llama **campo** (field). Para empezar bastan dos decisiones:

- Qué campo forma los grupos. Va al área Filas (Rows).
- Qué campo se calcula. Va al área Valores (Values). Si son números, Excel los suma.

## Ejemplo [1] · Ventas por estado

1. Haz clic en la pestaña Sales (ventas) y después en A2, una celda de la tabla tSales. Sus datos no van a cambiar, así que no hace falta una copia.
2. En la pestaña Insertar (Insert) de la cinta, pulsa Tabla dinámica, el primer botón. Si se abre una lista, elige De una tabla o rango:

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Tabla dinámica ▾
  lista: [De una tabla o rango]
elegir: {cinta: Insertar, lista: De una tabla o rango}
descripcion: La pestaña Insertar elegida en la cinta. Debajo, resaltados, el botón Tabla dinámica y la opción De una tabla o rango de su lista. La lista puede tener más opciones.
```

3. Aparece este cuadro. Comprueba que pone tSales y que está elegida Nueva hoja de cálculo (New Worksheet):

```interfaz
app: excel-crear-tabla-dinamica
valores:
  rango: tSales
  destino: [◉ Nueva hoja de cálculo, ○ Hoja de cálculo existente]
descripcion: El cuadro para crear la tabla dinámica. El campo Tabla o rango dice tSales. Está elegida la opción Nueva hoja de cálculo. Abajo están los botones Aceptar y Cancelar.
```

4. Pulsa Aceptar (OK). Excel añade una hoja vacía. Haz doble clic en su pestaña, abajo, escribe Resumen y pulsa Entrar.
5. A la derecha está el panel Campos de tabla dinámica (PivotTable Fields). Si no lo ves, haz clic en A3. En la lista de campos, marca el cuadrito de status (estado) y luego el de amount (importe). El panel queda así:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  campos: [☐ order_id, ☐ order_date, ☐ customer_id, ☐ product_id, ☐ quantity, ☐ unit_price, ☑ status, ☐ channel, ☑ amount]
  filas: status
  valores: Suma de amount
descripcion: El panel Campos de tabla dinámica. Arriba, los nueve campos de tSales, con status y amount marcados. Abajo, las cuatro áreas. Filtros y Columnas están vacías. Filas, resaltada, tiene status, y Valores, resaltada, tiene Suma de amount.
```

No has elegido el área: Excel lleva los campos de texto a Filas y los de números a Valores.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: Etiquetas de fila
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Etiquetas de fila, Suma de amount]
    - [cancelled, '600']
    - [completed, '1200']
    - [pending, '300']
    - [Total general, '2100']
  desde: A3
  pestana: Resumen
  mostrar: A3:B7
  seleccionar: A3
  dinamica: A3:B7
descripcion: La hoja Resumen, que está antes de Sales. La tabla dinámica ocupa A3:B7. Tiene una fila por estado. Cancelled suma 600, completed 1200 y pending 300. La última fila, Total general, suma 2100.
```

- cancelled (cancelados) suma 600, completed (completados) 1200 y pending (pendientes) 300.
- Excel ha encontrado los tres estados y los ha puesto en orden alfabético.
- Total general (Grand Total) suma todos los pedidos: 2100.

Mientras tengas elegida una celda del resumen, la cinta muestra una pestaña más: Analizar tabla dinámica (PivotTable Analyze). Ahí están las opciones que solo sirven para tablas dinámicas.

Guarda la hoja Resumen. Las demás fichas de este grupo empiezan con ella, tal como está en la figura.

## Comprueba

Esta tabla tiene cinco gastos. Haces una tabla dinámica con tipo en Filas e importe en Valores. ¿Cuántas filas tendrá sin contar los encabezados ni el total? ¿Qué número lleva cada una?

```datos
tablas:
  - nombre: gastos
    columnas: [tipo, importe]
    filas: [[luz, 40], [agua, 15], [luz, 35], [internet, 30], [agua, 10]]
descripcion: Cinco gastos. Luz 40, agua 15, luz 35, internet 30 y agua 10.
```

### Respuesta

Tres, una por tipo: agua 25, internet 30 y luz 75. El total general es 130.

## Error frecuente

Querer corregir un dato en el resumen. Si un importe está mal, no puedes escribir encima de su suma: Excel no deja cambiar los números que calcula una tabla dinámica. Corrige el pedido en Sales y pide después a la tabla dinámica que lea los datos otra vez, como enseña la ficha «Actualizar y cambiar origen».

## Para recordar

Di la pregunta en voz alta: «cuánto importe hay por cada estado». Lo que va detrás de «por cada» es lo que pones en Filas.

Puedes borrar un resumen sin perder ni un pedido.

## Ejercicio

En Resumen quieres las ventas de cada canal en lugar de cada estado. Haz clic en A4, quita la marca de status en el panel y marca channel (canal). ¿Qué filas salen y cuánto suma cada una? ¿Cambia el total?

```datos
tablas:
  - nombre: pedidos
    fuente: excel-ventas@1/Sales
    columnas: [order_id, channel, amount]
    filas: [['101', Online, '200'], ['102', Store, '300'], ['103', Online, '600'], ['104', Online, '300'], ['105', Store, '100'], ['106', Online, '200'], ['107', Store, '300'], ['108', Online, '100']]
descripcion: Los ocho pedidos con su canal y su importe. Online tiene 200, 600, 300, 200 y 100. Store tiene 300, 100 y 300.
```

Al acabar, quita la marca de channel y vuelve a marcar status. Resumen queda como en el ejemplo.

### Solución

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: Online
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Etiquetas de fila, Suma de amount]
    - [Online, '1400']
    - [Store, '700']
    - [Total general, '2100']
  desde: A3
  pestana: Resumen
  mostrar: A3:B6
  seleccionar: A4
  dinamica: A3:B6
descripcion: La tabla dinámica de la hoja Resumen, ahora con dos grupos. Online suma 1400 y Store 700. El total general sigue siendo 2100.
```

Salen dos filas. Online (por internet) suma 200 + 600 + 300 + 200 + 100 = 1400. Store (en tienda) suma 300 + 100 + 300 = 700. El total sigue en 2100: son los mismos ocho pedidos, repartidos de otra forma.
