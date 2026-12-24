---
titulo: Filas, columnas y filtros
orden: 20
busqueda: [pivot rows columns filters, cruzar dos campos, tabla de doble entrada]
ensena: areas-de-tabla-dinamica
terminos: [Etiquetas de columna, área de filtros]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion]
referencia: https://support.microsoft.com/es-es/Excel/get-started/use-the-field-list-to-arrange-fields-in-a-pivottable
---

## Qué aprenderás

A cruzar dos campos en una tabla dinámica y a elegir qué datos entran en ella.

## Para qué sirve

Ya sabes cuánto suma cada estado. Ahora te preguntan dónde se perdió más dinero en cancelaciones, por internet o en la tienda. La respuesta depende de dos campos a la vez, el estado y el canal.

## Idea intuitiva

Un horario de clases tiene las horas a un lado y los días arriba. Para saber qué toca, miras donde se cruzan. Con las ventas pasa igual: aquí las frutas están a un lado y los días arriba.

```datos
tablas:
  - nombre: ventas de fruta
    columnas: [fruta, lunes, martes]
    filas: [[pera, 10, 20], [uva, 5, 8]]
    resaltar: {celdas: [[2, martes]]}
descripcion: Un cuadro con las frutas a un lado, pera y uva, y los días arriba, lunes y martes. Donde se cruzan uva y martes, resaltado, hay un 8.
```

## Definición precisa

El panel Campos de tabla dinámica (PivotTable Fields) tiene cuatro áreas. Cada una coloca el campo en un sitio del resumen:

- Filas (Rows): un grupo por fila, en el lado izquierdo.
- Columnas (Columns): un grupo por columna, arriba.
- Valores (Values): la cuenta de cada cruce.
- Filtros (Filters): una lista encima del resumen. Solo entran en las cuentas los datos que elijas en ella.

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filtros, columnas, filas, valores]
descripcion: Las cuatro áreas del panel, vacías y resaltadas. Arriba, Filtros a la izquierda y Columnas a la derecha. Abajo, Filas a la izquierda y Valores a la derecha.
```

## Ejemplo [1] · Cruzar estado y canal

1. Haz clic en la pestaña Resumen, la hoja de la ficha «Tablas dinámicas», y luego en A4. Debe tener status (estado) en Filas, Suma de amount (importe) en Valores y ningún filtro. Si no la tienes, créala como en esa ficha.
2. En la lista de campos del panel, pon el ratón sobre channel (canal). Mantén pulsado el botón, arrástralo hasta el área Columnas y suéltalo:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: columnas
valores:
  campos: [☐ order_id, ☐ order_date, ☐ customer_id, ☐ product_id, ☐ quantity, ☐ unit_price, ☑ status, ☑ channel, ☑ amount]
  columnas: channel
  filas: status
  valores: Suma de amount
descripcion: El panel con tres campos marcados, status, channel y amount. En las áreas, Filtros está vacía; Columnas, resaltada, tiene channel; Filas tiene status, y Valores tiene Suma de amount.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: cancelled
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Suma de amount, Etiquetas de columna, '', '']
    - [Etiquetas de fila, Online, Store, Total general]
    - [cancelled, '600', '', '600']
    - [completed, '800', '400', '1200']
    - [pending, '', '300', '300']
    - [Total general, '1400', '700', '2100']
  desde: A3
  pestana: Resumen
  mostrar: A3:D8
  seleccionar: A5
  dinamica: A3:D8
descripcion: La tabla dinámica ocupa ahora A3:D8. Hay una columna para Online, otra para Store y otra para el total. Cancelled tiene 600 en Online y nada en Store. Completed tiene 800 y 400. Pending no tiene nada en Online y tiene 300 en Store. Los totales de abajo son 1400, 700 y 2100.
```

Los 600 de cancelled (cancelados) están en la columna Online: todo lo cancelado era por internet. En completed (completados) hay 800 por internet y 400 en Store (tienda). C5 y B7 están vacías porque ningún pedido tiene esos dos valores a la vez.

## Comprueba

Pones los campos al revés: channel en Filas y status en Columnas. ¿Cambia el 800? ¿Dónde lo encuentras?

### Respuesta

No cambia: son los mismos pedidos. Está en la fila Online y la columna completed. Solo ha girado el resumen.

## Error frecuente

Poner en Filas un campo que casi no se repite, como order_id, el número de pedido. Salen ocho filas, una por pedido, y no has resumido nada. Agrupa por campos con pocos valores que se repitan, como el estado, el canal o el producto.

## Para recordar

También puedes poner dos campos en Filas. Con status arriba y channel debajo, dentro de cada estado salen sus canales.

Si el resumen queda demasiado ancho, pasa el campo de Columnas a Filas.

## Ejercicio

Ahora solo te interesan los pedidos de la tienda. Empieza con status en Filas y channel en Columnas, como en el ejemplo.

1. En el panel, arrastra channel desde Columnas hasta Filtros. Sobre el resumen, en A1, aparece channel, y en B1, una lista con el botón ▾.
2. Pulsa ese botón, elige Store y pulsa el botón de aceptar (OK).

¿Qué estados quedan y cuánto suman? ¿Por qué falta uno?

Al acabar, quita el filtro: abre la lista de B1, elige la primera opción, (Todas) (All), y pulsa el botón de aceptar (OK). Después quita la marca de channel en la lista de campos. Resumen vuelve a tener los tres estados.

### Solución

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: Store
  pestanas: [Resumen, Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [channel, Store]
    - ['', '']
    - [Etiquetas de fila, Suma de amount]
    - [completed, '400']
    - [pending, '300']
    - [Total general, '700']
  pestana: Resumen
  mostrar: A1:B6
  seleccionar: B1
  lista: B1
  dinamica: A3:B6
descripcion: La hoja Resumen con el filtro encima. A1 dice channel y B1 dice Store, con el botón de su lista. Debajo, la tabla dinámica tiene dos estados. Completed suma 400 y pending 300. El total general es 700.
```

Quedan completed con 400 y pending con 300. En total, 700. Falta cancelled porque ningún pedido de la tienda se canceló: al filtrar, ese grupo se queda sin pedidos y Excel no lo dibuja.
