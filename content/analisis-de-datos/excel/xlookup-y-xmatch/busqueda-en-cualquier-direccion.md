---
titulo: Búsqueda en cualquier dirección
orden: 20
busqueda: [buscar izquierda, lookup inverso]
ensena: busqueda-inversa
terminos: [búsqueda inversa, consulta hacia la izquierda]
referencia: https://support.microsoft.com/es-es/excel/functions/xlookup-function
---

## Qué aprenderás

A usar XLOOKUP para leer una columna a la izquierda del dato conocido.

## Para qué sirve

Tu proveedor te pide el código de Cable. En el catálogo viene primero el código y después el nombre. Quieres conservar ese orden.

## Idea intuitiva

Piensa en el índice de un libro. Si reconoces el título, puedes mirar hacia el margen izquierdo y leer su número.

```datos
tablas:
  - nombre: Products
    fuente: excel-ventas@1/Products
    columnas: [product_id, product_name, price]
    filas: [[P1, Mouse, '100'], [P2, Monitor, '300'], [P3, Cable, '50']]
    resaltar: {filas: [3]}
descripcion: La columna central product_name contiene los nombres y la izquierda product_id los códigos. La última, price, indica el precio. Para Cable la fila resaltada muestra P3 a la izquierda y 50 a la derecha. Mouse es ratón y Monitor es pantalla.
```

## Definición precisa

En una búsqueda inversa con XLOOKUP el rango de búsqueda está a la derecha del que contiene los resultados. Lo que importa es que cada posición de un rango corresponda al mismo producto en el otro.

## Ejemplo [1] · Encontrar un código a la izquierda del nombre

1. En Products, la tabla tProducts guarda el nombre en product_name y el código en product_id. Identifica la referencia estructurada de cada columna.

2. En A1011 de Scratch escribe Cable entre comillas y después las columnas de nombre y código en ese orden. Pulsa Entrar y selecciona A1011.

```excel probar
=XLOOKUP("Cable",tProducts[product_name],tProducts[product_id])
```

### Resultado

```text
P3
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=XLOOKUP("Cable",tProducts[product_name],tProducts[product_id])'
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
    - [P3, '']
    - ['', '']
  desde: A1011
  pestana: Scratch
  mostrar: A1011:B1012
  seleccionar: A1011
descripcion: En Scratch, tras pulsar Entrar, A1011 muestra P3. Con A1011 seleccionada, la barra de fórmulas muestra =XLOOKUP("Cable",tProducts[product_name],tProducts[product_id]).
```

Cable ocupa el tercer lugar de los nombres. XLOOKUP toma la tercera posición de los códigos y devuelve P3.

## Comprueba

¿Qué ocurre si cambias solo la columna de resultado por price (precio)?

### Respuesta

La fila sigue siendo la de Cable. Se devuelve el precio 50, que está a la derecha del nombre.

## Error frecuente

Si repites la columna de nombres como resultado, la fórmula devuelve Cable y no el código. Usa product_id como tercer argumento.

## Para recordar

El orden de las referencias lo decide el recorrido que necesitas hacer, aunque vayas hacia la izquierda.

## Ejercicio

Busca el código del producto Monitor sin cambiar la hoja.

### Solución

`=XLOOKUP("Monitor",tProducts[product_name],tProducts[product_id])` da P2. El segundo nombre coincide con la segunda clave.
