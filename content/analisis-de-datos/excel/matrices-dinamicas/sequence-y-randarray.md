---
titulo: SEQUENCE y RANDARRAY
orden: 70
busqueda: [SECUENCIA, MATRIZALEAT, generar filas]
ensena: generar-matriz
terminos: [SEQUENCE, SECUENCIA, RANDARRAY, MATRIZALEAT, serie numérica]
referencia: https://support.microsoft.com/es-es/excel/functions/sequence-function
---

## Qué aprenderás

A generar varias filas de números y decidir si deben seguir un paso fijo o variar al azar.

## Para qué sirve

Vas a etiquetar cuatro estantes con números pares desde el 10. Te gustaría dejar huecos entre etiquetas para poder añadir más estantes después.

## Idea intuitiva

Dibuja cuatro casillas. Escribe el primer número en la de arriba. Para llenar cada casilla nueva, parte del número anterior y súmale dos.

```datos
tablas:
  - nombre: plan de etiquetas
    columnas: [lugar, cuenta, número]
    filas: [['1', inicio, '10'], ['2', 10 + 2, '12'], ['3', 12 + 2, '14'], ['4', 14 + 2, '16']]
    resaltar: {filas: [1]}
descripcion: La primera casilla, resaltada, recibe el 10. Solo hacen falta tres sumas de dos para completar las cuatro etiquetas hasta el 16.
```

## Definición precisa

SEQUENCE (SECUENCIA) genera una serie numérica. Sus argumentos indican filas, columnas, inicio y paso. Llena la primera fila de izquierda a derecha y después pasa a la siguiente. RANDARRAY (MATRIZALEAT) también recibe filas y columnas, pero genera números al azar, entre 0 y 1 si no pides otros límites. Pueden cambiar cada vez que Excel vuelve a calcular la hoja, por ejemplo al escribir en otra celda.

## Ejemplo [1] · Numerar cuatro etiquetas de dos en dos

1. En Scratch deja libres cuatro filas y una columna desde A1191. Escribe la fórmula en esa celda. Los dos primeros argumentos de SEQUENCE, 4 y 1, piden esa forma.

2. Comprueba los otros dos argumentos. El 10 es el primer número y el 2 es lo que se suma cada vez. Pulsa Entrar y selecciona A1191 al terminar el derrame.

```excel probar
=SEQUENCE(4,1,10,2)
```

### Resultado

```text
10
12
14
16
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SEQUENCE(4,1,10,2)'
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
    - ['10', '']
    - ['12', '']
    - ['14', '']
    - ['16', '']
  desde: A1191
  pestana: Scratch
  mostrar: A1191:B1194
  seleccionar: A1191
descripcion: En Scratch, tras pulsar Entrar, A1191 muestra 10, A1192 muestra 12, A1193 muestra 14 y A1194 muestra 16. Con A1191 seleccionada, la barra de fórmulas muestra =SEQUENCE(4,1,10,2).
```

La lista contiene el valor inicial y tres aumentos. El 16 es la cuarta etiqueta. Una suma más daría una quinta etiqueta que no pediste.

## Comprueba

¿Qué números se obtendrán al cambiar el paso de 2 a -2?

### Respuesta

10, 8, 6 y 4. La primera etiqueta se conserva y cada paso resta dos.

## Error frecuente

`=SEQUENCE(0)` muestra `#CALC!`, error de cálculo. Cero filas darían un resultado vacío. Para obtener un solo número indica 1 como cantidad de filas.

## Nota

SEQUENCE y RANDARRAY están en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores escribe 10 y 12 en dos celdas seguidas, selecciónalas y arrastra el controlador de relleno hasta la cuarta celda.

## Para recordar

Decide primero el espacio que ocuparán los números y luego la regla que llenará ese espacio.

## Ejercicio

Necesitas los seis primeros números impares en un bloque de tres filas y dos columnas. ¿Qué fórmula los genera? ¿Y cuál llena un bloque igual con números al azar?

### Solución

`=SEQUENCE(3,2,1,2)` da 1 y 3 en la primera fila, 5 y 7 en la segunda, 9 y 11 en la tercera. `=RANDARRAY(3,2)` da la misma forma con valores aleatorios. Puedes comprobar el número de filas con `=ROWS(RANDARRAY(3,2))`, que da 3 aunque cambien los números.
