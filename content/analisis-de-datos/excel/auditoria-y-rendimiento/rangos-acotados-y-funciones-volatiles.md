---
titulo: Rangos acotados
orden: 60
busqueda: [volatile functions, full column, LET, columna entera, E:E, fórmula lenta, SUMPRODUCT lento]
ensena: rango-acotado
terminos: [rango acotado, rangos acotados]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual, analisis-de-datos/excel/tablas-de-excel/referencias-estructuradas, analisis-de-datos/excel/agregaciones-condicionales/sumproduct]
referencia: https://learn.microsoft.com/es-es/office/vba/excel/concepts/excel-performance/excel-tips-for-optimizing-performance-obstructions
---

## Qué aprenderás

A darle a cada fórmula las celdas que tienen datos y ninguna más.

## Para qué sirve

Un libro se queda pensando unos segundos cada vez que anotas un pedido. Tiene pocos datos. Pero sus fórmulas recorren columnas enteras, y casi todo lo que recorren está vacío.

## Idea intuitiva

Perdiste las llaves en tu habitación. Puedes buscarlas allí o en todo el edificio:

```datos
tablas:
  - nombre: 'las llaves'
    columnas: ['dónde', 'cajones', '¿están?']
    filas: [['tu habitación', '8', 'sí'], ['el edificio', '4000', 'sí']]
descripcion: Dos maneras de buscar las llaves. En tu habitación hay 8 cajones y las encuentras. En todo el edificio hay 4000 cajones y también las encuentras.
```

El resultado es el mismo. Lo que cambia es el trabajo. Y en el edificio hay otro problema: puedes volver con unas llaves que no son tuyas.

## Definición precisa

Un **rango acotado** cubre los datos y nada más.

Lo contrario es la columna entera. Se escribe con la letra dos veces: `E:E` es toda la columna E, desde la fila 1 hasta la última de la hoja.

Hay dos maneras de acotar:

- Escribir la primera y la última celda, como `E2:E9`. Si llegan más filas, hay que cambiar la fórmula.
- Usar una columna de una tabla de Excel, como `tSales[quantity]`. La tabla crece con los datos, y el rango crece con ella.

SUM y SUMIF se detienen en la última fila usada, así que con ellas la columna entera no pesa. SUMPRODUCT recorre todas las celdas que le des.

## Ejemplo [1] · Contar las filas que recorre

```datos
tablas:
  - nombre: 'Sales, tabla tSales'
    columnas: ['fila', 'quantity', 'unit_price']
    filas: [['2', '2', '100'], ['3', '1', '300'], ['4', '2', '300'], ['…', '…', '…'], ['9', '2', '50']]
descripcion: La tabla tSales. Sus datos van de la fila 2 a la 9. En la 2, quantity 2 y unit_price 100. En la 3, 1 y 300. En la 4, 2 y 300. En la 9, 2 y 50.
```

En tSales, quantity son las unidades de cada pedido y está en la columna E. ¿Cuántas celdas recorre SUMPRODUCT si le das la columna entera?

1. Abre ventas.xlsx en Scratch, la hoja de pruebas. Escribe A2551 en el cuadro de nombres y pulsa Entrar.
2. Escribe la primera fórmula en A2551 y la segunda en A2552. Pulsa Entrar después de cada una y vuelve a seleccionar A2552.

```excel probar
=ROWS(Sales!E:E)
=ROWS(tSales[quantity])
```

ROWS (FILAS) cuenta las filas de un rango, tengan datos o no.

### Resultado

```text
1048576
8
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ROWS(tSales[quantity])'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['1048576', '']
    - ['8', '']
    - ['', '']
  desde: A2551
  pestana: Scratch
  mostrar: A2551:B2553
  seleccionar: A2552
descripcion: Excel en la hoja Scratch. A2551 muestra 1048576 y A2552, seleccionada, muestra 8. La barra de fórmulas contiene =ROWS(tSales[quantity]).
```

La columna entera tiene más de un millón de celdas. Los pedidos ocupan 8. Si SUMPRODUCT multiplica dos columnas enteras, hace más de un millón de multiplicaciones para llegar a un resultado que sale con 8.

## Comprueba

Tienes 500 pedidos, de la fila 2 a la 501. Dos fórmulas con SUMPRODUCT los usan: una, con `C2:C10000`, y la otra, con `C2:C501`. ¿Cuántas celdas de más recorre la primera? El mes que viene habrá 600 pedidos. ¿Qué le pasará a la segunda?

### Respuesta

La primera recorre 9999 celdas y solo 500 tienen datos: sobran 9499.

La segunda se quedará corta. Los 100 pedidos nuevos quedan fuera del cálculo y Excel no muestra ningún error. Con una tabla de Excel no pasa ninguna de las dos cosas.

## Error frecuente

Multiplicar dos columnas enteras con el signo `*`:

```excel
=SUMPRODUCT(Sales!E:E*Sales!F:F)
```

Muestra `#VALUE!`. La causa está en la fila 1: la columna entera incluye los títulos, y Excel intenta multiplicar la palabra quantity por la palabra unit_price.

Dale solo los datos, `=SUMPRODUCT(tSales[quantity]*tSales[unit_price])`, y muestra 2100.

## Para recordar

Si dudas entre un rango enorme «por si acaso» y uno justo, convierte los datos en tabla y no tendrás que elegir.

## Ejercicio

Un club guarda sus 40 socios de la fila 2 a la 41. Para saber cuánto cobra, multiplica las cuotas (columna B) por los meses (columna C):

```excel
=SUMPRODUCT(B2:B2000*C2:C2000)
```

Hazlo en papel.

1. ¿Cuántas multiplicaciones hace la fórmula? ¿Cuántas harían falta?
2. El libro tiene 50 fórmulas como esa. ¿Cuántas multiplicaciones hace en total? ¿Cuántas haría con rangos acotados?
3. La tesorera propone cambiar 2000 por 41. ¿Qué pasará cuando llegue otro socio? ¿Qué le recomiendas?

### Solución

1. De la fila 2 a la 2000 hay 1999 filas, así que hace 1999. Harían falta 40.
2. 50 × 1999 = 99950. Con rangos acotados, 50 × 40 = 2000.
3. El socio nuevo irá en la fila 42 y la fórmula no lo contará. Es mejor convertir los datos en una tabla de Excel y usar sus columnas.
