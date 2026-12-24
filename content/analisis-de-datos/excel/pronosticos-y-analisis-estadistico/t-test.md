---
titulo: T.TEST
orden: 65
busqueda: [prueba t, PRUEBA.T.N, PRUEBA.T, comparar medias, significancia, student]
ensena: prueba-t
terminos: [T.TEST, PRUEBA.T.N, prueba t]
requiere: [analisis-de-datos/excel/agregaciones/average, analisis-de-datos/excel/graficos/caja-y-bigotes]
referencia: https://support.microsoft.com/es-es/excel/functions/t-test-function
---

## Qué aprenderás

A saber si la diferencia entre dos medias puede ser casualidad.

## Para qué sirve

Una tienda cambia el cartel de la puerta. Con el viejo, cinco días tuvieron una media de 12 ventas. Con el nuevo, otros cinco tuvieron una media de 15. ¿Vende más el cartel, o fueron días buenos? Las medias solas no lo dicen.

## Idea intuitiva

Dos panaderías, Norte y Sur, pesan cuatro panecillos cada una. En los dos dibujos las medias son 20 y 30 gramos. En este, el más ligero de Sur pesa más que cualquiera de Norte:

```grafica
tipo: caja
titulo: Panecillos muy parecidos, en gramos
datos: {Norte: [19, 20, 20, 21], Sur: [29, 30, 30, 31]}
descripcion: Dos cajas pequeñas y muy separadas. La de Norte va de 19 a 21 y la de Sur, de 29 a 31.
```

En el siguiente, los pesos se mezclan. Con otros cuatro panecillos podría salir al revés:

```grafica
tipo: caja
titulo: Panecillos muy distintos, en gramos
datos: {Norte: [5, 15, 25, 35], Sur: [10, 20, 40, 50]}
descripcion: Dos cajas largas que se solapan en buena parte. La de Norte va de 5 a 35 y la de Sur, de 10 a 50.
```

La misma diferencia convence en el primero y no en el segundo.

## Definición precisa

La **prueba t** (t-test) es una prueba de hipótesis para dos medias. Su hipótesis nula dice que no hay diferencia: con muchísimos datos, las dos medias acabarían siendo iguales.

T.TEST (PRUEBA.T.N) da directamente el valor p. Sale más pequeño cuando las medias están lejos, cuando los números de cada lista se parecen entre sí y cuando hay muchos. Lleva cuatro partes:

1. La primera lista.
2. La segunda lista.
3. Las colas (tails), que son las direcciones que miras. Pon 2: el cartel nuevo puede vender más o menos que el viejo. No pongas 1 solo porque el número salga más pequeño.
4. El tipo (type). Pon 3 si son dos grupos distintos. Pon 1 si cada número de una lista tiene su pareja en la otra, como el peso de la misma persona antes y después. El 2 también es para grupos distintos, pero supone que los dos varían lo mismo.

## Ejemplo [1] · El cartel viejo y el nuevo

1. El límite se elige antes de ver los datos. Aquí es 0.05. Estas son las ventas de cada día:

```datos
tablas:
  - nombre: ventas por día
    columnas: [cartel, ventas, media]
    filas: [[viejo, '10, 12, 14, 11, 13', 12], [nuevo, '16, 14, 13, 17, 15', 15]]
descripcion: Con el cartel viejo, las ventas de cinco días fueron 10, 12, 14, 11 y 13, con media 12. Con el nuevo, las de otros cinco días fueron 16, 14, 13, 17 y 15, con media 15.
```

2. Son días distintos, sin parejas: el tipo es 3. En A2431 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Cada pareja de llaves, `{` y `}`, encierra una lista. Si tu Excel usa la coma para los decimales, escribe las listas en celdas y usa sus rangos.

```excel probar
=T.TEST({10,12,14,11,13},{16,14,13,17,15},2,3)
```

### Resultado

```text
0.017071681
```

Vuelve a seleccionar A2431. La celda muestra los decimales que caben:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=T.TEST({10,12,14,11,13},{16,14,13,17,15},2,3)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['0.0170717', '']
    - ['', '']
    - ['', '']
  desde: A2431
  pestana: Scratch
  mostrar: A2431:B2433
  seleccionar: A2431
descripcion: Excel en la hoja Scratch. A2431, seleccionada, muestra 0.0170717, con menos decimales porque no caben más. La barra de fórmulas contiene =T.TEST({10,12,14,11,13},{16,14,13,17,15},2,3).
```

El valor p es 0.017. Si los dos carteles vendieran lo mismo, una diferencia de 3 ventas o más, hacia cualquiera de los dos lados, saldría unas 2 de cada 100 veces.

Es menor que 0.05: descartas que los dos vendan lo mismo de media. El número no dice por qué. Si el cartel nuevo coincidió con días de fiesta, la causa puede ser la fiesta.

## Comprueba

Otra tienda prueba los mismos carteles. Sus medias también son 12 y 15, pero sus días cambian mucho: 4, 12, 20, 8 y 16 con el viejo, y 7, 15, 23, 11 y 19 con el nuevo. ¿Su valor p será mayor o menor que 0.017?

### Respuesta

Mayor. La diferencia es la misma, pero los días de los dos carteles se mezclan, como los panecillos del segundo dibujo. Con T.TEST sale 0.47. Esa tienda no puede descartar la casualidad.

## Error frecuente

Poner tipo 1 con dos grupos distintos. Excel empareja el primer día del cartel viejo con el primero del nuevo, el segundo con el segundo y así hasta el final. Esas parejas no existen.

Con las ventas del ejemplo da 0.089, y ya no podrías descartar nada. Además, si escribes las ventas del cartel nuevo en otro orden, cambia. Con el tipo 3, el orden da igual.

## Nota

Un valor p muy pequeño puede verse como `2.1E-05`. E-05 significa «mueve el punto cinco lugares a la izquierda»: es 0.000021.

## Para recordar

Un valor p pequeño es una señal de que hay diferencia, no de que sea grande ni de que valga la pena. Para eso mira las medias: aquí son 3 ventas más al día.

## Ejercicio

Cinco personas hacen un examen, siguen un curso y repiten el examen. Van en el mismo orden en las dos listas. Antes: 5, 6, 4, 7 y 8. Después: 7, 7, 6, 8 y 9.

¿Qué tipo pones y por qué? Escribe la fórmula en A2432 de Scratch. ¿Qué decides con el límite 0.05?

### Solución

Tipo 1: cada nota de antes tiene su pareja, la de la misma persona después.

`=T.TEST({5,6,4,7,8},{7,7,6,8,9},2,1)` da 0.0046. Es menor que 0.05 y descartas la casualidad: todas las personas subieron 1 o 2 puntos.

Con tipo 3 saldría 0.15. Al olvidar quién es quién, esa subida pequeña se pierde entre notas que van de 4 a 9.
