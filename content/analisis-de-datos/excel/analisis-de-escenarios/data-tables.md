---
titulo: Tabla de datos
orden: 40
busqueda: [what-if data table, sensibilidad, data table, análisis de sensibilidad, tabla de una variable]
ensena: tabla-de-datos
terminos: [tabla de datos, tablas de datos, Data Table]
requiere: [analisis-de-datos/excel/analisis-de-escenarios/definicion, analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion, analisis-de-datos/excel/tablas-de-excel/definicion]
referencia: https://support.microsoft.com/es-es/excel/calculate-multiple-results-by-using-a-data-table
---

## Qué aprenderás

A calcular el mismo resultado para una lista entera de valores, de una sola vez.

## Para qué sirve

Dudas entre cinco precios para tus tazas: 8, 9, 10, 11 y 12. Puedes escribir cada uno en la hoja, mirar la ganancia y apuntarla en un papel. Son cinco vueltas, y si cambia el alquiler, otras cinco.

## Idea intuitiva

En la tienda de fotocopias hay un cartel. Alguien hizo la misma cuenta una vez por línea, y tú solo buscas la tuya.

```datos
tablas:
  - nombre: 'el cartel'
    columnas: ['copias', 'precio']
    filas: [[10, 1], [20, 2], [50, 5], [100, 10]]
descripcion: El cartel de la tienda. 10 copias, 1. 20 copias, 2. 50 copias, 5. 100 copias, 10.
```

Excel puede hacerte ese cartel con la ganancia de la feria: a la izquierda, los precios; a la derecha, lo que ganas con cada uno.

## Definición precisa

Una **tabla de datos** (Data Table) repite un cálculo una vez por cada valor de una lista y escribe al lado cada resultado. Necesita tres cosas:

- La lista de valores. Aquí irá en una columna, aunque también puede ir en una fila.
- La fórmula del resultado, una fila más arriba que el primer valor y una columna a la derecha.
- La celda de entrada (input cell): la celda en la que Excel va probando cada valor de la lista. Tiene que estar en la misma hoja que la tabla.

Excel no deja nada escrito en la celda de entrada. Al terminar, tiene el valor de antes.

Aunque el nombre se parece, no es la tabla de Excel, la de Insertar > Tabla, que da encabezados y filtros a una lista.

## Ejemplo [1] · Cinco precios de una vez

1. Abre feria.xlsx en la hoja Puesto, con el precio en 10 (B1), 50 tazas (B2) y la ganancia en B7. Al lado, en la columna D, escribe Precio en D1 y los cinco precios debajo, de D2 a D6.
2. En E1 escribe `=B7`. Sale 180: es la ganancia de ahora. No escribas el número a mano, porque Excel necesita la fórmula. Las celdas de debajo se quedan vacías:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B7'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['Precio', '180']
    - ['8', '']
    - ['9', '']
    - ['10', '']
    - ['11', '']
    - ['12', '']
  desde: D1
  pestana: Puesto
  mostrar: D1:E6
  seleccionar: E1
descripcion: Las columnas D y E de la hoja Puesto. D1 dice Precio y E1 vale 180, con la fórmula =B7. En D2 a D6 están los precios 8, 9, 10, 11 y 12. Las celdas E2 a E6 están vacías.
```

3. Selecciona de D1 a E6 (D1:E6), con la lista, la fórmula y las celdas vacías.
4. En la pestaña Datos (Data), pulsa Análisis de hipótesis (What-If Analysis) y elige Tabla de datos:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']
  boton: 'Análisis de hipótesis ▾'
  lista: ['Administrador de escenarios…', 'Buscar objetivo…', 'Tabla de datos…']
elegir: {cinta: 'Datos', lista: 'Tabla de datos…'}
descripcion: La pestaña Datos con el botón Análisis de hipótesis abierto. En su lista está elegido Tabla de datos.
```

5. El cuadro tiene dos campos. Tus precios están en una columna, así que rellena el segundo, Celda de entrada (columna) (Column input cell). Escribe B1, porque ahí va el precio en tu hoja. Deja el otro vacío y pulsa Aceptar (OK):

```interfaz
app: excel-tabla-de-datos
resaltar: celda-de-entrada-columna
valores:
  celda-de-entrada-columna: 'B1'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Tabla de datos. La celda de entrada de la fila está vacía. En la celda de entrada de la columna está escrito B1.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: 'Precio'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['Precio', '180']
    - ['8', '80']
    - ['9', '130']
    - ['10', '180']
    - ['11', '230']
    - ['12', '280']
  desde: D1
  pestana: Puesto
  mostrar: D1:E6
  seleccionar: D1
descripcion: La tabla rellena. Con precio 8 la ganancia es 80. Con 9, 130. Con 10, 180. Con 11, 230. Con 12, 280.
```

Cada vez que subes el precio en 1, ganas 50 más: 1 por cada una de las 50 tazas. En B1 sigue habiendo un 10.

Las celdas E2 a E6 siguen unidas a la hoja. Si cambia el alquiler, se recalculan solas y te ahorras las otras cinco vueltas.

Fíjate en lo que supone esta tabla: que venderás 50 tazas con cualquier precio.

## Comprueba

Imagina, sin tocar la hoja, que escribes 60 en B2, las tazas vendidas. ¿Qué ganancia saldrá al lado del precio 12?

### Respuesta

Saldrá 360. Con el precio 12 cobras 720 (12 × 60) y gastas 360 (4 × 60 + 120). Los otros cuatro resultados también cambiarían.

## Error frecuente

Escribir B1 en el campo de la fila. En lugar de ganancias, sale otra vez la lista de precios:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B7'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['Precio', '180']
    - ['8', '8']
    - ['9', '9']
    - ['10', '10']
    - ['11', '11']
    - ['12', '12']
  desde: D1
  pestana: Puesto
  mostrar: D1:E6
  seleccionar: E1
descripcion: Las mismas celdas con un resultado equivocado. En E2 a E6 salen 8, 9, 10, 11 y 12, los mismos números que en D2 a D6.
```

La causa: con el campo de la fila, Excel busca la lista arriba y la fórmula, a la izquierda. A la izquierda están tus precios, así que los repite. Selecciona de E2 a E6, pulsa la tecla de suprimir (Supr) y repite desde el paso 3, esta vez con B1 en el campo de la columna.

## Nota

Los resultados se borran todos a la vez. Si intentas borrar uno solo, Excel avisa de que no se puede cambiar parte de una tabla de datos.

## Para recordar

Incluye siempre en la lista el valor que ya tienes en la hoja. Su resultado tiene que ser igual al de tu fórmula; si no lo es, la tabla está mal hecha.

## Ejercicio

En la hoja Clase cobras 15 por alumno (B1), esperas 12 alumnos (B2), los ingredientes cuestan 5 (B3) y el local, 90 (B4). La ganancia está en B5. Quieres ver qué ganas con 6, 9, 12 y 15 alumnos.

1. Escribes el nombre de la lista en D1 y los cuatro números de D2 a D5. ¿En qué celda va la fórmula y qué escribes?
2. ¿Qué rango seleccionas?
3. ¿Qué campo del cuadro rellenas, y con qué celda?
4. Calcula a mano los cuatro resultados. ¿Cuál tiene que ser igual a B5?

### Solución

1. En E1, `=B5`.
2. D1:E5.
3. Celda de entrada (columna), con B2, porque lo que cambia son los alumnos.
4. El de 12 alumnos, 30, porque 12 es lo que hay en B2. Cada alumno deja 10 y hay que pagar 90:

```datos
tablas:
  - nombre: 'la clase de cocina'
    columnas: ['alumnos', 'ganancia']
    filas: [[6, -30], [9, 0], [12, 30], [15, 60]]
    resaltar: {filas: [3]}
descripcion: Con 6 alumnos la ganancia es -30. Con 9, 0. Con 12, resaltada, 30. Con 15, 60.
```
