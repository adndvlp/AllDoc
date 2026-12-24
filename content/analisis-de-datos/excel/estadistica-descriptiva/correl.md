---
titulo: CORREL
orden: 60
busqueda: [correlación, Pearson, COEF.DE.CORREL, correlation]
ensena: correlacion
terminos: [correlación, CORREL, COEF.DE.CORREL]
requiere: [analisis-de-datos/excel/graficos/dispersion]
referencia: https://support.microsoft.com/es-es/excel/functions/correl-function
---

## Qué aprenderás

A poner un número a lo que se ve en un gráfico de dispersión.

## Para qué sirve

Miras los puntos de precio y cantidad y dices: «Lo caro se pide menos». Tu socio mira los mismos puntos y dice: «Yo no veo nada». Con un número es más fácil ponerse de acuerdo.

## Idea intuitiva

Pon una regla sobre los puntos. Aquí todos la tocan, y la relación es total, 1:

```grafica
tipo: dispersion
titulo: Todos en la regla
puntos: [[1, 2], [2, 4], [3, 6], [4, 8], [5, 10]]
ejes: {horizontal: kilos de naranjas, vertical: euros}
descripcion: Cinco puntos en línea recta hacia arriba. 1 kilo cuesta 2 euros, 2 kilos 4, 3 kilos 6, 4 kilos 8 y 5 kilos 10.
```

Aquí ninguna regla los sigue, y la relación es 0:

```grafica
tipo: dispersion
titulo: Ninguna regla sirve
puntos: [[36, 1], [36, 5], [40, 3], [44, 1], [44, 5]]
ejes: {horizontal: número de zapato, vertical: libros leídos}
descripcion: Cinco puntos repartidos como en la cara de un dado. Hay personas que calzan un 36 y han leído 1 o 5 libros, una con un 40 y 3 libros, y dos con un 44 y 1 o 5 libros.
```

## Definición precisa

La **correlación** (correlation) es un número de −1 a 1. Dice si dos listas se mueven juntas y cuánto se parecen sus puntos a una línea recta.

- Cerca de 1: cuando una sube, la otra también.
- Cerca de −1: cuando una sube, la otra baja.
- Cerca de 0: ninguna recta los sigue.

El signo dice hacia dónde. El tamaño, sin mirar el signo, dice con cuánta fuerza.

CORREL (COEF.DE.CORREL) lleva las dos listas. Tienen que ser igual de largas, con cada pareja en la misma fila.

## Ejemplo [1] · Precio y cantidad

1. Estos son los puntos de la hoja de ventas (Sales): el precio de una unidad (unit_price) y la cantidad (quantity) de cada pedido. Hay ocho pedidos y se ven seis puntos, porque dos parejas se repiten.

```grafica
tipo: dispersion
titulo: Precio y cantidad
puntos: [[100, 2], [300, 1], [300, 2], [100, 3], [50, 2], [50, 4], [300, 1], [50, 2]]
ejes: {horizontal: Precio, vertical: Cantidad}
descripcion: Seis puntos visibles. Con precio 50 hay puntos en 2 y 4 unidades. Con precio 100, en 2 y 3. Con precio 300, en 1 y 2.
```

2. En A2361 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar.

```excel probar
=CORREL(tSales[unit_price],tSales[quantity])
```

### Resultado

```text
-0.663643409
```

Vuelve a seleccionar A2361. La celda muestra los decimales que caben:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=CORREL(tSales[unit_price],tSales[quantity])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['-0.6636434', '']
    - ['', '']
    - ['', '']
  desde: A2361
  pestana: Scratch
  mostrar: A2361:B2363
  seleccionar: A2361
descripcion: Excel en la hoja Scratch. A2361, seleccionada, muestra −0.6636434, con menos decimales porque no caben más. La barra de fórmulas contiene =CORREL(tSales[unit_price],tSales[quantity]).
```

- El signo es negativo: en estos pedidos, cuanto más caro, menos unidades.
- 0.66 queda lejos de 0, pero también de 1: hay relación, y no todos los pedidos la siguen.
- Son ocho pedidos. Con tan pocos, uno solo puede cambiar mucho el número, y no prueba que pase siempre.

## Comprueba

Una cafetería compara la temperatura de cada día con lo que vende. Con los helados, la correlación es 0.9. Con el chocolate caliente, −0.9. ¿Alguna de las dos relaciones es más fuerte?

### Respuesta

No, son igual de fuertes. Los dos números están a la misma distancia de 0. Cuando sube la temperatura, suben los helados y baja el chocolate.

## Error frecuente

Tomarla por una causa. Ya lo viste con los puntos, y con el número pasa igual. En los incendios, el número de bomberos y los daños tienen una correlación alta. Mandar menos bomberos no reduce los daños: los incendios grandes traen más bomberos y más daños.

## Nota

CORREL solo ve líneas rectas. Con 1, 2, 3, 4 y 5 en una lista y 4, 1, 0, 1 y 4 en la otra da 0, aunque los puntos dibujan una curva clara. Mira siempre el gráfico antes que el número.

## Para recordar

Una correlación te dice dónde mirar, no qué hacer.

## Ejercicio

Una tienda compara tres parejas de listas. Anuncios y ventas: 0.2. Lluvia y paraguas vendidos: 0.8. Precio y unidades vendidas: −0.9. ¿Cuál es la más fuerte? ¿Cuál la más débil? ¿Lloverá más si la tienda regala paraguas?

### Solución

La más fuerte es la de precio y unidades: 0.9, sin mirar el signo. Al subir el precio, se vende menos.

La más débil es la de anuncios y ventas, la más cercana a 0.

Regalar paraguas no trae lluvia. La correlación es la misma en los dos sentidos y no dice cuál causa cuál.
