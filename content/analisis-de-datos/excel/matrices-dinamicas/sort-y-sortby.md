---
titulo: SORT y SORTBY
orden: 60
busqueda: [ORDENAR, ORDENARPOR]
ensena: orden-de-matriz
terminos: [SORT, SORTBY, ORDENAR, ORDENARPOR, criterio de desempate]
referencia: https://support.microsoft.com/es-es/excel/functions/sortby-function
---

## Qué aprenderás

A ordenar una copia de una lista y decidir qué elemento va primero cuando dos valores son iguales.

## Para qué sirve

Quieres revisar los pedidos de mayor a menor importe sin mover las filas originales. Tres pedidos empatan en 300. Necesitas una regla para leerlos siempre en el mismo orden.

## Idea intuitiva

Imagina una tarjeta por pedido con el importe en el reverso. Agrúpalas por importe, empieza por la pila más alta en dinero y ordena los números de cada pila de menor a mayor.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600'], ['104', '300'], ['105', '100'], ['106', '200'], ['107', '300'], ['108', '100']]
    resaltar: {filas: [2, 4, 7]}
descripcion: En Sales, order_id indica el número y amount el importe del pedido. El 103 tiene el mayor importe, 600. Los tres pedidos resaltados comparten un importe de 300 y sus números son 102, 104 y 107.
```

## Definición precisa

SORT (ORDENAR) recibe una matriz, es decir, un bloque de filas y columnas, y la ordena por una de sus columnas. El segundo argumento dice cuál, contada desde 1, y el tercero dice el sentido. El sentido 1 va de menor a mayor y -1 de mayor a menor. Si los omites, usa la primera columna y el sentido 1.

SORTBY (ORDENARPOR) ordena una lista según otras listas de la misma longitud, aunque queden fuera del resultado. Cada una de esas listas es un criterio de orden y lleva detrás su sentido. Un criterio de desempate solo se aplica cuando el anterior da valores iguales.

## Ejemplo [1] · Ordenar pedidos por importe y desempatar por número

1. En Sales, identifica la tabla tSales. La referencia estructurada de order_id elige los números para la lista de salida. La de amount indica cuánto vale cada pedido.

2. En A1181 de Scratch escribe SORTBY y, en este orden, la lista de salida `tSales[order_id]`, el primer criterio `tSales[amount]` con su sentido -1 y el desempate `tSales[order_id]` con su sentido 1. Deja ocho filas libres desde la primera, pulsa Entrar y vuelve a A1181.

```excel probar
=SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1)
```

### Resultado

```text
103
102
104
107
101
106
105
108
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1)'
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
    - ['104', '']
    - ['107', '']
    - ['101', '']
    - ['106', '']
    - ['105', '']
    - ['108', '']
  desde: A1181
  pestana: Scratch
  mostrar: A1181:B1188
  seleccionar: A1181
descripcion: En Scratch, tras pulsar Entrar, A1181 muestra 103, A1182 muestra 102, A1183 muestra 104, A1184 muestra 107, A1185 muestra 101, A1186 muestra 106, A1187 muestra 105 y A1188 muestra 108. Con A1181 seleccionada, la barra de fórmulas muestra =SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1).
```

El 103 va primero con 600. Siguen 102, 104 y 107 con 300. Los pedidos 101 y 106 valen 200. Los de 100 son 105 y 108. El número crece dentro de cada conjunto, aunque el importe disminuye de un conjunto al siguiente.

## Comprueba

¿Qué tres números seguirán al 103 si cambias solo el último 1 por -1?

### Respuesta

107, 104 y 102. Se mantiene el orden de los importes y se invierte el de los números que empatan en 300.

## Error frecuente

Si usas 0 como sentido en `=SORTBY(tSales[order_id],tSales[amount],0)`, aparece `#VALUE!`, error de valor. Escribe 1 para comenzar por el menor o -1 para comenzar por el mayor.

## Nota

SORT y SORTBY están en Microsoft 365, Excel 2021 y Excel 2024.

## Para recordar

El primer criterio forma los grupos. El siguiente decide el orden dentro de los empates.

## Ejercicio

Para ver cómo se reparten las ventas solo interesan los ocho importes, del menor al mayor y con repeticiones. ¿Cómo los obtienes con SORT?

### Solución

`=SORT(tSales[amount])` usa la única columna disponible y el sentido ascendente predeterminado. Devuelve 100, 100, 200, 200, 300, 300, 300 y 600, una cantidad por fila.
