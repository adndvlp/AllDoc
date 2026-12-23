---
titulo: LET
orden: 20
busqueda: [LET, variables]
ensena: funcion-let
terminos: [LET]
referencia: https://support.microsoft.com/es-es/excel/functions/let-function
---

## Qué aprenderás

A guardar varios resultados con nombre y usarlos juntos en la última cuenta.

## Para qué sirve

El informe pide cuánto vale de media cada pedido. Hacen falta dos datos, la suma de los importes y el número de pedidos. Sin nombres, cuesta saber qué parte de la fórmula calcula cada uno.

## Idea intuitiva

Para repartir la cuenta de un restaurante, anotas en una servilleta el total y el número de personas. Después divides mirando esas dos notas.

```datos
tablas:
  - nombre: notas de la fórmula
    columnas: [nombre, qué guarda, valor]
    filas: [[total, suma de importes, '2100'], [pedidos, cuántos hay, '8'], [(final), total/pedidos, '262.5']]
    resaltar: {filas: [3]}
descripcion: Cada fila es una nota. total guarda 2100 y pedidos guarda 8. La última, resaltada, divide 2100 entre 8 y da 262.5. Es la única que se muestra en la celda.
```

## Definición precisa

LET recibe parejas formadas por un nombre y su valor. Puedes escribir varias, una detrás de otra. El último argumento va sin nombre y es la cuenta que muestra la celda.

Un valor puede usar los nombres que ya están escritos antes, pero no los que vienen después. Cada nombre empieza por una letra y no puede parecer una celda, como A1. Evita los nombres de una sola letra. Alguno, como la c, no está permitido, y además no explican qué guardan.

## Ejemplo [1] · Calcular el importe medio por pedido

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600'], ['104', '300'], ['105', '100'], ['106', '200'], ['107', '300'], ['108', '100']]
descripcion: La columna order_id contiene el número de cada pedido y amount su importe. Hay ocho pedidos.
```

1. En Sales, localiza las columnas order_id (número de pedido) y amount (importe). En la fórmula son `tSales[order_id]` y `tSales[amount]`.

2. En A1271 de Scratch escribe `=LET(` y la primera pareja, `total` y `SUM(tSales[amount])`. Sigue con la segunda, `pedidos` y `COUNT(tSales[order_id])`. COUNT (CONTAR) cuenta los números de la columna. Separa todos los argumentos con comas.

3. Termina con la cuenta `total/pedidos` y cierra el paréntesis. Pulsa Entrar y selecciona A1271.

```excel probar
=LET(total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),total/pedidos)
```

### Resultado

```text
262.5
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=LET(total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),total/pedidos)'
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
    - ['262.5', '']
    - ['', '']
  desde: A1271
  pestana: Scratch
  mostrar: A1271:B1272
  seleccionar: A1271
descripcion: En Scratch, tras pulsar Entrar, A1271 muestra 262.5. Con A1271 seleccionada, la barra de fórmulas muestra =LET(total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),total/pedidos).
```

2100 entre 8 da 262.5, el importe medio de los ocho pedidos. Si entra un pedido nuevo en la tabla, cambian los dos datos y la división se actualiza sola.

## Comprueba

Antes de la última cuenta añades una tercera pareja, `media` y `total/pedidos`. La última cuenta pasa a ser `media*2`. ¿Qué muestra la celda?

### Respuesta

Muestra 525, el doble de 262.5. El nombre media puede usar total y pedidos porque ya estaban escritos.

```datos
tablas:
  - nombre: valores guardados
    columnas: [nombre, valor]
    filas: [[total, '2100'], [pedidos, '8'], [media, '262.5'], [(final), '525']]
    resaltar: {filas: [4]}
descripcion: total guarda 2100, pedidos guarda 8 y media guarda 262.5. La última cuenta, resaltada, multiplica media por 2 y da 525.
```

## Error frecuente

`=LET(media,total/pedidos,total,SUM(tSales[amount]),pedidos,COUNT(tSales[order_id]),media)` da el aviso de nombre desconocido (`#NAME?`). Al calcular media, total y pedidos todavía no existen. Escribe primero las parejas que las demás necesitan.

## Nota

LET está en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores pon cada dato en su propia celda y divide una entre la otra.

## Para recordar

Escribe los pasos en orden, como si se los dictaras a alguien. La respuesta va al final y sin nombre.

## Ejercicio

```datos
tablas:
  - nombre: Products
    fuente: excel-ventas@1/Products
    columnas: [product_name, price]
    filas: [[Mouse, '100'], [Monitor, '300'], [Cable, '50']]
descripcion: En Products, product_name es el nombre del artículo y price su precio. Mouse es un ratón y cuesta 100. Monitor es una pantalla y cuesta 300. Cable cuesta 50.
```

Los precios están en D2:D4 de la hoja Products. ¿Qué fórmula con dos nombres calcula la diferencia entre el artículo más caro y el más barato?

### Solución

`=LET(caro,MAX(Products!D2:D4),barato,MIN(Products!D2:D4),caro-barato)` da 250.

```datos
tablas:
  - nombre: valores guardados
    columnas: [nombre, valor]
    filas: [[caro, '300'], [barato, '50'], [(final), '250']]
    resaltar: {filas: [3]}
descripcion: caro guarda 300 y barato guarda 50. La última cuenta, resaltada, los resta y da 250.
```
