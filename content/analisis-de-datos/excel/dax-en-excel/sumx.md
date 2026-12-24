---
titulo: SUMX
orden: 40
busqueda: [iterador, SUMX, sumar un producto fila por fila, sumar una multiplicación, AVERAGEX]
ensena: sumx
terminos: [SUMX, iterador, iteradores]
requiere: [analisis-de-datos/excel/dax-en-excel/contexto-de-fila, analisis-de-datos/excel/dax-en-excel/medidas-y-contexto-de-filtro]
referencia: https://learn.microsoft.com/es-es/dax/sumx-function-dax
---

## Qué aprenderás

A hacer una cuenta en cada fila de una tabla y sumar los resultados con una sola medida.

## Para qué sirve

Una lista de pedidos dice cuántas unidades se piden y a qué precio, pero no el importe. Quieres el importe total. Puedes añadir una columna calculada del modelo y sumarla. Pero entonces guardas miles de números que nadie va a mirar, solo para obtener uno.

## Idea intuitiva

SUMX hace la cuenta línea por línea y al final suma.

Es lo que hace quien cobra en una tienda: en cada línea multiplica la cantidad por el precio, lo apunta y, al terminar, suma lo apuntado.

```datos
tablas:
  - nombre: 'la cuenta de la tienda'
    columnas: ['producto', 'cantidad', 'precio', 'línea']
    filas: [['pan', 2, 3, 6], ['leche', 4, 2, 8], ['queso', 1, 9, 9], ['total', null, null, 23]]
    resaltar: {columnas: [línea]}
descripcion: Pan, 2 por 3, 6. Leche, 4 por 2, 8. Queso, 1 por 9, 9. El total es 23, la suma de las tres líneas. La columna línea está resaltada.
```

## Definición precisa

**SUMX** recorre una tabla fila por fila, hace una cuenta en cada fila y suma los resultados. Lleva dos argumentos:

```dax
SUMX(tabla, cuenta de cada fila)
```

- La tabla que recorre es la que deja el contexto de filtro. En la celda de Online, solo los pedidos por internet.
- Dentro del segundo argumento sí hay contexto de fila: el nombre de una columna da el valor de esa fila.

Las funciones que trabajan así se llaman **iteradores** (iterators). Muchas terminan en X, como la que calcula un promedio de la misma manera (AVERAGEX).

## Ejemplo [1] · Sumar importes calculados

La columna amount (importe) de tSales ya trae el resultado, así que servirá para comprobar la cuenta.

1. En modelo.xlsx, crea esta medida en la tabla tSales, como en la ficha «Medida de DAX». En el cuadro Medida, lo que va antes de `:=` se escribe en el campo del nombre, y lo de después, en Fórmula, detrás del signo igual. quantity es la cantidad y unit_price, el precio de cada unidad:

```dax
Importe calculado := SUMX(tSales, tSales[quantity] * tSales[unit_price])
```

- El primer argumento, tSales, es la tabla que recorre.
- El segundo multiplica cantidad y precio. Es la cuenta que hace en cada fila.

2. En la hoja Canales, haz clic en la tabla dinámica. En el panel, dentro de tSales, marca Importe calculado si no está marcada.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '700'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Importe total', 'Importe calculado']
    - ['Online', '1400', '1400']
    - ['Store', '700', '700']
    - ['Total general', '2100', '2100']
  desde: A3
  pestana: Canales
  mostrar: A3:C6
  seleccionar: C5
  dinamica: A3:C6
descripcion: La hoja Canales con dos medidas iguales. Online, 1400 y 1400. Store, 700 y 700. Total general, 2100 y 2100.
```

En la celda de Store, SUMX recorre los tres pedidos de la tienda:

```datos
tablas:
  - nombre: 'la celda de Store'
    columnas: ['pedido', 'cantidad', 'precio', 'línea']
    filas: [[102, 1, 300, 300], [105, 2, 50, 100], [107, 1, 300, 300], ['suma', null, null, 700]]
    resaltar: {columnas: [línea]}
descripcion: Pedido 102, 1 por 300, 300. Pedido 105, 2 por 50, 100. Pedido 107, 1 por 300, 300. La suma es 700. La columna línea está resaltada.
```

Los 300, 100 y 300 no quedan guardados en ningún sitio. SUMX los calcula, los suma y solo deja el 700.

Las dos medidas coinciden en todas las filas. Quita la marca de Importe calculado para que el resumen no repita columnas y guarda el libro. La medida sigue en el modelo.

## Comprueba

Enviar cada unidad cuesta 20. ¿Qué da esta medida en la fila de Store?

```dax
Envío := SUMX(tSales, tSales[quantity] * 20)
```

### Respuesta

Da 80. Los pedidos de la tienda tienen 1, 2 y 1 unidades. Fila por fila son 20, 40 y 20, que suman 80.

## Error frecuente

Sumar primero y multiplicar después:

```dax
Importe := SUM(tSales[quantity]) * SUM(tSales[unit_price])
```

```datos
tablas:
  - nombre: 'sumar y luego multiplicar'
    columnas: ['paso', 'resultado']
    filas: [['suma de quantity', 17], ['suma de unit_price', 1250], ['17 × 1250', 21250]]
    resaltar: {filas: [3]}
descripcion: La suma de quantity es 17. La suma de unit_price es 1250. 17 por 1250 son 21250, resaltado.
```

Sale 21250 en lugar de 2100. Multiplica todas las unidades por todos los precios, como si cada unidad costara los ocho precios juntos. La multiplicación tiene que ir dentro de SUMX, antes de sumar.

## Para recordar

Si el orden correcto es «multiplicar en cada línea y luego sumar», necesitas la X.

## Ejercicio

Una imprenta tiene la tabla tTrabajos en su modelo:

```datos
tablas:
  - nombre: 'tTrabajos'
    columnas: ['cliente', 'hojas', 'precio_hoja']
    filas: [['bar', 100, 2], ['bar', 10, 5], ['escuela', 50, 3]]
descripcion: Tres trabajos. Bar, 100 hojas a 2. Bar, 10 hojas a 5. Escuela, 50 hojas a 3.
```

```datos
tablas:
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Cobro', 'el importe total']]
descripcion: La medida se llama Cobro y da el importe total.
```

1. Escribe la medida.
2. ¿Qué da para el bar, para la escuela y en el total?
3. ¿Qué daría multiplicar las dos sumas en el total?

### Solución

1. `Cobro := SUMX(tTrabajos, tTrabajos[hojas] * tTrabajos[precio_hoja])`
2. bar, 250: 200 + 50. escuela, 150. Total, 400.
3. 1600: 160 hojas por 10, la suma de los tres precios. No es lo que se cobra.
