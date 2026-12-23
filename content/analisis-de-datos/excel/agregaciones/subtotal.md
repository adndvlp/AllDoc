---
titulo: SUBTOTAL
orden: 90
ensena: funcion-subtotal
terminos: [SUBTOTAL, SUBTOTALES]
referencia: https://support.microsoft.com/es-es/excel/functions/subtotal-function
busqueda: [SUBTOTALES, suma filtrada]
---

## Qué aprenderás

A sumar solo los importes de las filas visibles y a recuperar el total de todos los pedidos.

## Para qué sirve

El pedido 103 se canceló y el 107 sigue pendiente. Quieres sumar los pedidos completados sin borrar los otros dos de Sales.

## Idea intuitiva

Imagina que tapas con una hoja de papel los dos pedidos sin completar. Con el código 109, SUBTOTAL suma lo que queda a la vista.

```datos
tablas:
  - nombre: pedidos completados de tSales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['104', '300'], ['105', '100'], ['106', '200'], ['108', '100']]
  - nombre: totales de amount
    columnas: [función, resultado]
    filas: [[SUBTOTAL con 109, '1200'], [SUM, '2100']]
    resaltar: {filas: [1]}
descripcion: Con los pedidos 103 y 107 ocultos, se ven seis pedidos completados que suman 1200. SUBTOTAL con 109 da 1200, resaltado; SUM sigue dando 2100.
```

## Definición precisa

La función SUBTOTAL se llama SUBTOTALES en español. Su primer argumento elige el cálculo. Tanto 9 como 109 suman. El 109 es el que viste en la fila de totales.

Los códigos del 1 al 11 incluyen las filas ocultas a mano. Del 101 al 111 las omiten. Así, 4 y 104 buscan el máximo, pero solo 104 deja fuera esas filas. Los dos grupos excluyen las filas que aparta un filtro, que aprenderás a usar más adelante.

## Ejemplo [1] · Sumar completados visibles

1. En Sales, haz clic derecho en el número de fila 4, a la izquierda, y elige Ocultar. Repite con el número 8. Las demás filas conservan su número.
2. Selecciona A2. Comprueba que la numeración salta del 3 al 5 y del 7 al 9.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '101'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A9
  seleccionar: A2
  tabla: A1:I9
  ocultas: [4, 8]
descripcion: En Sales, tras elegir Ocultar en las filas 4 y 8, la columna A muestra el encabezado order_id y los pedidos 101, 102, 104, 105, 106 y 108. Faltan los pedidos 103 y 107. A2 está seleccionada y la barra de fórmulas muestra 101.
```

3. En Scratch, escribe `=SUBTOTAL(109,tSales[amount])` en A181. La referencia estructurada abarca todos los importes y el 109 indica que solo se sumen los visibles.
4. En A182 escribe `=SUM(tSales[amount])`. Pulsa Entrar y vuelve a seleccionar A181.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUBTOTAL(109,tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['1200', '']
    - ['2100', '']
  desde: A181
  pestana: Scratch
  mostrar: A181:B182
  seleccionar: A181
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A181, seleccionada de nuevo, muestra 1200, y la barra de fórmulas, resaltada, muestra =SUBTOTAL(109,tSales[amount]). A182 muestra 2100. Al elegir Mostrar en Sales, A181 también volverá a 2100.
```

SUBTOTAL deja fuera los 600 del pedido 103 y los 300 del 107. Quedan 1200. SUM conserva los 2100. Según el formato de número, puedes ver $1,200.00 y $2,100.00.

**Vuelve a mostrar las filas ahora.** En Sales, haz clic en el número de fila 3 y arrastra hasta el 9. Haz clic derecho en uno de los números seleccionados y elige Mostrar. Comprueba que vuelven el 4 y el 8 y que en Scratch tanto A181 como A182 dan 2100.

## Comprueba

Sin volver a ocultar filas, mira la imagen anterior. ¿Cuánto habría dado `=SUBTOTAL(9,tSales[amount])` con las filas 4 y 8 ocultas?

### Respuesta

Habría dado 2100. El 9 incluye las filas ocultas a mano.

## Error frecuente

Pensar que 109 reconoce qué pedidos están completados. Solo comprueba qué filas se ven. Al mostrar las dos filas, vuelve a incluirlas.

## Para recordar

Para excluir las filas que ocultaste a mano, suma 100 al código del cálculo. Para sumar, pasa de 9 a 109.

## Ejercicio

Sin cambiar la hoja, imagina de nuevo las filas 4 y 8 ocultas. ¿Qué devolvería `=SUBTOTAL(104,tSales[amount])`?

### Solución

Devolvería 300. El código 104 busca el máximo visible. El único 600 pertenece al pedido 103, que estaba oculto.
