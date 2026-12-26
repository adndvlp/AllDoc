---
titulo: AVERAGE.WEIGHTED
orden: 110
ensena: promedio-ponderado
terminos: [AVERAGE.WEIGHTED, promedio ponderado, promedios ponderados]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje]
referencia: https://support.google.com/docs/answer/9084098?hl=es-419
busqueda: [AVERAGE.WEIGHTED, calcular precio medio por unidad, promedio ponderado, media ponderada, nota final]
---

## Qué aprenderás

A calcular un promedio en el que unos valores cuentan más que otros.

## Para qué sirve

Compraste 2 cuadernos a 100 y 1 a 300. ¿Cuánto pagaste por cuaderno, en promedio? El promedio de los dos precios es 200, pero la mayoría de tus cuadernos costó 100.

## Idea intuitiva

Escribe el precio de cada cuaderno por separado: 100, 100 y 300. Ahora el 100 aparece dos veces y tira del promedio hacia abajo.

```datos
tablas:
  - nombre: qué se promedia
    columnas: [precios, promedio]
    filas:
      - ['100, 300', '200']
      - ['100, 100, 300', '166.67']
    resaltar: {filas: [2]}
descripcion: El promedio de los precios 100 y 300 es 200. El de los tres cuadernos, 100, 100 y 300, resaltado, es 166.67.
```

## Definición precisa

En un **promedio ponderado**, cada valor lleva un número que dice cuánto cuenta. A ese número se le llama peso, como el de una balanza, no como la moneda. Se multiplica cada valor por su peso, se suma todo y se divide entre la suma de los pesos.

La función **AVERAGE.WEIGHTED** hace esa cuenta. Recibe primero los valores y después los pesos, en dos rangos del mismo tamaño. Ningún peso puede ser negativo. En la ayuda de Google en español conserva su nombre en inglés.

## Ejemplo [1] · Calcular precio medio por unidad

Esta función no funciona en el archivo de práctica del curso. Pruébala en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Precio medio. Escribe esta tabla empezando en A1:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Precio medio]
hoja:
  datos:
    - ['compra', 'precio', 'unidades']
    - ['marzo', 100, 2]
    - ['abril', 300, 1]
    - ['', '', '']
    - ['por unidad', '', '']
  pestana: Precio medio
  mostrar: A1:C5
  seleccionar: B5
descripcion: La hoja Precio medio del archivo Papelería. En marzo se compraron 2 unidades a 100 y en abril, 1 a 300. A5 dice por unidad y B5 está seleccionada y vacía.
```

2. En B5 escribe esta fórmula y pulsa Entrar. Los valores son los precios, y los pesos, las unidades:

```excel
=AVERAGE.WEIGHTED(B2:B3,C2:C3)
```

3. Vuelve a hacer clic en B5.

### Resultado

```text
166.6666667
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=AVERAGE.WEIGHTED(B2:B3,C2:C3)"
  pestanas: [Precio medio]
hoja:
  datos:
    - ['compra', 'precio', 'unidades']
    - ['marzo', 100, 2]
    - ['abril', 300, 1]
    - ['', '', '']
    - ['por unidad', '166.6666667', '']
  pestana: Precio medio
  mostrar: A1:C5
  seleccionar: B5
descripcion: La hoja Precio medio después de pulsar Entrar y volver a B5. La celda muestra 166.6666667 y la barra de fórmulas, =AVERAGE.WEIGHTED(B2:B3,C2:C3).
```

Gastaste 100 × 2 + 300 × 1 = 500 en 3 unidades, y 500 ÷ 3 es 166.67, redondeado. Es lo que pagaste por cada cuaderno.

## Comprueba

Si hubieras comprado 5 unidades de cada precio, ¿cuánto daría?

### Respuesta

200, igual que el promedio normal. Cuando todos los pesos son iguales, ninguno cuenta más que otro.

## Error frecuente

Cambiar el orden de los argumentos. `=AVERAGE.WEIGHTED(C2:C3,B2:B3)` muestra 1.25:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=AVERAGE.WEIGHTED(C2:C3,B2:B3)"
  pestanas: [Precio medio]
hoja:
  datos:
    - ['compra', 'precio', 'unidades']
    - ['marzo', 100, 2]
    - ['abril', 300, 1]
    - ['', '', '']
    - ['por unidad', '1.25', '']
  pestana: Precio medio
  mostrar: A1:C5
  seleccionar: B5
descripcion: La hoja Precio medio con los argumentos al revés. B5 contiene =AVERAGE.WEIGHTED(C2:C3,B2:B3) y muestra 1.25.
```

Ahí promedias unidades, no precios. Se nota porque 1.25 no está entre 100 y 300, y un promedio siempre queda entre el valor menor y el mayor. Pon primero lo que quieres promediar.

## Para recordar

Si los valores no representan lo mismo, el promedio normal engaña.

Valores primero, pesos después.

## Ejercicio

En un curso, el examen vale el 60% de la nota y las tareas, el 40%. Sacas 8 en el examen y 10 en las tareas. ¿Qué escribes en B5 para saber tu nota final, y cuál es? ¿Por qué no es 9?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Curso
  pestanas: [Nota]
hoja:
  datos:
    - ['parte', 'nota', 'vale']
    - ['examen', 8, '60%']
    - ['tareas', 10, '40%']
    - ['', '', '']
    - ['final', '', '']
  pestana: Nota
  mostrar: A1:C5
  seleccionar: B5
descripcion: La hoja Nota del archivo Curso. El examen tiene un 8 y vale el 60%. Las tareas tienen un 10 y valen el 40%. B5, la nota final, está vacía.
```

### Solución

`=AVERAGE.WEIGHTED(B2:B3,C2:C3)`, que da 8.8: 8 × 0.6 + 10 × 0.4 = 4.8 + 4. Los pesos suman 1, así que dividir no cambia nada. No es 9 porque el examen, donde sacaste menos, cuenta más.
