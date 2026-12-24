---
titulo: Clientes únicos
orden: 60
busqueda: [distinct count, unique customers, contar distintos]
ensena: clientes-unicos
terminos: [clientes únicos, cliente único]
referencia: https://support.microsoft.com/es-es/excel/count-unique-values-among-duplicates
---

## Qué aprenderás

A contar cuántas personas compraron, aunque algunas compraran varias veces.

## Para qué sirve

Hay seis pedidos completados. ¿Compraron seis personas? No tiene por qué: quien compra tres veces aparece en tres filas. Si cuentas filas, cuentas compras.

## Idea intuitiva

Un gimnasio apunta a cada persona que entra. Al final del día la lista tiene cuatro entradas. Pero son dos personas.

```datos
tablas:
  - nombre: entradas de hoy
    columnas: [entrada, persona]
    filas: [[1, Rosa], [2, Iván], [3, Rosa], [4, Rosa]]
  - nombre: personas distintas
    columnas: [persona]
    filas: [[Rosa], [Iván]]
operacion: quitar los nombres repetidos
descripcion: La lista de entradas tiene cuatro filas, Rosa, Iván, Rosa y Rosa. Al quitar los nombres repetidos quedan dos personas, Rosa e Iván.
```

## Definición precisa

Los **clientes únicos** (unique customers) son las personas distintas que hay en unos datos. Se cuentan en tres pasos:

1. FILTER (FILTRAR) deja solo las filas que interesan.
2. UNIQUE (UNICOS) quita los repetidos.
3. ROWS (FILAS) cuenta lo que queda.

Usa el código de cada cliente, no su nombre. Dos personas pueden llamarse igual, pero su código es distinto.

Ojo con las celdas vacías: UNIQUE las trata como un valor más, y el recuento sale con uno de sobra. Se quitan en el primer paso, con una condición sobre la misma columna: que sea distinta de vacío. Eso se escribe `<>""`, con dos comillas seguidas.

## Ejemplo [1] · Clientes con pedidos completados

1. En la hoja de ventas (Sales), mira el código de cliente (customer_id) y el estado (status). Los completados dicen completed:

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [customer_id, status, channel]
    filas: [[C1, completed, Online], [C2, completed, Store], [C1, cancelled, Online], [C3, completed, Online], [C2, completed, Store], [C1, completed, Online], [C4, pending, Store], [C3, completed, Online]]
    resaltar: {filas: [1, 2, 4, 5, 6, 8]}
descripcion: Los ocho pedidos con el código del cliente, el estado y el canal (channel). Están resaltados los seis completados, de los clientes C1, C2, C3, C2, C1 y C3.
```

2. En A2231 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar.

```excel probar
=ROWS(UNIQUE(FILTER(tSales[customer_id],tSales[status]="completed")))
```

### Resultado

```text
3
```

Vuelve a seleccionar A2231 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ROWS(UNIQUE(FILTER(tSales[customer_id],tSales[status]="completed")))'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['3', '']
    - ['', '']
    - ['', '']
  desde: A2231
  pestana: Scratch
  mostrar: A2231:B2233
  seleccionar: A2231
descripcion: Excel en la hoja Scratch. A2231, seleccionada, muestra 3. La barra de fórmulas contiene ROWS, UNIQUE y FILTER, una dentro de otra.
```

La fórmula se lee de dentro hacia fuera:

- FILTER deja seis códigos: C1, C2, C3, C2, C1 y C3.
- UNIQUE los reduce a C1, C2 y C3.
- ROWS cuenta 3.

C4 no entra, porque su único pedido está pendiente.

## Comprueba

Cambias la condición por `tSales[channel]="Online"`, los pedidos por internet. ¿Qué códigos deja FILTER? ¿Cuántos clientes únicos salen?

### Respuesta

FILTER deja C1, C1, C3, C1 y C3. Son 2 clientes únicos, C1 y C3.

## Error frecuente

Sumar los clientes únicos de cada mes. En la tabla, las dos primeras filas resaltadas son de enero, de C1 y C2: son 2 clientes. Las otras cuatro son de febrero, de C1, C2 y C3: son 3. La suma da 5, pero solo hay 3 clientes. C1 y C2 compraron los dos meses y se contaron dos veces. Para varios meses, junta primero todas las filas y cuenta después.

## Nota

Si ninguna fila cumple la condición, la fórmula muestra `#CALC!`. Para ver un 0, métela entera dentro de IFERROR (SI.ERROR), con 0 como segundo argumento.

FILTER y UNIQUE están en Microsoft 365 y en Excel 2021 o posterior.

## Para recordar

Antes de contar, decide si quieres saber cuántas compras hubo o cuántas personas las hicieron.

## Ejercicio

La hoja de clientes (Customers) guarda el país (country) de cinco personas. Falta el de C4:

```datos
tablas:
  - nombre: tCustomers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, country]
    filas: [[C1, Mexico], [C2, Mexico], [C3, Spain], [C4, ''], [C5, Mexico]]
descripcion: Los cinco clientes y su país. C1, C2 y C5 tienen Mexico, C3 tiene Spain y la celda de C4 está vacía.
```

¿En cuántos países distintos hay clientes? Escribe la fórmula con `tCustomers[country]`.

### Solución

`=ROWS(UNIQUE(FILTER(tCustomers[country],tCustomers[country]<>"")))` da 2: Mexico y Spain.

Sin quitar la celda vacía, `=ROWS(UNIQUE(tCustomers[country]))` da 3.
