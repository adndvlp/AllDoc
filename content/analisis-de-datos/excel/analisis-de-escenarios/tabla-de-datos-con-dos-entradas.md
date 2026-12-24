---
titulo: Tabla de datos con dos entradas
orden: 45
busqueda: [two-variable data table, tabla de dos variables, tabla de doble entrada, sensibilidad, cruzar dos supuestos]
ensena: tabla-de-datos-con-dos-entradas
terminos: [tabla de datos con dos entradas, tablas de datos con dos entradas]
requiere: [analisis-de-datos/excel/analisis-de-escenarios/data-tables]
referencia: https://support.microsoft.com/es-es/excel/calculate-multiple-results-by-using-a-data-table
---

## Qué aprenderás

A ver el resultado de todas las combinaciones de dos supuestos.

## Para qué sirve

Si subes el precio de las tazas, es normal que vendas menos. Mover solo el precio no te sirve para decidir. Quieres ver cada precio con cada número de tazas.

## Idea intuitiva

En la agencia de envíos hay un cartel en la pared. A la izquierda está el peso y arriba, el destino. Pones un dedo en tu peso, otro en tu destino, y donde se cruzan está el precio.

```datos
tablas:
  - nombre: 'lo que cuesta un envío'
    columnas: ['peso', 'cerca', 'lejos']
    filas: [['1 kilo', 5, 9], ['5 kilos', 8, 15], ['10 kilos', 12, 24]]
    resaltar: {celdas: [[2, lejos]]}
descripcion: 'El cartel de una agencia de envíos. 1 kilo: 5 cerca y 9 lejos. 5 kilos: 8 cerca y 15 lejos, resaltado. 10 kilos: 12 cerca y 24 lejos.'
```

Enviar 5 kilos lejos cuesta 15.

## Definición precisa

Una **tabla de datos con dos entradas** (two-variable data table) prueba dos listas a la vez y escribe un resultado donde se cruzan. La ayuda de Excel la llama tabla de datos de dos variables. Se prepara así:

- Una lista en la columna de la izquierda y otra en la fila de arriba.
- La fórmula del resultado, en la esquina donde se juntan las dos listas.
- Dos celdas de entrada, una por lista. Celda de entrada (fila) (Row input cell) es la celda de la hoja para los valores de la fila de arriba. Celda de entrada (columna) (Column input cell) es la celda para los de la izquierda.

## Ejemplo [1] · Precio y tazas a la vez

1. Abre feria.xlsx en la hoja Puesto, con el precio en 10 (B1), las tazas en 50 (B2) y la ganancia en B7. Trabaja más abajo, donde hay sitio.
2. En D10, D11 y D12 escribe los precios: 8, 10 y 12. En E9, F9 y G9 escribe las tazas: 30, 50 y 70.
3. En la esquina, D9, escribe `=B7`. Sale 180:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B7'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['180', '30', '50', '70']
    - ['8', '', '', '']
    - ['10', '', '', '']
    - ['12', '', '', '']
  desde: D9
  pestana: Puesto
  mostrar: D9:G12
  seleccionar: D9
descripcion: Las filas 9 a 12 de la hoja Puesto. D9 vale 180 y su fórmula es =B7. A su derecha, en la fila 9, están 30, 50 y 70. Debajo, en la columna D, están 8, 10 y 12. El resto está vacío.
```

4. Selecciona de D9 a G12. En la pestaña Datos (Data), pulsa Análisis de hipótesis (What-If Analysis) y elige Tabla de datos (Data Table).
5. Rellena los dos campos y pulsa Aceptar (OK). Arriba están las tazas, así que en la fila va B2. A la izquierda están los precios, así que en la columna va B1:

```interfaz
app: excel-tabla-de-datos
resaltar: [celda-de-entrada-fila, celda-de-entrada-columna]
valores:
  celda-de-entrada-fila: 'B2'
  celda-de-entrada-columna: 'B1'
  botones: ['Aceptar', 'Cancelar']
descripcion: 'El cuadro Tabla de datos con los dos campos rellenos. Celda de entrada de la fila: B2. Celda de entrada de la columna: B1.'
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B7'
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['180', '30', '50', '70']
    - ['8', '0', '80', '160']
    - ['10', '60', '180', '300']
    - ['12', '120', '280', '440']
  desde: D9
  pestana: Puesto
  mostrar: D9:G12
  seleccionar: D9
descripcion: 'La tabla rellena. Con precio 8: 0 con 30 tazas, 80 con 50 y 160 con 70. Con precio 10: 60, 180 y 300. Con precio 12: 120, 280 y 440.'
```

Para leerla, busca el precio a la izquierda y las tazas arriba. A 12, vendiendo 30, ganas 120. A 8, vendiendo las mismas 30, no ganas nada: todo se va en pagar las tazas y el alquiler.

## Comprueba

Crees que a 8 venderías 70 tazas; a 10, 50, y a 12, solo 30. Usa la tabla: ¿con qué precio ganas más?

### Respuesta

Con 10. A 8 y con 70 tazas ganas 160; a 10 y con 50, 180; a 12 y con 30, 120. El precio más alto no es el mejor si espanta a los clientes, y el más bajo tampoco.

## Error frecuente

Cambiar de sitio las dos celdas: B1 en el campo de la fila y B2 en el de la columna. La tabla se llena igual y nada parece mal, pero donde se cruzan 10 y 50 sale 340.

La causa: Excel ha usado los precios como si fueran tazas y las tazas como si fueran precios. Se descubre con una sola celda: la de 10 y 50 tiene que decir 180, como B7. Selecciona de E10 a G12, pulsa la tecla de suprimir (Supr) y repite desde el paso 4.

## Para recordar

Elige listas cortas. Con tres o cinco valores por lado, la tabla se entiende de un vistazo; con veinte, nadie la lee.

## Ejercicio

En la hoja Clase cobras 15 por alumno (B1), esperas 12 (B2), los ingredientes cuestan 5 por alumno (B3) y el local, 90 (B4). La ganancia está en B5. Quieres cruzar dos precios, 15 y 20, con 6, 9 y 12 alumnos.

1. Pones los precios a la izquierda, en D10 y D11, y los alumnos arriba, de E9 a G9. ¿Qué escribes en D9?
2. ¿Qué celda va en cada campo del cuadro?
3. Calcula a mano las seis ganancias.
4. Si cobras 20, ¿con cuántos alumnos ya no pierdes?

### Solución

1. `=B5`.
2. Celda de entrada (fila): B2, los alumnos. Celda de entrada (columna): B1, el precio.
3. Con el precio de 15, cada alumno deja 10; con el de 20, deja 15. A eso se le restan los 90 del local:

```datos
tablas:
  - nombre: 'ganancia de la clase'
    columnas: ['precio', '6', '9', '12']
    filas: [[15, -30, 0, 30], [20, 0, 45, 90]]
descripcion: 'Las seis ganancias. Con precio 15: -30 con 6 alumnos, 0 con 9 y 30 con 12. Con precio 20: 0 con 6 alumnos, 45 con 9 y 90 con 12.'
```

4. Con 6: la ganancia es 0.
