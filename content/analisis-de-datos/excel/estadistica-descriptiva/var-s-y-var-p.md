---
titulo: Varianza
orden: 40
busqueda: [varianza, variance, VAR.S, VAR.P]
ensena: varianza
terminos: [varianza, VAR.S, VAR.P]
requiere: [analisis-de-datos/excel/estadistica-descriptiva/stdev-s-y-stdev-p, analisis-de-datos/excel/estadistica-descriptiva/muestra-y-poblacion]
referencia: https://support.microsoft.com/es-es/excel/functions/var-s-function
---

## Qué aprenderás

A entender una varianza y a convertirla en una cifra fácil de explicar.

## Para qué sirve

Un informe dice: «Las entregas tardan 20 minutos de media, con una varianza de 100». ¿100 qué? Si se apartaran 100 minutos de la media, algunas llegarían antes de salir.

## Idea intuitiva

Una habitación cuadrada mide 10 metros de lado. Su suelo tiene 100 metros cuadrados, porque 10 × 10 = 100. El 10 y el 100 hablan de la misma habitación. La varianza es como el suelo, y la desviación estándar, como el lado.

```datos
tablas:
  - nombre: tres habitaciones cuadradas
    columnas: [lado, suelo]
    filas: [[2, 4], [4, 16], [10, 100]]
descripcion: Con un lado de 2 metros, el suelo es de 4 metros cuadrados. Con 4, de 16. Con 10, de 100.
```

Mira las dos primeras. El lado de la segunda es el doble que el de la primera, y su suelo es cuatro veces más grande.

## Definición precisa

La **varianza** (variance) mide cuánto se separan unos números de su media, pero al cuadrado. Es el paso anterior a la raíz cuadrada en la desviación estándar.

- VAR.P la calcula para una población.
- VAR.S la calcula para una muestra.

En español se llaman igual. Si los datos son minutos, la varianza está en minutos al cuadrado, y eso nadie se lo imagina. Para volver a los minutos, haz la raíz cuadrada con SQRT (RAIZ).

## Ejemplo [1] · De la varianza a los minutos

1. Hubo muchas entregas y cronometraste tres: 10, 20 y 30 minutos. Es una muestra.
2. En A2331, A2332 y A2333 de Scratch, la hoja de pruebas, escribe estas fórmulas y pulsa Entrar después de cada una. La primera da la varianza. La segunda hace su raíz cuadrada. La tercera es la desviación estándar, para comparar.

```excel probar
=VAR.S(10,20,30)
=SQRT(VAR.S(10,20,30))
=STDEV.S(10,20,30)
```

### Resultado

```text
100
10
10
```

Vuelve a seleccionar A2332 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SQRT(VAR.S(10,20,30))'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['100', '']
    - ['10', '']
    - ['10', '']
  desde: A2331
  pestana: Scratch
  mostrar: A2331:B2333
  seleccionar: A2332
descripcion: Excel en la hoja Scratch. A2331, A2332 y A2333 muestran 100, 10 y 10. A2332 está seleccionada y la barra de fórmulas contiene =SQRT(VAR.S(10,20,30)).
```

La frase del informe quiere decir que las entregas se apartan unos 10 minutos de los 20.

## Comprueba

Dos máquinas llenan botes. La varianza del peso es 4 en la primera y 16 en la segunda, en gramos al cuadrado. ¿Los botes de la segunda se apartan cuatro veces más?

### Respuesta

No, el doble. La raíz cuadrada de 4 es 2 y la de 16 es 4. Los botes de la primera se apartan unos 2 gramos, y los de la segunda, unos 4.

## Error frecuente

Comparar una varianza con una desviación estándar. Un informe dice «varianza 25» y otro, «desviación estándar 8». Parece que varía más el primero. La raíz cuadrada de 25 es 5, y 5 es menos que 8: varía más el segundo.

## Para recordar

La varianza es para seguir haciendo cuentas. La desviación estándar es para contárselo a alguien.

## Ejercicio

El autobús A tarda 30 minutos de media, con una varianza de 36. El autobús B tarda lo mismo de media, con una desviación estándar de 9. ¿Cuánto se aparta cada uno? ¿Con cuál es más fácil llegar a tu hora?

### Solución

El A se aparta unos 6 minutos, porque 6 × 6 = 36. El B se aparta unos 9.

Con el A es más fácil, aunque 36 parezca mucho mayor que 9.
