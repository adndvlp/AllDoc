---
titulo: Transponer
orden: 30
ensena: transponer
terminos: [Transponer]
referencia: https://support.microsoft.com/es-es/office/transponer-girar-datos-de-filas-a-columnas-o-viceversa-3419f2e3-beab-4318-aae5-d0f862209744
busqueda: [transpose, transponer, girar datos, filas a columnas]
---

## Qué aprenderás

A girar un rango: lo que va en una fila pasa a una columna, y al revés.

## Para qué sirve

Los encabezados de Sales van en una fila: order_id, order_date, customer_id… Quieres anotarlos en Scratch uno debajo de otro, para escribir al lado qué significa cada uno.

## Idea intuitiva

Transponer es girar la tabla: la primera fila pasa a ser la primera columna.

```datos
tablas:
  - nombre: fila 1 de Sales
    columnas: [A, B, C]
    filas: [[order_id, order_date, customer_id]]
  - nombre: columna G de Scratch
    columnas: [G]
    filas: [[order_id], [order_date], [customer_id]]
operacion: pegar con Transponer
descripcion: Tres encabezados en una fila, en A1, B1 y C1. Después de pegar con Transponer en G1 quedan en una columna, en G1, G2 y G3.
```

## Definición precisa

Según la ayuda de Excel, **Transponer** (Transpose) pega en columnas los datos que estaban en filas, y al revés. La copia es nueva: si borras el original, sigue igual.

## Ejemplo [1] · Convertir encabezados en lista

1. En Sales, selecciona A1:C1 y pulsa Ctrl+C.
2. En Scratch, haz clic en G1.
3. En Inicio, pulsa la flecha ▾ de Pegar. Pasa el ratón por sus iconos hasta leer Transponer y haz clic; la maqueta escribe los nombres.

```interfaz
app: excel-menu
resaltar: [boton, lista]
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Pegar ▾
  lista: [Pegar, Valores, Transponer, …, Pegado especial…]
elegir:
  cinta: Inicio
  lista: Transponer
descripcion: La pestaña Inicio elegida. Debajo, el botón Pegar con su lista abierta, con el nombre de cada icono, y Transponer elegido.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: order_id
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', order_id, '']
    - ['', '', '', '', '', '', order_date, '']
    - ['', '', '', '', '', '', customer_id, '']
  pestana: Scratch
  mostrar: G1:H3
  seleccionar: G1:G3
descripcion: Excel en la hoja Scratch. G1:G3, seleccionadas, muestran order_id, order_date y customer_id, uno debajo de otro.
```

Los tres encabezados quedan en G1:G3, y la columna H queda libre para tus notas.

## Comprueba

Transpones un rango de 2 filas y 5 columnas. ¿Cuántas filas y columnas ocupa la copia?

### Respuesta

5 filas y 2 columnas: cada fila pasa a ser una columna.

## Error frecuente

Pegar transpuesto sobre celdas con datos. La copia escribe encima de lo que haya. Elige un sitio con espacio libre.

## Para recordar

Transponer cambia filas por columnas.

Es una opción de pegar, como Valores.

## Ejercicio

Los cuatro encabezados de Products están en A1:D1: product_id, product_name, category y price. Los quieres en una columna de Scratch, empezando en I1. ¿Qué copias y qué celdas ocupa el resultado?

### Solución

Copia A1:D1 de Products, haz clic en I1 de Scratch y pega con Transponer. Ocupa I1:I4.
