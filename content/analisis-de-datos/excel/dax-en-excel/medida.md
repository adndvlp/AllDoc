---
titulo: Medida de DAX
orden: 15
busqueda: [medida explícita, medida implícita, explicit measure, nueva medida, administrar medidas]
ensena: medida
terminos: [medida de DAX, Medida de DAX, medidas de DAX]
requiere: [analisis-de-datos/excel/dax-en-excel/definicion, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto]
referencia: https://support.microsoft.com/es-es/office/crear-una-medida-en-power-pivot-d3cc1495-b4e5-48e7-ba98-163022a71198
---

## Qué aprenderás

A poner tus propias cuentas en una tabla dinámica y a usar unas dentro de otras.

## Para qué sirve

Mexico suma 1400 y Spain, 400. ¿Es que en Mexico se compran cosas más caras o solo que se compran más? Para saberlo necesitas el precio medio de cada unidad: el importe dividido entre las unidades.

Esa división hay que hacerla en cada país y también en el total. No quieres escribirla cuatro veces.

## Idea intuitiva

Una medida es una cuenta con nombre que Excel repite en cada fila del resumen. Como tiene nombre, puedes usarla para escribir otras cuentas.

En un recetario, la receta de la sopa dice «un litro de caldo». No explica cómo se hace: para eso está la receta del caldo. Si mejoras el caldo, mejora la sopa.

```diagrama
tipo: flujo
nodos:
  - {id: caldo, rotulo: 'receta del caldo'}
  - {id: fideos, rotulo: 'receta de los fideos'}
  - {id: sopa, rotulo: 'receta de la sopa'}
flechas:
  - [caldo, sopa]
  - [fideos, sopa]
descripcion: Dos recetas, la del caldo y la de los fideos, llevan con una flecha a la receta de la sopa, que usa las dos.
```

## Definición precisa

Una **medida de DAX** (measure), o medida a secas, es una fórmula de DAX con nombre, guardada en el modelo de datos.

- Se usa en el área Valores de una tabla dinámica. Excel la calcula de nuevo en cada fila del resumen, solo con los datos de ese grupo, y también en el total.
- Dentro de otra fórmula, se escribe su nombre entre corchetes: [Importe total]. Va sin tabla delante, y así se distingue de una columna, como tSales[amount].
- El nombre es solo suyo. No puede ser el de otra medida ni el de una columna de su tabla. Las mayúsculas no cuentan: Vasos y vasos son el mismo nombre.

## Ejemplo [1] · Precio medio por unidad

Necesitas la medida Importe total de la ficha «DAX en Excel».

1. Abre la hoja Países de modelo.xlsx y haz clic dentro de la tabla dinámica. En el panel Campos de tabla dinámica (PivotTable Fields), arrastra Clientes desde el área Valores (Values) hasta fuera del panel. La columna desaparece del resumen.
2. En el panel, abre tSales, la tabla de ventas. Las medidas llevan delante el signo fx. Marca el cuadrito de Importe total:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▾ tCustomers', '☐ name', '☑ country', '▸ tProducts', '▾ tSales', '☐ quantity', '☐ amount', '☑ fx Importe total']
  filas: 'country'
  valores: 'Importe total'
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tCustomers está marcado country. En tSales está marcada la medida Importe total, que lleva delante el signo fx. Abajo, Filas tiene country y Valores tiene Importe total.
```

La figura muestra solo algunas columnas de cada tabla.

3. En la pestaña Power Pivot de la cinta, pulsa Medidas (Measures) y elige Nueva medida:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Power Pivot']
  boton: 'Medidas ▾'
  lista: ['Nueva medida…', 'Administrar medidas…']
elegir: {cinta: 'Power Pivot', lista: 'Nueva medida…'}
descripcion: La pestaña Power Pivot elegida en la cinta. Debajo, resaltada, la lista del botón Medidas, con Nueva medida elegida. La otra opción es Administrar medidas.
```

4. En el cuadro Medida (Measure), elige la tabla tSales. Borra el nombre que haya y escribe Unidades. En Fórmula, detrás del signo igual, suma la columna quantity (cantidad). Pulsa Comprobar fórmula (Check Formula) y después Aceptar (OK):

```interfaz
app: excel-medida
resaltar: [nombre, formula]
valores:
  tabla: 'tSales'
  nombre: 'Unidades'
  comprobar: 'Comprobar fórmula'
  formula: '=SUM(tSales[quantity])'
  mensaje: 'No hay errores en la fórmula.'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Medida. El nombre de tabla es tSales y el nombre de medida, resaltado, Unidades. La fórmula, resaltada, es =SUM(tSales[quantity]). Un mensaje dice que no hay errores en la fórmula.
```

5. Crea otra medida de la misma manera. Se llama Precio medio y divide las dos anteriores. En Categoría (Category) elige Número (Number) y deja 2 decimales:

```interfaz
app: excel-medida
resaltar: [nombre, formula, categoria]
valores:
  tabla: 'tSales'
  nombre: 'Precio medio'
  comprobar: 'Comprobar fórmula'
  formula: '=[Importe total] / [Unidades]'
  categoria: ['General', 'Número', 'Moneda']
  botones: ['Aceptar', 'Cancelar']
elegir: {categoria: 'Número'}
descripcion: El cuadro Medida. El nombre de medida, resaltado, es Precio medio. La fórmula, resaltada, es =[Importe total] / [Unidades]. En Categoría, resaltada, está elegido Número.
```

6. En el panel, dentro de tSales, comprueba que Unidades y Precio medio están marcadas. Si no lo están, márcalas. En el área Columnas (Columns) aparece un campo llamado Valores (Values). Lo pone Excel cuando hay varias medidas: déjalo ahí.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '127.272727272727'
  pestanas: ['Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Importe total', 'Unidades', 'Precio medio']
    - ['Mexico', '1400', '11', '127.27']
    - ['Spain', '400', '5', '80.00']
    - ['(en blanco)', '300', '1', '300.00']
    - ['Total general', '2100', '17', '123.53']
  desde: A3
  pestana: Países
  mostrar: A3:D7
  seleccionar: D4
  dinamica: A3:D7
descripcion: La hoja Países con tres medidas. Mexico, importe 1400, 11 unidades y precio medio 127.27. Spain, 400, 5 y 80.00. (en blanco), 300, 1 y 300.00. Total general, 2100, 17 y 123.53.
```

- En Mexico se pidieron 11 unidades. 1400 entre 11 son 127.27 por unidad.
- En Spain, 400 entre 5 son 80. Así que en Mexico se pide más, y también más caro.
- El total es 2100 entre 17. No es la suma ni el promedio de las filas de encima: la medida ha dividido otra vez, con todos los pedidos.

Has escrito la división una sola vez. Guarda el libro.

Cada medida se puede escribir en dos sitios. En el área de cálculo de Power Pivot se escribe entera, con nombre y `:=`. En el cuadro Medida, el nombre va en su campo y la fórmula empieza por `=`. Usa el que prefieras. En las fichas siguientes las verás en la primera forma:

```dax
Unidades := SUM(tSales[quantity])
Precio medio := [Importe total] / [Unidades]
```

Para corregir una, pulsa Medidas > Administrar medidas (Manage Measures), elígela y pulsa el botón que la abre (Editar, Edit).

## Comprueba

Imagina, sin tocar la hoja, que cambias country por category (categoría), de tProducts. ¿Qué precio medio sale en cada categoría? ¿Y en el total?

```datos
tablas:
  - nombre: 'sumas por categoría'
    columnas: ['category', 'importe', 'unidades']
    filas: [['Accessories', 400, 8], ['Electronics', 1700, 9]]
descripcion: Accessories suma 400 y 8 unidades. Electronics suma 1700 y 9 unidades.
```

### Respuesta

Accessories, 50: 400 entre 8. Electronics, 188.89: 1700 entre 9. El total sigue en 123.53, porque los pedidos son los mismos. No has tenido que cambiar ninguna fórmula.

## Error frecuente

Escribir en la fórmula los números que ves en pantalla:

```dax
Precio medio := 2100 / 17
```

En el total acierta, pero repite lo mismo en todos los países. En la figura, la columna «números» es esa medida, y la columna «nombres», la que divide [Importe total] entre [Unidades]:

```datos
tablas:
  - nombre: 'Precio medio'
    columnas: ['país', 'números', 'nombres']
    filas: [['Mexico', '123.53', '127.27'], ['Spain', '123.53', '80.00'], ['(en blanco)', '123.53', '300.00']]
    resaltar: {columnas: [números]}
descripcion: Con los números escritos, la medida da 123.53 en Mexico, en Spain y en (en blanco). Con los nombres da 127.27, 80.00 y 300.00. La columna números está resaltada.
```

Los números escritos a mano no cambian de una fila a otra. [Importe total] y [Unidades] sí cambian: escribe esos nombres.

## Nota

Cuando pones en Valores una columna como amount (importe), Excel también crea una medida, y le pone el nombre él. Se llama medida implícita (implicit measure):

```datos
tablas:
  - nombre: 'dos medidas para sumar amount'
    columnas: ['medida', 'quién la crea']
    filas: [['Suma de amount', 'Excel'], ['Importe total', 'tú']]
descripcion: Suma de amount la crea Excel. Importe total la creas tú.
```

Dan lo mismo, pero la de Excel tiene la fórmula fija. Si quieres cambiarla o usarla con comodidad dentro de otra, escribe la tuya.

## Para recordar

Escribe primero las sumas y ponles nombre. Las divisiones se hacen después, con esos nombres.

## Ejercicio

Una heladería guarda sus ventas en la tabla tHelados de un modelo. Haces una tabla dinámica con dia en Filas.

```datos
tablas:
  - nombre: 'tHelados'
    columnas: ['dia', 'vasos', 'importe']
    filas: [['lunes', 4, 12], ['lunes', 6, 15], ['martes', 5, 20]]
descripcion: Tres ventas. Lunes, 4 vasos y 12 de importe. Lunes, 6 vasos y 15. Martes, 5 vasos y 20.
```

```datos
tablas:
  - nombre: 'las medidas que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Importes', 'suma de importe'], ['Vasos vendidos', 'suma de vasos'], ['Precio por vaso', 'una entre otra']]
descripcion: Tres medidas. Importes, la suma de importe. Vasos vendidos, la suma de vasos. Precio por vaso, una entre otra.
```

1. Escribe las tres medidas.
2. ¿Qué da la medida Precio por vaso el lunes, el martes y en el total?
3. Alguien dice que el total debería ser 3.35, el promedio de los dos días. ¿Por qué no lo es?

### Solución

1. Las tres medidas:

```dax
Importes := SUM(tHelados[importe])
Vasos vendidos := SUM(tHelados[vasos])
Precio por vaso := [Importes] / [Vasos vendidos]
```

2. lunes, 2.70: 27 entre 10. martes, 4: 20 entre 5. Total, 3.13: 47 entre 15.
3. Porque el lunes se vendieron 10 vasos y el martes, 5. La medida divide el importe entero entre todos los vasos, así que el lunes pesa más.
