---
titulo: Regresión lineal
orden: 45
busqueda: [regression, SLOPE, INTERCEPT, RSQ, PENDIENTE, INTERSECCION.EJE, COEFICIENTE.R2, R cuadrado]
ensena: regresion-lineal
terminos: [regresión lineal, SLOPE, INTERCEPT, RSQ, R²]
requiere: [analisis-de-datos/excel/graficos/dispersion, analisis-de-datos/excel/estadistica-descriptiva/correl]
referencia: https://support.microsoft.com/es-es/excel/functions/slope-function
---

## Qué aprenderás

A describir con dos números la recta que siguen unos puntos y a saber cuánto se ajusta a ellos.

## Para qué sirve

Una pizzería lleva pedidos a domicilio. Sabe que las casas lejanas tardan más, pero quiere saber cuánto más: cuántos minutos añade cada kilómetro. FORECAST.LINEAR te da un resultado suelto. Aquí buscas una regla que valga, más o menos, para cualquier casa.

## Idea intuitiva

Un bote tiene 10 monedas. Cada semana metes 5. Con esos dos números, 10 al empezar y 5 por semana, cualquiera puede calcular cuántas habrá en cualquier semana. La semana 4 habrá 10 + 5 × 4 = 30.

```grafica
tipo: dispersion
titulo: Las monedas del bote
puntos: [[0, 10], [1, 15], [2, 20], [3, 25], [4, 30]]
tendencia: true
ejes: {horizontal: semanas, vertical: monedas}
descripcion: Cinco puntos en línea recta. Con 0 semanas hay 10 monedas, con 1, 15, con 2, 20, con 3, 25 y con 4, 30. Una recta pasa por todos.
```

Los datos de verdad no quedan tan alineados. Entonces se busca la recta que mejor los sigue.

## Definición precisa

La **regresión lineal** (linear regression) busca la recta que pasa más cerca de los puntos y la describe con dos números:

- **La pendiente** (slope): cuánto cambia el resultado, por ejemplo los minutos, cuando la posición, por ejemplo los kilómetros, sube 1. La da SLOPE (PENDIENTE).
- **La intersección** (intercept): cuánto vale la recta cuando la posición es 0. La da INTERCEPT (INTERSECCION.EJE).

Con ellos calculas cualquier punto de la recta: intersección + pendiente × posición.

Un tercer número dice cuánto se ajusta la recta. Va de 0 a 1, se llama **R²** y lo da RSQ (COEFICIENTE.R2). Con 1, todos los puntos están en la recta. Con 0, la recta no ayuda nada. Es la correlación multiplicada por sí misma.

Las tres funciones llevan dos listas: primero los resultados y después sus posiciones.

## Ejemplo [1] · Lo que tarda un pedido

1. Estos son cinco pedidos, con la distancia a la casa y lo que tardaron:

```datos
tablas:
  - nombre: pedidos de la pizzería
    columnas: [kilómetros, minutos]
    filas: [[1, 13], [2, 17], [3, 17], [4, 23], [5, 25]]
descripcion: A 1 kilómetro tardó 13 minutos, a 2 kilómetros 17, a 3 kilómetros 17, a 4 kilómetros 23 y a 5 kilómetros 25.
```

2. En A2411 de Scratch, la hoja de pruebas, escribe estas tres fórmulas, una debajo de otra, y pulsa Entrar después de cada una. Cada pareja de llaves, `{` y `}`, encierra una lista: los minutos y después los kilómetros. Si tu Excel usa la coma para los decimales, escribe las listas en celdas y usa sus rangos.

```excel probar
=SLOPE({13,17,17,23,25},{1,2,3,4,5})
=INTERCEPT({13,17,17,23,25},{1,2,3,4,5})
=RSQ({13,17,17,23,25},{1,2,3,4,5})
```

### Resultado

```text
3
10
0.9375
```

Vuelve a seleccionar A2411 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SLOPE({13,17,17,23,25},{1,2,3,4,5})'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['3', '']
    - ['10', '']
    - ['0.9375', '']
  desde: A2411
  pestana: Scratch
  mostrar: A2411:B2413
  seleccionar: A2411
descripcion: Excel en la hoja Scratch. A2411, A2412 y A2413 muestran 3, 10 y 0.9375. A2411 está seleccionada y la barra de fórmulas contiene =SLOPE({13,17,17,23,25},{1,2,3,4,5}).
```

- Cada kilómetro añade unos 3 minutos.
- A 0 kilómetros ya van 10 minutos. Puede ser el tiempo de hacer la pizza, antes de salir.
- R² es 0.9375, cerca de 1: los puntos están muy cerca de la recta.

```grafica
tipo: dispersion
titulo: Pedidos y su recta
puntos: [[1, 13], [2, 17], [3, 17], [4, 23], [5, 25]]
tendencia: true
ejes: {horizontal: kilómetros, vertical: minutos}
descripcion: Cinco puntos que suben hacia la derecha, de 13 minutos a 1 kilómetro hasta 25 minutos a 5 kilómetros. Una recta pasa entre ellos. El punto de 2 kilómetros queda un poco por encima y el de 3 kilómetros, un poco por debajo.
```

La regla de la pizzería es 10 + 3 × kilómetros. Para una casa a 6 kilómetros da 10 + 3 × 6 = 28 minutos. El pedido real puede tardar algo más o algo menos, como los de la tabla.

## Comprueba

Otra pizzería hace la misma cuenta. Su pendiente es 2 y su intersección, 15. ¿Cuál tarda menos en llegar a una casa a 1 kilómetro? ¿Y a una casa a 10 kilómetros?

### Respuesta

- A 1 kilómetro: la primera tarda 10 + 3 × 1 = 13 y la segunda, 15 + 2 × 1 = 17. Gana la primera.
- A 10 kilómetros: la primera tarda 10 + 3 × 10 = 40 y la segunda, 15 + 2 × 10 = 35. Gana la segunda.

La segunda empieza con más minutos, pero añade menos en cada kilómetro.

## Error frecuente

Fiarse de un R² alto sin mirar los puntos. Un suelo cuadrado con 1, 2, 3, 4 y 5 baldosas por lado necesita 1, 4, 9, 16 y 25. R² da 0.96, casi perfecto. Pero los puntos forman una curva:

```grafica
tipo: dispersion
titulo: Baldosas de un suelo cuadrado
puntos: [[1, 1], [2, 4], [3, 9], [4, 16], [5, 25]]
tendencia: true
ejes: {horizontal: baldosas por lado, vertical: baldosas en total}
descripcion: Cinco puntos en curva, 1, 4, 9, 16 y 25. La recta queda por debajo de los puntos de los extremos y por encima de los del centro.
```

Con 10 baldosas por lado, la recta dice 53. Hacen falta 10 × 10 = 100.

## Para recordar

Di siempre la pendiente con sus dos medidas: 3 minutos por kilómetro. Un 3 solo no significa nada.

## Ejercicio

Cuatro viajes en taxi, de 2, 4, 6 y 8 kilómetros, costaron 7, 11, 15 y 19 euros. Hazlo sin Excel. ¿Cuánto cobra por kilómetro? ¿Cuánto marca al subir? ¿Qué dará RSQ? ¿Cuánto costará un viaje de 10 kilómetros?

### Solución

- Cada 2 kilómetros, el precio sube 4 euros. Son 2 euros por kilómetro: la pendiente es 2.
- El primer viaje costó 7, y sus 2 kilómetros valen 4. Al subir marcaba 7 − 4 = 3: la intersección es 3.
- RSQ dará 1, porque el precio sube siempre lo mismo y los cuatro puntos están en la recta.
- Un viaje de 10 kilómetros: 3 + 2 × 10 = 23 euros.
