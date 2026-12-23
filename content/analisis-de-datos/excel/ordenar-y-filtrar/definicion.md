---
titulo: Ordenar y filtrar
orden: 10
ensena: ordenar-y-filtrar
terminos: [Borrar filtro, embudo]
referencia: https://support.microsoft.com/es-es/office/filtrar-datos-en-un-rango-o-tabla-01832226-31b5-4568-8806-38c37dcc180e
busqueda: [sort, filter, ordenar datos]
---

## Qué aprenderás

A distinguir ordenar de filtrar y a dejar a la vista solo los pedidos completados.

## Para qué sirve

Sales mezcla pedidos completados (completed), cancelados (cancelled) y pendientes (pending). Para revisar solo los completados no hace falta borrar los demás ni copiar filas a otra hoja.

## Idea intuitiva

Imagina un montón de tarjetas, una por pedido. Ordenar es cambiarlas de sitio: siguen todas, en otro orden. Filtrar es apartar un momento las que no te interesan: las demás se quedan como estaban.

```datos
tablas:
  - nombre: tres pedidos
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600']]
  - nombre: ordenados, el mayor primero
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['103', '600'], ['102', '300'], ['101', '200']]
  - nombre: filtrados, de 300 en adelante
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['102', '300'], ['103', '600']]
descripcion: Tres pedidos, 101 de 200, 102 de 300 y 103 de 600. Ordenados con el mayor primero siguen siendo tres, 103, 102 y 101. Filtrados de 300 en adelante quedan dos a la vista, 102 y 103, en su orden de siempre.
```

## Definición precisa

**Ordenar** (Sort) cambia la posición de las filas según los valores de una o varias columnas. **Filtrar** (Filter) oculta por un tiempo las filas que no cumplen lo que pides. Según la ayuda de Excel, al borrar el filtro vuelven a verse todos los datos.

En una tabla de Excel, el botón ▾ de cada encabezado abre un menú con las dos acciones.

## Ejemplo [1] · Filtrar pedidos completados

1. En Sales, pulsa el botón ▾ de G1, el encabezado de los estados (status). Se abre su menú: arriba ordena y, más abajo, filtra.
2. La lista del menú tiene una casilla de marcar por cada estado: con ☑ se ve y con ☐ se oculta. Haz clic en las de cancelled y pending para desmarcarlas, y deja marcada completed. La primera, Seleccionar todo (Select All), pasa de ☑ a ■, porque ya no están todas marcadas.

```interfaz
app: excel-filtro
resaltar: valores
valores:
  valores: ['■ (Seleccionar todo)', '☐ cancelled', '☑ completed', '☐ pending']
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El menú del encabezado status. Arriba están Ordenar de A a Z y Ordenar de Z a A; en el centro, Filtros de texto. En la lista de valores, resaltada, solo completed está marcada. Abajo, el botón Aceptar está elegido.
```

3. Pulsa Aceptar (OK).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: status
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel, amount]
    - [completed, Online, '$200.00']
    - [completed, Store, '300']
    - [cancelled, Online, '600']
    - [completed, Online, '300']
    - [completed, Store, '100']
    - [completed, Online, '200']
    - [pending, Store, '300']
    - [completed, Online, '100']
  desde: G1
  pestana: Sales
  mostrar: G1:I9
  seleccionar: G1
  tabla: A1:I9
  ocultas: [4, 8]
  filtro: G1
descripcion: Excel en la hoja Sales con el filtro puesto. Se ven las columnas G a I de seis pedidos, todos completed. La numeración salta de la fila 3 a la 5 y de la 7 a la 9. El botón de status muestra un embudo.
```

Quedan seis pedidos a la vista. Faltan las filas 4 y 8: son el pedido 103, cancelado, y el 107, pendiente. Siguen en la hoja, pero ocultos. El botón de status muestra ahora un embudo: su columna tiene un filtro.

El importe de la fila 2 se ve como $200.00 por su formato de moneda. Vale 200.

**Quita ahora el filtro.** Pulsa el embudo de G1 y, debajo de las opciones de ordenar, elige Borrar filtro de "status" (Clear Filter From "status"). Vuelven a verse los ocho pedidos.

## Comprueba

Abres otra vez el menú de status, dejas marcada solo pending y pulsas Aceptar. ¿Cuántos pedidos se ven y cuántos tiene tSales?

### Respuesta

Se ve uno, el 107. La tabla sigue teniendo ocho: el filtro oculta los otros siete, no los borra.

## Error frecuente

Dar por perdidos los pedidos que no se ven y volver a escribirlos. Quedarían repetidos. Antes, mira los números de fila: si saltan y algún encabezado tiene un embudo, borra ese filtro y las filas reaparecen.

## Nota

El menú cambia un poco de aspecto según la versión de Excel. Busca los mismos nombres.

## Para recordar

Ordenar mueve; filtrar esconde.

Un filtro se quita y todo reaparece; un orden nuevo se queda hasta que lo cambies.

## Ejercicio

En Products, la tabla tProducts tiene tres productos: Mouse, Monitor y Cable. ¿Qué haces para ver solo los de electrónica (Electronics) y qué número de fila deja de verse?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: category
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos: excel-ventas@1
  pestana: Products
  mostrar: B1:C4
  seleccionar: C1
  tabla: A1:D4
descripcion: Excel en la hoja Products. Se ven las columnas product_name y category, con su botón ▾. Mouse, en la fila 2, y Monitor, en la 3, son de Electronics. Cable, en la fila 4, es de Accessories.
```

### Solución

Pulsa el botón ▾ de category, desmarca Accessories y pulsa Aceptar. Deja de verse la fila 4, la de Cable, el único de otra categoría. Al borrar el filtro, vuelve.
