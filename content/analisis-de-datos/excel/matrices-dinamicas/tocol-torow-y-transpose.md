---
titulo: TOCOL, TOROW y TRANSPOSE
orden: 110
busqueda: [reshape, transponer fórmula]
ensena: reorganizar-matriz
terminos: [TOCOL, ENCOL, TOROW, ENFILA, TRANSPOSE, TRANSPONER]
referencia: https://support.microsoft.com/es-es/excel/functions/tocol-function
---

## Qué aprenderás

A convertir un bloque de celdas en una sola columna, en una sola fila o en otro bloque con las filas y las columnas cambiadas.

## Para qué sirve

Vas a dictar por teléfono la cantidad y el precio de dos pedidos. Te conviene tener los números en una sola columna, en el orden en que los leerás. Después te piden una tabla con un pedido en cada columna.

## Idea intuitiva

Lee el bloque como lees un texto, de izquierda a derecha y luego la fila de abajo. Si anotas cada número debajo del anterior, obtienes una columna. También puedes escribir la primera fila en vertical y la segunda a su derecha. Así conservas un bloque, pero cada fila se ha convertido en columna.

```datos
tablas:
  - nombre: bloque
    columnas: [cantidad, precio]
    filas: [['2', '100'], ['1', '300']]
    resaltar: {filas: [1]}
  - nombre: una columna
    columnas: [lectura, número]
    filas: [['1', '2'], ['2', '100'], ['3', '1'], ['4', '300']]
    resaltar: {filas: [1, 2]}
operacion: leer fila a fila
descripcion: El bloque contiene 2 y 100 en la primera fila, y 1 y 300 en la segunda. Al leerlo fila a fila queda una columna con 2, 100, 1 y 300. Las dos primeras lecturas, resaltadas, vienen de la primera fila.
```

## Definición precisa

TOCOL (ENCOL) devuelve una matriz en una sola columna y TOROW (ENFILA) la devuelve en una sola fila. Ambas leen fila a fila si no indicas otra cosa. Su segundo argumento dice qué se omite. Con 0 no se omite nada, con 1 se omiten las celdas vacías, con 2 los errores y con 3 ambos. El tercero, con TRUE, cambia la lectura a columna por columna.

TRANSPOSE (TRANSPONER) intercambia filas y columnas. El dato de la fila 1 y la columna 2 pasa a la fila 2 y la columna 1.

## Ejemplo [1] · Pasar un bloque a una columna y cambiar sus filas por columnas

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, quantity, unit_price]
    filas: [['101', '2', '100'], ['102', '1', '300']]
    resaltar: {filas: [1, 2]}
descripcion: Los dos pedidos resaltados son el 101, con cantidad (quantity) 2 y precio (unit_price) 100, y el 102, con cantidad 1 y precio 300. El rango E2:F3 toma solo las dos últimas columnas de esta vista.
```

1. En Sales, E2:F3 contiene la cantidad (quantity) y el precio por unidad (unit_price) de los pedidos 101 y 102. Son dos filas por dos columnas.

2. En Scratch escribe las dos fórmulas en A1231 y A1241, en ese orden. Cada función recibe el mismo rango como único argumento. Deja libres tres celdas debajo de la primera y un bloque de dos filas por dos columnas desde la segunda.

3. Pulsa Entrar después de cada fórmula y selecciona A1241.

```excel probar
=TOCOL(Sales!E2:F3)
=TRANSPOSE(Sales!E2:F3)
```

### Resultado

```text
2
100
1
300
2	1
100	300
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TRANSPOSE(Sales!E2:F3)'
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
    - ['2', '']
    - ['100', '']
    - ['1', '']
    - ['300', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['2', '1']
    - ['100', '300']
  desde: A1231
  pestana: Scratch
  mostrar: A1231:B1242
  seleccionar: A1241
descripcion: En Scratch, tras pulsar Entrar, A1231 muestra 2, A1232 muestra 100, A1233 muestra 1, A1234 muestra 300, A1241 muestra 2, B1241 muestra 1, A1242 muestra 100 y B1242 muestra 300. Con A1241 seleccionada, la barra de fórmulas muestra =TRANSPOSE(Sales!E2:F3).
```

TOCOL lee entera la fila del pedido 101 y después la del 102. Por eso alterna cantidad y precio. TRANSPOSE mantiene un bloque con los mismos cuatro números. Su primera columna, 2 y 100, era la fila del 101. La segunda, 1 y 300, era la del 102.

## Comprueba

¿En qué orden saldrán los números con `=TOCOL(Sales!E2:F3,0,TRUE)`?

### Respuesta

2, 1, 100 y 300. TRUE pide leer columna por columna. Primero salen las dos cantidades y después los dos precios. El 0 pide no omitir nada.

## Error frecuente

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [name, country]
    filas: [[Ana, Mexico], [Luis, Mexico], [Marta, Spain], [Leo, ''], [Eva, Mexico]]
    resaltar: {filas: [4]}
descripcion: La columna country contiene el país de cada cliente. La celda de Leo, en la fila resaltada, está vacía.
```

`=TOCOL(Customers!C2:C6)` muestra un 0 entre los países. Procede de la celda vacía de Leo, pero parece un dato. Escribe `=TOCOL(Customers!C2:C6,1)` para omitir las celdas vacías.

## Nota

TOCOL y TOROW están en Microsoft 365 y Excel 2024. TRANSPOSE existe también en versiones anteriores. En Excel 2019 o anterior, selecciona antes el bloque de salida, escribe la fórmula y pulsa a la vez Ctrl, mayúsculas y Entrar. La tecla de mayúsculas es la de la flecha hacia arriba, no la de bloqueo.

## Para recordar

Elige la función por la forma que necesitas. Antes de usar una lista así obtenida, comprueba en qué orden se leyó el bloque.

## Ejercicio

```datos
tablas:
  - nombre: Targets
    fuente: excel-ventas@1/Targets
    columnas: [month, target, actual]
    filas: [['2026-01-01', '600', '500'], ['2026-02-01', '650', '700']]
descripcion: En Targets, B2:C3 contiene la meta (target) y lo vendido (actual) de dos meses (month). Enero tiene 600 y 500. Febrero tiene 650 y 700.
```

¿Cómo pones los cuatro números en una sola fila? ¿Y cómo consigues una fila con las metas y otra con lo vendido?

### Solución

`=TOROW(Targets!B2:C3)` devuelve 600, 500, 650 y 700 en una fila, primero los dos de enero. `=TRANSPOSE(Targets!B2:C3)` devuelve 600 y 650 en la primera fila, y 500 y 700 en la segunda. Cada columna de Targets se convierte en una fila.
