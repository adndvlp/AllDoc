---
titulo: Clave principal y clave externa
orden: 18
busqueda: [primary key, foreign key, clave primaria, clave foránea, clave única, columna identificadora]
ensena: clave-principal
terminos: [clave principal, claves principales, clave externa, claves externas]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion, analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador, analisis-de-datos/excel/matrices-dinamicas/unique, analisis-de-datos/excel/agregaciones/counta-y-countblank]
referencia: https://support.microsoft.com/es-es/Excel/relationships-between-tables-in-a-data-model
---

## Qué aprenderás

A elegir la columna que identifica cada fila de una tabla y la que apunta a otra tabla.

## Para qué sirve

Vas a unir los pedidos con los productos. Las dos tablas comparten dos columnas: el código del producto y también el precio. Si unes por el precio, el día que dos productos cuesten lo mismo Excel no sabrá de cuál es cada pedido.

## Idea intuitiva

En una clase hay dos personas que se llaman Ana López. Si un examen dice «Ana López», no sabes de quién es. Si dice «alumno 15», no hay duda.

```datos
tablas:
  - nombre: 'clase'
    columnas: ['alumno', 'nombre']
    filas: [[14, 'Ana López'], [15, 'Ana López'], [16, 'Rui Costa']]
    resaltar: {filas: [2]}
  - nombre: 'exámenes'
    columnas: ['alumno', 'puntos']
    filas: [[15, 9], [16, 7], [15, 8]]
    resaltar: {filas: [1, 3]}
descripcion: La lista de la clase. 14 Ana López, 15 Ana López y 16 Rui Costa. Los exámenes. El alumno 15 tiene 9 puntos, el 16 tiene 7 y el 15 tiene 8. Están resaltados la fila del alumno 15 y sus dos exámenes.
```

## Definición precisa

La **clave principal** (primary key) de una tabla es una columna que identifica cada fila. Cumple dos reglas:

1. Ningún valor se repite.
2. Ninguna celda está vacía.

La **clave externa** (foreign key) es una columna que guarda la clave principal de otra tabla. En ella los valores sí se pueden repetir.

En la clase, alumno es la clave principal de la lista. En los exámenes, alumno es una clave externa: dice de quién es cada uno.

Una relación une siempre una clave externa con una clave principal. Por eso el cuadro Crear relación pide arriba la columna externa y abajo la principal.

## Ejemplo [1] · Comprobar una clave

Quieres saber si product_id, el código del producto, puede ser la clave principal de tProducts:

```datos
tablas:
  - nombre: 'tProducts'
    columnas: ['product_id', 'product_name', 'price']
    filas: [['P1', 'Mouse', 100], ['P2', 'Monitor', 300], ['P3', 'Cable', 50]]
    resaltar: {columnas: [product_id]}
descripcion: La tabla tProducts con tres de sus columnas. P1 Mouse, 100. P2 Monitor, 300. P3 Cable, 50. La columna product_id está resaltada.
```

Con tres filas se ve de un vistazo. Con tres mil, no. Estas fórmulas sirven en los dos casos.

1. En modelo.xlsx, abre la hoja de pruebas (Scratch). Escribe A2471 en el cuadro de nombres y pulsa Entrar.
2. Escribe una fórmula en A2471, otra en A2472 y otra en A2473. Pulsa Entrar después de cada una:

```excel probar
=ROWS(tProducts[product_id])
=ROWS(UNIQUE(tProducts[product_id]))
=COUNTBLANK(tProducts[product_id])
```

- La primera cuenta las filas. ROWS es FILAS en español.
- La segunda quita los valores repetidos y cuenta los que quedan. UNIQUE es UNICOS en español.
- La tercera cuenta las celdas vacías. COUNTBLANK es CONTAR.BLANCO en español.

### Resultado

```text
3
3
0
```

Hay 3 filas y 3 códigos distintos: los dos números son iguales, así que ninguno se repite. El 0 dice que no falta ninguno. Cumple las dos reglas, y product_id puede ser la clave principal de tProducts.

## Comprueba

Haces las mismas cuentas con la columna product_id de tSales. Salen 8, 3 y 0. ¿Puede ser la clave principal de tSales? ¿Qué es entonces? ¿Qué otra columna usarías?

### Respuesta

No puede. Hay 8 filas y solo 3 códigos distintos: se repiten. En tSales, product_id es una clave externa, porque dice de qué producto es cada pedido. La clave principal de tSales es order_id, el número del pedido: 8 filas, 8 valores distintos y ninguno vacío.

## Error frecuente

Usar el nombre como clave porque hoy no se repite. En tCustomers hay cinco nombres distintos, y todo parece funcionar. El día que llegue otra persona llamada Ana, «Ana» ya no dirá de quién es un pedido. Usa un código que se dé a cada persona una sola vez y que nunca cambie.

## Nota

A veces una fila solo se identifica con dos columnas, como el aula y la hora de una reserva. Una relación de Excel une una sola columna con otra. En ese caso, añade a cada tabla una columna que junte las dos partes, como «aula 3, 10:00», y une por ella.

## Para recordar

La clave principal contesta «¿cuál es?». La externa contesta «¿de cuál es?».

Que hoy no haya repetidos no basta. Pregúntate si podría haberlos mañana.

## Ejercicio

Un taller tiene estas dos tablas:

```datos
tablas:
  - nombre: 'autos'
    columnas: ['placa', 'marca', 'dueño']
    filas: [['AB12', 'Rayo', 'Sara'], ['CD34', 'Rayo', 'Hugo'], ['EF56', 'Luna', 'Sara']]
  - nombre: 'reparaciones'
    columnas: ['número', 'placa', 'precio']
    filas: [[1, 'CD34', 80], [2, 'AB12', 120], [3, 'CD34', 45]]
descripcion: Tres autos. AB12, Rayo, de Sara. CD34, Rayo, de Hugo. EF56, Luna, de Sara. Tres reparaciones. La 1, del auto CD34, 80. La 2, del AB12, 120. La 3, del CD34, 45.
```

1. ¿Cuál es la clave principal de autos? ¿Por qué no sirven marca ni dueño?
2. En reparaciones, ¿cuál es la clave principal y cuál la externa?
3. ¿Cuánto cuestan en total las reparaciones del auto de Hugo?

### Solución

1. placa: tres valores distintos y ninguno vacío. marca repite Rayo, y dueño repite Sara.
2. La principal es número. La externa es placa, que dice de qué auto es cada reparación. CD34 sale dos veces, y ahí está permitido.
3. Cuestan 125. El auto de Hugo es CD34, y sus reparaciones suman 80 + 45.
