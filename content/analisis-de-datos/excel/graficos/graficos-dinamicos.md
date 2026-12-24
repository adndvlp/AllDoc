---
titulo: Gráficos dinámicos
orden: 100
busqueda: [PivotChart, gráfico pivot]
ensena: grafico-dinamico
terminos: [gráfico dinámico, gráficos dinámicos, Campos de gráfico dinámico]
requiere: [analisis-de-datos/excel/tablas-dinamicas/definicion, analisis-de-datos/excel/ordenar-y-filtrar/definicion, analisis-de-datos/excel/graficos/definicion]
referencia: https://support.microsoft.com/es-es/excel/get-started/create-a-pivotchart
---

## Qué aprenderás

A dibujar una tabla dinámica y a cambiar lo que enseña desde el propio dibujo.

## Para qué sirve

Presentas las ventas por estado y alguien pide verlas por canal. Con un gráfico normal tendrías que preparar otra tabla y dibujarla. Quieres cambiar la pregunta y que el dibujo te siga.

## Idea intuitiva

Ana y Luis comparten en el teléfono la lista de la compra: leche, pan y huevos. Luis quita el pan en su teléfono y desaparece también en el de Ana. Si lo hubiera quitado Ana, habría pasado lo mismo. No son dos listas, es una sola vista en dos sitios.

```datos
tablas:
  - nombre: teléfono de Luis
    columnas: [comprar]
    filas: [[leche], [huevos]]
  - nombre: teléfono de Ana
    columnas: [comprar]
    filas: [[leche], [huevos]]
operacion: quitar el pan en uno lo quita en los dos
descripcion: Las dos pantallas después de quitar el pan. En el teléfono de Luis quedan leche y huevos. En el de Ana, también leche y huevos.
```

## Definición precisa

Un **gráfico dinámico** (PivotChart) es un gráfico unido a una tabla dinámica. Los grupos del área Filas forman el eje de abajo y los cálculos del área Valores, las alturas.

La unión va en los dos sentidos. Si filtras o cambias campos en el gráfico, cambia la tabla dinámica, y al revés.

No todos los dibujos valen. Un gráfico dinámico puede ser de columnas, barras, líneas o circular, pero no de dispersión.

## Ejemplo [1] · Ventas por estado

1. Ve a la hoja Resumen, la de la ficha «Tablas dinámicas», y haz clic en A4. La tabla dinámica debe estar así, con status en Filas, la suma de amount en Valores y ningún filtro:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: cancelled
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
  seleccionar: A4
  dinamica: A3:B7
descripcion: La hoja Resumen con la tabla dinámica en A3:B7. Cancelled 600, completed 1200, pending 300 y Total general 2100. Está seleccionada A4.
```

2. En la pestaña Insertar (Insert) de la cinta, pulsa Gráfico dinámico (PivotChart). Si se abre una lista, elige la primera opción, que se llama igual.
3. En el cuadro, elige Columna (Column) y el primer dibujo, Columna agrupada. Pulsa Aceptar (OK).

### Resultado

```grafica
tipo: columnas
titulo: Total
categorias: [cancelled, completed, pending]
series: {Total: [600, 1200, 300]}
botones: [Suma de amount, status ▾]
descripcion: Tres columnas. Cancelled 600, completed 1200 y pending 300. El gráfico lleva dos botones grises, Suma de amount y status con una flecha.
```

- Cada grupo de la tabla dinámica es una columna. La fila Total general no se dibuja.
- Arriba pone Total, y quizá también en una leyenda. Es el nombre que Excel da a la serie, no la suma de todo.
- Los botones grises son los campos que usa el gráfico. El que lleva flecha sirve para filtrar.

Prueba el filtro. Pulsa status ▾ en el gráfico, deja marcado solo completed (completados) y pulsa Aceptar:

```interfaz
app: excel-filtro
resaltar: valores
valores:
  valores: ['■ (Seleccionar todo)', '☐ cancelled', '☑ completed', '☐ pending']
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El menú que abre el botón status del gráfico. En la lista de valores, resaltada, solo completed está marcado. Abajo está elegido Aceptar.
```

El gráfico se queda con una columna:

```grafica
tipo: columnas
titulo: Total
categorias: [completed]
series: {Total: [1200]}
botones: [Suma de amount, status ▾]
descripcion: Una sola columna, completed, con 1200. Siguen los dos botones.
```

Mira ahora la tabla dinámica; si el gráfico la tapa, arrástralo. También se ha quedado con completed, y su Total general dice 1200.

## Comprueba

Una tabla dinámica tiene canal en Filas y muestra dos grupos. En la tabla, no en el gráfico, pones un filtro que deja solo uno. ¿Cuántas columnas quedan en su gráfico dinámico?

### Respuesta

Una. El filtro se ha puesto en la tabla, pero el gráfico está unido a ella y enseña los mismos grupos.

## Error frecuente

Creer que el filtro del gráfico solo afecta al gráfico. Filtras completed para una presentación, guardas el archivo y otra persona copia 1200 de la tabla dinámica como si fuera la venta de todos los estados. Los datos de Sales siguen enteros, pero el resumen no.

Quita el filtro al acabar: pulsa status ▾ y elige Borrar filtro de "status" (Clear Filter From "status"). Vuelven las tres columnas y el total de 2100.

## Para recordar

Si necesitas dos dibujos con filtros distintos, crea dos tablas dinámicas, una para cada uno.

## Ejercicio

Sin filtros puestos, haz que el gráfico muestre las ventas por canal en lugar de por estado. Haz clic en el gráfico y usa el panel de la derecha, que ahora se llama Campos de gráfico dinámico (PivotChart Fields). En él, las filas pueden llamarse eje (Axis). ¿Qué dos cuadritos cambias? ¿Qué columnas salen?

Al acabar, vuelve a marcar status y quita channel, para dejar Resumen como estaba. Borra el gráfico: haz clic en su borde y pulsa la tecla de suprimir (Supr). La tabla dinámica se queda.

### Solución

Quitas la marca de status (estado) y marcas channel (canal). El dibujo cambia solo:

```grafica
tipo: columnas
titulo: Total
categorias: [Online, Store]
series: {Total: [1400, 700]}
botones: [Suma de amount, channel ▾]
descripcion: Dos columnas. Online 1400 y Store 700. Los botones son Suma de amount y channel con una flecha.
```

Online suma 1400 y Store, 700. Juntas son 2100, como antes: son los mismos pedidos repartidos de otra manera.
