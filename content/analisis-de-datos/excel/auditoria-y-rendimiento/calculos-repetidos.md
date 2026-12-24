---
titulo: Cálculos repetidos
orden: 65
busqueda: [repeated calculations, helper cell, celda auxiliar, LET, acelerar un libro, libro lento]
ensena: calculo-repetido
terminos: [cálculo repetido, cálculos repetidos, celda auxiliar, celdas auxiliares]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/rangos-acotados-y-funciones-volatiles, analisis-de-datos/excel/referencias/mixtas, analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio, analisis-de-datos/excel/formulas-reutilizables-y-matrices/let]
referencia: https://learn.microsoft.com/es-es/office/vba/excel/concepts/excel-performance/excel-improving-calculation-performance
---

## Qué aprenderás

A hacer una sola vez una cuenta que muchas fórmulas necesitan.

## Para qué sirve

Quieres saber qué parte de la factura es cada trabajo. Cada fórmula divide un importe entre la suma de todos. Con 4 trabajos da igual. Con 10000 filas, Excel suma los 10000 importes 10000 veces, y siempre le da lo mismo.

## Idea intuitiva

En una fiesta hay 8 personas y todas quieren saber cuántas son.

```datos
tablas:
  - nombre: 'la fiesta'
    columnas: ['quién cuenta', 'veces', 'cabezas']
    filas: [['cada persona', '8', '64'], ['una y lo dice', '1', '8']]
    resaltar: {filas: [2]}
descripcion: Dos maneras de contar a 8 personas. Si cuenta cada persona, se cuenta 8 veces y son 64 cabezas contadas. Si cuenta una y lo dice, se cuenta 1 vez y son 8 cabezas. Está resaltada la segunda.
```

Las dos maneras dan 8. En la segunda, siete personas solo escuchan.

## Definición precisa

Hay un **cálculo repetido** (repeated calculation) cuando Excel hace varias veces la misma operación con las mismas celdas. Puede pasar entre fórmulas distintas o dentro de una sola.

Se arregla con una **celda auxiliar** (helper cell): una celda que hace esa operación una vez. Las fórmulas leen su resultado.

Se gana de dos maneras. Excel trabaja menos, y si la cuenta estaba mal, la corriges en un solo sitio.

## Ejemplo [1] · Calcular la parte de cada trabajo

1. Abre taller.xlsx en la hoja Factura. En E1 escribe parte y en E2, esta fórmula. Pulsa Entrar.

```excel
=D2/SUM(D$2:D$5)
```

SUM suma los cuatro importes, y D2 se divide entre esa suma. El signo `$` delante del número fija las filas: al copiar hacia abajo, la suma no se mueve.

2. Selecciona E2 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta E5. Con las cuatro celdas seleccionadas, pulsa el botón % (Estilo porcentual, en la pestaña Inicio; en inglés, Percent Style, en Home).

Funciona. Si Excel dibuja triángulos verdes, déjalos: D6 es la suma y no debe entrar en el rango.

Pero cada una de las cuatro fórmulas suma los cuatro importes: 16 celdas sumadas. Y D6 ya tiene esa suma.

3. Cambia E2 por esta fórmula, pulsa Entrar y arrastra otra vez desde E2 hasta E5. Vuelve a seleccionar E2.

```excel
=D2/D$6
```

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '=D2/D$6'
  pestanas: ['Factura', 'Piezas', 'Sorteo']
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe', 'parte']
    - ['frenos', '2', '20', '40', '29%']
    - ['ruedas', '1', '20', '20', '14%']
    - ['pintura', '3', '20', '60', '43%']
    - ['cadena', '1', '20', '20', '14%']
    - ['suma', '', '', '140', '']
  desde: A1
  pestana: Factura
  mostrar: A1:E6
  seleccionar: E2
descripcion: La hoja Factura con la columna parte. Frenos 29%, ruedas 14%, pintura 43% y cadena 14%. La suma de los importes, en D6, es 140. E2 está seleccionada y su fórmula es =D2/D$6.
```

Los porcentajes son los mismos. Ahora la suma se hace una vez, en D6, y las cuatro fórmulas la leen. D6 es la celda auxiliar, y ya la tenías. Guarda el libro.

Con pocas filas no se nota. Con muchas, sí:

```datos
tablas:
  - nombre: 'celdas sumadas'
    columnas: ['filas', 'cada fórmula', 'una vez']
    filas: [['4', '16', '4'], ['1000', '1000000', '1000'], ['10000', '100000000', '10000']]
descripcion: Celdas que se suman según el número de filas. Con 4 filas, 16 si suma cada fórmula y 4 si se suma una vez. Con 1000 filas, un millón frente a 1000. Con 10000 filas, cien millones frente a 10000.
```

## Comprueba

Esta fórmula descuenta el 20% si la suma de la factura pasa de 120:

```excel
=IF(SUM(D2:D5)>120,SUM(D2:D5)*0.8,SUM(D2:D5))
```

¿Cuántas veces está escrita la misma suma? Escribe la fórmula de nuevo usando D6. ¿Cuánto da?

### Respuesta

Tres veces. Queda `=IF(D6>120,D6*0.8,D6)`. La suma es 140, más de 120, así que da 140 × 0.8 = 112. Además, se entiende mejor.

## Error frecuente

Escribir el número para que Excel no trabaje: `=D2/140`. Hoy da 29%, igual que las otras.

Imagina, sin tocar la hoja, que la pintura pasa de 3 a 6 horas. La suma sube a 200, y los frenos deberían ser el 20%. La fórmula sigue dividiendo entre 140 y dice 29%.

La causa: 140 era el resultado de una cuenta, y al escribirlo a mano dejó de actualizarse. Lee la celda auxiliar en lugar de copiar su número.

## Nota

Si la cuenta se repite dentro de una sola fórmula, no hace falta otra celda. LET le pone nombre y la hace una vez:

```excel
=LET(total,SUM(tSales[amount]),total+total*10%)
```

En ventas.xlsx, esta fórmula suma los importes una vez, usa la suma dos veces y da 2310.

## Para recordar

Si copias el mismo trozo en varias fórmulas, ese trozo quiere una celda propia.

Primero, que los resultados sean correctos. Después, que la hoja vaya rápido. Si un libro no tarda, no lo compliques.

## Ejercicio

Alguien ahorra durante cinco días y quiere ver cuánto lleva cada día. Hazlo en papel.

```datos
tablas:
  - nombre: 'ahorro'
    columnas: ['día', 'guarda', 'lleva']
    filas: [['1', '3', '=SUM(B$2:B2)'], ['2', '5', '=SUM(B$2:B3)'], ['3', '2', '=SUM(B$2:B4)'], ['4', '4', '=SUM(B$2:B5)'], ['5', '6', '=SUM(B$2:B6)']]
descripcion: El ahorro, desde la fila 2. Día 1, guarda 3, =SUM(B$2:B2). Día 2, 5, =SUM(B$2:B3). Día 3, 2, =SUM(B$2:B4). Día 4, 4, =SUM(B$2:B5). Día 5, 6, =SUM(B$2:B6).
```

1. ¿Qué muestra cada fórmula de la columna «lleva»?
2. ¿Cuántas celdas suman entre las cinco?
3. La columna «lleva» es la C. ¿Qué fórmula pondrías en C3 para aprovechar lo que ya calculó C2? ¿Cuántas celdas lee?
4. Con esa idea, ¿cuántas celdas leerían las fórmulas de los días 2 a 5?

### Solución

1. 3, 8, 10, 14 y 20.
2. 1 + 2 + 3 + 4 + 5 = 15.
3. `=C2+B3`. Lee dos celdas: lo que llevaba y lo de hoy.
4. 4 fórmulas × 2 celdas = 8. En un año, contando el primer día, la primera manera suma 66795 celdas y la segunda lee 729.
