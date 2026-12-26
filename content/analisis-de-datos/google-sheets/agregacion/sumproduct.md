---
titulo: SUMPRODUCT
orden: 100
ensena: funcion-sumproduct
terminos: [SUMPRODUCT, SUMAPRODUCTO]
referencia: https://support.google.com/docs/answer/3094294?hl=es-419
busqueda: [SUMPRODUCT, calcular ventas brutas sin columna auxiliar, SUMAPRODUCTO, cantidad por precio, multiplicar dos columnas y sumar]
---

## Qué aprenderás

A multiplicar dos columnas fila por fila y sumar todo en una sola fórmula.

## Para qué sirve

Tienes las cantidades y los precios, y quieres el total de las ventas. Podrías llenar otra columna con cada multiplicación y sumarla después. Si solo te interesa el total, esa columna sobra.

## Idea intuitiva

Es lo que hace la caja del supermercado. Multiplica las unidades de cada producto por su precio y lo va sumando. Con los tres primeros pedidos de Ventas:

```datos
tablas:
  - nombre: en la caja
    columnas: [cantidad, precio, van]
    filas:
      - ['2', '100', '200']
      - ['1', '300', '500']
      - ['2', '300', '1100']
descripcion: Tres pedidos. 2 por 100 son 200. 1 por 300 son 300, y con los 200 de antes van 500. 2 por 300 son 600, y van 1100.
```

## Definición precisa

La función **SUMPRODUCT** (SUMAPRODUCTO en español) recibe dos rangos del mismo tamaño, o más. Multiplica el primer número de uno por el primero del otro, el segundo por el segundo, y así hasta el final. Después suma todos los resultados.

## Ejemplo [1] · Calcular ventas sin otra columna

En Ventas, las cantidades van de E2 a E9 y los precios, de F2 a F9:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: D1:F9
  seleccionar: E2:F9
descripcion: La hoja Ventas del archivo Tienda, con las cantidades y los precios seleccionados, de E2 a F9. Las cantidades son 2, 1, 2, 1, 3, 2, 1 y 1. Los precios, 100, 300, 300, 100, 100, 200, 200 y 300.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F9)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
2400
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2400', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2400 y la barra de fórmulas, =SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F9).
```

Es el mismo 2400 que da la suma de la columna J, la de los importes. Aquí llegaste a él sin usarla.

## Comprueba

¿Qué da `=SUMPRODUCT(Ventas!E2:E3,Ventas!F2:F3)`?

### Respuesta

500: 2 × 100 = 200, 1 × 300 = 300, y 200 + 300 = 500.

## Error frecuente

Dar dos rangos de distinto tamaño. `=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F8)` muestra `#VALUE!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUMPRODUCT(Ventas!E2:E9,Ventas!F2:F8)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#VALUE!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con dos rangos de distinto tamaño. A1 muestra #VALUE!'
```

El primero tiene ocho celdas y el segundo, siete: la última cantidad se queda sin pareja. Haz que los dos empiecen y terminen en las mismas filas.

## Para recordar

Cada fila pone su pareja: unidades y precio, horas y tarifa.

Mismo comienzo y mismo final en los dos rangos.

## Ejercicio

En una feria vendes boletos de tres precios. ¿Qué escribes en C6 para saber cuánto recaudaste, y cuánto es? ¿Por qué no sirve `=SUM(B2:B4)*SUM(C2:C4)`?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Taquilla
  pestanas: [Boletos]
hoja:
  datos:
    - ['tipo', 'boletos', 'precio']
    - ['adulto', 30, 60]
    - ['niño', 40, 25]
    - ['bebé', 10, 0]
    - ['', '', '']
    - ['recaudado', '', '']
  pestana: Boletos
  mostrar: A1:C6
  seleccionar: C6
descripcion: La hoja Boletos del archivo Taquilla. Se vendieron 30 boletos de adulto a 60, 40 de niño a 25 y 10 de bebé a 0. C6, la de lo recaudado, está vacía.
```

### Solución

`=SUMPRODUCT(B2:B4,C2:C4)`, que da 2800: 1800 + 1000 + 0. La otra fórmula da 6800, porque suma todos los boletos, 80, y todos los precios, 85, y mezcla cada boleto con precios que no son el suyo.
