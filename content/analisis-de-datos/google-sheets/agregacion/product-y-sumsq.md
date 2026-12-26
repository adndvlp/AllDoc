---
titulo: PRODUCT y SUMSQ
orden: 90
ensena: suma-de-cuadrados
terminos: [SUMSQ, SUMA.CUADRADOS, suma de cuadrados]
requiere: [analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica]
referencia: https://support.google.com/docs/answer/3093714?hl=es-419
busqueda: [PRODUCT y SUMSQ, combinar tres cantidades, SUMA.CUADRADOS, suma de cuadrados, elevar al cuadrado y sumar]
---

## Qué aprenderás

A sumar los cuadrados de varios números con SUMSQ, y a no confundirlo con multiplicarlos entre sí.

## Para qué sirve

Tienes tres alfombras cuadradas, de 2, 3 y 4 metros de lado. ¿Cuánto suelo cubren entre las tres?

## Idea intuitiva

La superficie de un cuadrado es su lado multiplicado por sí mismo. Primero calculas la de cada alfombra y después las juntas.

```datos
tablas:
  - nombre: tres alfombras cuadradas
    columnas: [lado, cuenta, superficie]
    filas:
      - ['2', 2*2, '4']
      - ['3', 3*3, '9']
      - ['4', 4*4, '16']
      - ['', '', suman 29]
    resaltar: {filas: [4]}
descripcion: Tres alfombras cuadradas. La de 2 metros de lado mide 2*2, 4. La de 3, 3*3, 9. La de 4, 4*4, 16. Las tres superficies suman 29.
```

## Definición precisa

El cuadrado de un número es ese número multiplicado por sí mismo. La función **SUMSQ** (SUMA.CUADRADOS en español) calcula el cuadrado de cada número y suma los resultados. PRODUCT, en cambio, multiplica los números entre sí.

## Ejemplo [1] · Combinar tres cantidades

Con 2, 3 y 4 metros caben dos preguntas. Si son el largo, el ancho y el alto de un cuarto, PRODUCT da el espacio que hay dentro. Si son los lados de tres alfombras, SUMSQ da el suelo que cubren.

En Practica, escribe la primera fórmula en A1 y la segunda en A2:

```excel probar
=PRODUCT(2,3,4)
=SUMSQ(2,3,4)
```

### Resultado

```text
24
29
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUMSQ(2,3,4)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['24', '']
    - ['29', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica con las dos fórmulas. A1 muestra 24. A2, seleccionada, muestra 29, y la barra de fórmulas, =SUMSQ(2,3,4).
```

2 × 3 × 4 = 24 metros cúbicos, lo que cabe en el cuarto. 4 + 9 + 16 = 29 metros cuadrados, lo que cubren las alfombras.

## Comprueba

¿Qué da `=SUMSQ(1,5)`? ¿Y `=PRODUCT(1,5)`?

### Respuesta

La primera, 26: 1 × 1 = 1, 5 × 5 = 25, y 1 + 25 = 26. La segunda, 5.

## Error frecuente

Sumar primero y elevar después. `=SUM(2,3,4)^2` muestra 81 en vez de 29:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUM(2,3,4)^2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['81', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula =SUM(2,3,4)^2. A1 muestra 81.
```

Esa fórmula suma los lados, 9, y calcula 9 × 9. Es la superficie de una sola alfombra enorme, de 9 metros de lado. Para las tres por separado, usa `=SUMSQ(2,3,4)`.

## Para recordar

Primero cada cuadrado, al final la suma.

Sumar lados no es sumar superficies.

## Ejercicio

En un jardín hay dos huertos cuadrados, y un saco de tierra cubre 5 metros cuadrados. ¿Qué escribes en B4 para saber la superficie de los dos? ¿Y en B5, para saber cuántos sacos necesitas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Jardín
  pestanas: [Huertos]
hoja:
  datos:
    - ['dato', 'valor']
    - ['lado 1', 3]
    - ['lado 2', 6]
    - ['superficie', '']
    - ['sacos', '']
  pestana: Huertos
  mostrar: A1:B5
  seleccionar: B4
descripcion: La hoja Huertos del archivo Jardín. Un huerto mide 3 metros de lado y el otro, 6. B4, la superficie de los dos, y B5, los sacos, están vacías.
```

### Solución

En B4, `=SUMSQ(B2:B3)`, que da 45: 9 + 36. En B5, `=B4/5`, que da 9 sacos.
