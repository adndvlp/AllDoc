---
titulo: PERCENTILE.INC
orden: 50
busqueda: [percentiles, quartiles, p90, p25, PERCENTIL.INC, percentil]
ensena: percentil
terminos: [percentil, percentiles, PERCENTILE.INC, PERCENTIL.INC, PERCENTILE.EXC, PERCENTIL.EXC, P90]
requiere: [analisis-de-datos/excel/graficos/caja-y-bigotes]
referencia: https://support.microsoft.com/es-es/excel/functions/percentile-inc-function
---

## Qué aprenderás

A encontrar un número que solo superen unos pocos datos.

## Para qué sirve

Repartes comida y un cliente pregunta cuánto tardarás. Si le dices la media, llegarás tarde muchas veces. Si le dices lo que tardaste el peor día, pedirá en otro sitio. Quieres un tiempo que cumplas nueve de cada diez veces, si los próximos días se parecen a los de ahora.

## Idea intuitiva

Pon tus once entregas en fila, de la más rápida a la más lenta. De la primera a la última hay 10 pasos. Camina 9 de los 10 y mira dónde estás:

```datos
tablas:
  - nombre: once entregas en fila
    columnas: [pasos, minutos]
    filas: [[0, 10], [1, 12], [2, 15], [3, 18], [4, 20], [5, 22], [6, 25], [7, 28], [8, 30], [9, 35], [10, 60]]
    resaltar: {filas: [10]}
descripcion: Once entregas ordenadas. Con 0 pasos estás en 10 minutos y con 10 pasos, en 60. Está resaltada la de 9 pasos, con 35 minutos.
```

Estás en 35 minutos. Si hubieras prometido 35, solo una de las once habría llegado tarde.

## Definición precisa

El **percentil** 90 (percentile), o P90, es el número al que llegas cuando recorres el 90 % de la fila ordenada. Más o menos el 90 % de los datos queda ahí o por debajo. Hay uno para cada porcentaje: el percentil 25 está al 25 % del camino.

PERCENTILE.INC (PERCENTIL.INC) lleva dos argumentos: la lista y la parte del camino, de 0 a 1. Para el 90 % se escribe 0.9. No hace falta que ordenes las celdas.

- Con 0 da el menor, y con 1, el mayor.
- Si el camino acaba entre dos números, avanza hacia el siguiente solo la parte de paso que queda.

## Ejemplo [1] · El percentil 90 de los importes

1. Estos son los importes (amount) de la hoja de ventas (Sales), ordenados. Son ocho, así que hay 7 pasos. El 90 % de 7 es 6.3:

```datos
tablas:
  - nombre: importes en fila
    columnas: [pasos, importe]
    filas: [[0, 100], [1, 100], [2, 200], [3, 200], [4, 300], [5, 300], [6, 300], [7, 600]]
    resaltar: {filas: [7, 8]}
descripcion: Los ocho importes ordenados, de 0 a 7 pasos, son 100, 100, 200, 200, 300, 300, 300 y 600. Están resaltados el de 6 pasos, 300, y el de 7 pasos, 600.
```

2. En A2341 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar.

```excel probar
=PERCENTILE.INC(tSales[amount],0.9)
```

### Resultado

```text
390
```

Vuelve a seleccionar A2341 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=PERCENTILE.INC(tSales[amount],0.9)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['390', '']
    - ['', '']
    - ['', '']
  desde: A2341
  pestana: Scratch
  mostrar: A2341:B2343
  seleccionar: A2341
descripcion: Excel en la hoja Scratch. A2341, seleccionada, muestra 390. La barra de fórmulas contiene =PERCENTILE.INC(tSales[amount],0.9).
```

Con 6 pasos estás en 300. El siguiente número es 600, así que entre los dos hay 300. Te quedan 0.3 pasos: 0.3 × 300 = 90. Y 300 + 90 = 390.

Siete de los ocho pedidos valen menos de 390.

## Comprueba

¿Qué dará `=PERCENTILE.INC(tSales[amount],0.5)`? Mira la tabla y cuenta la mitad de los pasos.

### Respuesta

Es 250. La mitad de 7 es 3.5, y 3.5 pasos te dejan a medio camino entre 200 y 300. Es la mediana: con 0.5, PERCENTILE.INC y MEDIAN dan lo mismo.

## Error frecuente

Escribir 90 en lugar de 0.9. `=PERCENTILE.INC(tSales[amount],90)` da un error (`#NUM!`), porque el camino va de 0 a 1. También puedes escribir 90%, que vale 0.9.

## Nota

INC quiere decir que el 0 y el 1 están incluidos. Hay otra función, PERCENTILE.EXC (PERCENTIL.EXC), que los deja fuera, cuenta los pasos de otra manera y da números algo distintos. Para comparar dos listas, usa la misma en las dos.

## Para recordar

Un bebé en el percentil 90 de peso no pesa 90 kilos: pesa más que casi todos los bebés de su edad.

## Ejercicio

Once personas llamaron a una tienda y esperaron 3, 1, 20, 2, 5, 1, 8, 2, 4, 6 y 3 minutos. ¿Cuánto valen el percentil 90 y la mediana? ¿Qué espera anunciarías para cumplir nueve de cada diez veces?

### Solución

En orden son 1, 1, 2, 2, 3, 3, 4, 5, 6, 8 y 20. Hay 10 pasos.

- El 90 % son 9 pasos: 8 minutos.
- La mitad son 5 pasos: 3 minutos.

Anunciarías 8 minutos. Si anunciaras 3, cinco de las once personas habrían esperado más.
