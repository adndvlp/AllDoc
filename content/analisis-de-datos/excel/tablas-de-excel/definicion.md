---
titulo: Tablas de Excel
orden: 10
ensena: tabla-de-excel
terminos: [tabla de Excel, tablas de Excel]
referencia: https://support.microsoft.com/es-es/office/informaci%C3%B3n-general-sobre-las-tablas-de-excel-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c
busqueda: [Excel Table, Ctrl+T, tabla]
---

## Qué aprenderás

A convertir los datos de una hoja en una tabla de Excel con nombre.

## Para qué sirve

Para Excel, Sales es por ahora un rango de celdas más: no sabe dónde acaban sus datos ni cómo se llaman. Una tabla le da un nombre, encabezados con filtro y un tamaño que crece con los datos.

## Idea intuitiva

Un rango es una lista escrita en un papel. Una tabla es esa lista dentro de una carpeta con etiqueta: la carpeta se llama tSales y cada columna tiene su nombre.

```diagrama
tipo: contenedor
nodos:
  - {id: carpeta, rotulo: tSales · la tabla}
  - {id: encabezados, rotulo: encabezados con filtro, dentro: carpeta}
  - {id: filas, rotulo: 8 filas de datos, dentro: carpeta}
descripcion: La tabla tSales es como una carpeta con etiqueta. Dentro guarda la fila de encabezados, con su botón de filtro, y las 8 filas de datos.
```

## Definición precisa

Según la ayuda de Excel, una **tabla de Excel** tiene de forma predeterminada una fila de encabezado con botones de filtro y filas con bandas, en dos tonos, para leer mejor los datos. Se crea con Ctrl+T (o con Insertar > Tabla). Al hacer clic dentro aparece la pestaña Diseño de tabla, donde se le pone nombre.

## Ejemplo [1] · Crear tabla

1. En Sales, haz clic en cualquier celda de los datos, como A1.
2. Pulsa Ctrl+T. Se abre el cuadro Crear tabla:

```interfaz
app: excel-crear-tabla
resaltar: [rango, encabezados]
valores:
  barra-de-titulo: Crear tabla
  rango: '=$A$1:$I$9'
  botones: [Aceptar, Cancelar]
descripcion: El cuadro Crear tabla propone el rango =$A$1:$I$9, resaltado, y tiene marcada la casilla La tabla tiene encabezados, también resaltada. Abajo están los botones Aceptar y Cancelar.
```

3. Comprueba el rango y la casilla, y pulsa Aceptar.
4. En la pestaña Diseño de tabla, escribe tSales en Nombre de tabla y pulsa Entrar:

```interfaz
app: excel-diseno-de-tabla
resaltar: nombre-de-tabla
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos, Diseño de tabla]
  nombre-de-tabla: tSales
elegir: {cinta: Diseño de tabla}
descripcion: La pestaña Diseño de tabla está elegida en la cinta. En el cuadro Nombre de tabla, resaltado, está escrito tSales, listo para pulsar Entrar.
```

5. Haz lo mismo en Customers, Products, Targets y Leads, con los nombres tCustomers, tProducts, tTargets y tLeads. Las fichas siguientes los usan.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '200'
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
  pestana: Sales
  mostrar: H1:I9
  seleccionar: I2
  tabla: A1:I9
descripcion: Excel en la hoja Sales después de crear la tabla. La tabla ocupa A1:I9, y se ven sus dos últimas columnas. Los encabezados channel y amount llevan su botón de filtro, y las filas 2 a 9 alternan dos tonos. I2, seleccionada, se ve $200.00 por su formato Moneda.
```

Los datos no cambian. Ahora llevan botones de filtro y bandas, y la tabla tiene nombre.

## Comprueba

¿Cuántas filas de datos y cuántas columnas tiene tSales?

### Respuesta

8 filas de datos y 9 columnas, de A a I. La fila 1 no son datos: son los encabezados.

## Error frecuente

Desmarcar La tabla tiene encabezados. Excel añade encima una fila nueva (Columna1, Columna2…) y order_id pasa a ser un dato más.

## Para recordar

Pintar un rango de colores no lo convierte en tabla: la tabla tiene nombre.

Ctrl+T crea la tabla; Diseño de tabla la nombra.

## Ejercicio

Al crear la tabla de Targets, ¿qué rango propone el cuadro Crear tabla y qué nombre le pones?

### Solución

`=$A$1:$C$3`: tres columnas y dos meses, más la fila de encabezados. El nombre es tTargets.
