---
titulo: Muestra y población
orden: 35
busqueda: [muestra, población, sample, population, STDEV.S, DESVEST.M]
ensena: muestra-y-poblacion
terminos: [STDEV.S, DESVEST.M]
requiere: [analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p]
referencia: https://support.microsoft.com/es-es/excel/functions/stdev-s-function
---

## Qué aprenderás

A distinguir si tienes todos los datos o solo una parte, y a elegir la función que toca.

## Para qué sirve

Esta mañana hubo ocho entregas. Solo pudiste cronometrar tres: 10, 20 y 30 minutos. Te preguntan cuánto varían las entregas de la mañana, no solo esas tres.

## Idea intuitiva

Imagina que pudieras ver las ocho. Las resaltadas son las que cronometraste:

```datos
tablas:
  - nombre: las entregas de la mañana
    columnas: [entrega, minutos]
    filas: [[1, 5], [2, 10], [3, 12], [4, 18], [5, 20], [6, 25], [7, 30], [8, 40]]
    resaltar: {filas: [2, 5, 7]}
descripcion: Ocho entregas de 5, 10, 12, 18, 20, 25, 30 y 40 minutos. Están resaltadas las de 10, 20 y 30.
```

Tus tres van de 10 a 30. Las ocho van de 5 a 40. Con tres es fácil que se te escapen la más rápida y la más lenta, y todo parece más igual de lo que es.

## Definición precisa

- La **población** (population) son todos los datos que te interesan: aquí, las ocho entregas.
- Una **muestra** (sample) es la parte que has medido: las tres. Conviene elegirla sin mirar cuáles tomas: así es más fácil que se parezca al resto.

Hay una función de desviación estándar para cada caso:

- STDEV.P (DESVEST.P) sirve si la lista es la población entera. La P es de *population*.
- STDEV.S (DESVEST.M) sirve si la lista es una muestra y quieres hacerte una idea de cuánto varía la población. La S es de *sample*, y la M, de muestra.

Solo cambia una división. Con tres datos, STDEV.P divide entre 3 y STDEV.S divide entre 2, uno menos. Así sale un número mayor, que compensa lo que no has visto.

## Ejemplo [1] · Tres entregas cronometradas

1. La media de 10, 20 y 30 es 20. Las entregas se apartan −10, 0 y 10 minutos. Al cuadrado son 100, 0 y 100, que suman 200.
2. En A2321 de Scratch, la hoja de pruebas, escribe la primera fórmula y pulsa Entrar. En A2322 escribe la segunda y pulsa Entrar.

```excel probar
=STDEV.S(10,20,30)
=STDEV.P(10,20,30)
```

### Resultado

```text
10
8.164965809
```

Vuelve a seleccionar A2321 para ver su fórmula en la barra. A2322 muestra los decimales que caben:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=STDEV.S(10,20,30)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['10', '']
    - ['8.16496581', '']
    - ['', '']
  desde: A2321
  pestana: Scratch
  mostrar: A2321:B2323
  seleccionar: A2321
descripcion: Excel en la hoja Scratch. A2321, seleccionada, muestra 10, y A2322 muestra 8.16496581. La barra de fórmulas contiene =STDEV.S(10,20,30).
```

- STDEV.S: 200 ÷ 2 = 100, y la raíz cuadrada de 100 es 10.
- STDEV.P: 200 ÷ 3 = 66.67, y su raíz cuadrada es 8.16.

La desviación de las ocho entregas de la tabla es 10.71, con STDEV.P porque están todas. El 10 se acerca más que el 8.16. No siempre pasa: una muestra puede salir muy rara.

## Comprueba

Tu tienda tuvo 400 pedidos en mayo, y quieres saber cuánto variaron los importes de ese mes. ¿Qué función usas si tienes los 400? ¿Y si solo tienes 50, elegidos sin mirar?

### Respuesta

Con los 400, STDEV.P: están todos los que te interesan.

Con 50, STDEV.S: son una muestra de los 400.

## Error frecuente

Querer saber cuánto varía algo con un solo dato. `=STDEV.S(20)` da un error (`#DIV/0!`), porque uno menos uno es 0 y no se puede dividir entre 0. `=STDEV.P(20)` da 0, y parece que todas las entregas tardan lo mismo. Con una sola no se puede saber.

## Nota

Con muchos datos casi da igual: dividir entre 1000 o entre 999 cambia muy poco.

## Para recordar

Pregúntate si falta alguien por medir. Si falta, tienes una muestra.

## Ejercicio

Una profesora tiene 30 exámenes y corrige cuatro, elegidos sin mirar. Sacan 4, 8, 8 y 8. ¿Cuál es la población y cuál la muestra? Calcula a mano la desviación estándar que esperas para los 30 y di qué función la da.

### Solución

La población son los 30 exámenes, y la muestra, los cuatro corregidos.

- La media es 28 ÷ 4 = 7. Las notas se apartan −3, 1, 1 y 1.
- Al cuadrado son 9, 1, 1 y 1, que suman 12.
- Son cuatro datos, así que se divide entre 3: 12 ÷ 3 = 4.
- La raíz cuadrada de 4 es 2.

Es lo que da STDEV.S.
