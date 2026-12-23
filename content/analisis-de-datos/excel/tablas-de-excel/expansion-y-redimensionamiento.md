---
titulo: Expansión y redimensionamiento
orden: 50
ensena: tamano-de-tabla
terminos: [controlador de tamaño, cambiar tamaño de tabla]
referencia: https://support.microsoft.com/es-es/office/cambiar-el-tama%C3%B1o-de-una-tabla-agregando-o-quitando-filas-y-columnas-e65ae4bb-e44b-43f4-ad8b-7d68784f1165
busqueda: [resize table, autoexpand]
---

## Qué aprenderás

A añadir filas a una tabla de Excel y a cambiar su tamaño.

## Para qué sirve

Llega el pedido 109, de 900. Si la tabla no lo incluye, la referencia estructurada `tSales[amount]` no lo ve y los cálculos se quedan cortos.

## Idea intuitiva

La tabla es una lista con elástico: crece sola si escribes justo debajo o justo al lado.

```datos
tablas:
  - nombre: antes del pedido 109
    columnas: [fórmula, resultado]
    filas: [['=MAX(tSales[amount])', '600'], ['=MAX(Sales!I2:I9)', '600']]
  - nombre: después del pedido 109
    columnas: [fórmula, resultado]
    filas: [['=MAX(tSales[amount])', '900'], ['=MAX(Sales!I2:I9)', '600']]
    resaltar: {filas: [1]}
descripcion: Antes del pedido 109, las dos fórmulas dan 600. Después, la de la tabla da 900, resaltado, y la del rango fijo sigue en 600.
```

## Definición precisa

Según la ayuda de Excel, si empiezas a escribir en la fila justo debajo de la última, la tabla se expande para incluirla; lo mismo a la derecha. Para cambiar el tamaño a mano, usa Cambiar tamaño de tabla o arrastra el **controlador de tamaño**, la marca de la esquina inferior derecha de la tabla.

```interfaz
app: excel-diseno-de-tabla
resaltar: [cambiar-tamano, opciones]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos, Diseño de tabla]
  nombre-de-tabla: tSales
elegir: {cinta: Diseño de tabla}
descripcion: La pestaña Diseño de tabla está elegida y el nombre de tabla es tSales. El botón Cambiar tamaño de tabla, resaltado, está debajo del nombre, y en las opciones de estilo Fila de totales está sin marcar.
```

## Ejemplo [1] · Añadir pedido

1. Si tSales tiene la fila de totales, quita su marca en Diseño de tabla.
2. En A10 de Sales, escribe el pedido 109: 109, 2026-02-16, C5, P2, 3, 300, completed, Store, 900. Pasa de celda con la tecla de tabulación (Tab), y tras el 900 pulsa Entrar: la tabulación en la última celda añadiría otra fila a la tabla.
3. En Scratch, escribe `=MAX(tSales[amount])` en A91 y `=MAX(Sales!I2:I9)` en A92.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '900'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [order_id, order_date, customer_id, product_id, quantity, unit_price, status, channel, amount]
    - ['101', '2026-01-05', C1, P1, '2', '100', completed, Online, '$200.00']
    - ['102', '2026-01-10', C2, P2, '1', '300', completed, Store, '300']
    - ['103', '2026-01-20', C1, P2, '2', '300', cancelled, Online, '600']
    - ['104', '2026-02-02', C3, P1, '3', '100', completed, Online, '300']
    - ['105', '2026-02-05', C2, P3, '2', '50', completed, Store, '100']
    - ['106', '2026-02-05', C1, P3, '4', '50', completed, Online, '200']
    - ['107', '2026-02-10', C4, P2, '1', '300', pending, Store, '300']
    - ['108', '2026-02-15', C3, P3, '2', '50', completed, Online, '100']
    - ['109', '2026-02-16', C5, P2, '3', '300', completed, Store, '900']
  pestana: Sales
  mostrar: H1:I10
  seleccionar: I10
  tabla: A1:I10
descripcion: Excel en la hoja Sales después de pulsar Entrar tras el 900. La tabla ocupa ahora A1:I10, y se ven sus columnas H e I. La fila 10, con el pedido 109, ya tiene el tono de la tabla. I10, seleccionada, muestra 900.
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAX(tSales[amount])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['900', '']
    - ['600', '']
  pestana: Scratch
  mostrar: A91:B92
  seleccionar: A91
descripcion: Excel en la hoja Scratch. A91, seleccionada, muestra 900, y la barra de fórmulas, resaltada, muestra =MAX(tSales[amount]). A92 muestra 600.
```

A91 toma el 900 de la fila nueva. A92 sigue dando 600 porque `Sales!I2:I9` acaba en la fila 9. Con el formato de número de I2 verás $900.00 y $600.00.

Al terminar, borra el pedido 109: haz clic derecho en el número de fila 10, a la izquierda, y elimina la fila (Eliminar).

## Comprueba

Sin hacerlo: para sacar el pedido 109 de la tabla sin borrarlo, pulsarías Cambiar tamaño de tabla. Se abre un cuadro con el rango actual, =$A$1:$I$10, como el de Crear tabla. ¿Qué rango escribes?

### Respuesta

`=$A$1:$I$9`: la tabla vuelve a acabar en la fila 9, y la fila 10 queda fuera.

## Error frecuente

Dejar una fila vacía antes del pedido nuevo. Si lo escribes en la fila 11, la tabla no crece y tSales no lo ve.

## Para recordar

Escribe pegado a la tabla: debajo o al lado.

Comprueba que los pedidos nuevos quedan dentro.

## Ejercicio

Sin escribirlo: si en lugar del 109, la fila 10 de la tabla tuviera un pedido de 50, ¿qué darían `=MIN(tSales[amount])` y `=MIN(Sales!I2:I9)`?

### Solución

50 y 100: la tabla incluye la fila 10; el rango fijo, no.
