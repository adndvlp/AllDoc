---
titulo: INDEX
orden: 60
busqueda: [INDICE, index]
ensena: funcion-index
terminos: [INDEX, INDICE]
referencia: https://support.microsoft.com/es-es/excel/functions/index-function
---

## Qué aprenderás

A recuperar el contenido de una celda cuando conoces su lugar en una lista.

## Para qué sirve

Te piden imprimir el segundo producto y no recuerdas su nombre. Solo tienes el orden en que aparecen en el catálogo.

## Idea intuitiva

Imagina tres cajones numerados. Eliges el número y lees lo que hay dentro.

```datos
tablas:
  - nombre: Products
    fuente: excel-ventas@1/Products
    columnas: [product_id, product_name]
    filas: [[P1, Mouse], [P2, Monitor], [P3, Cable]]
    resaltar: {filas: [2]}
descripcion: En Products, product_id indica el código y product_name el nombre. Primero figura Mouse, ratón. La segunda fila resaltada dice Monitor, pantalla. La última dice Cable.
```

## Definición precisa

INDEX (INDICE) recibe un rango y una posición de fila contada desde 1. Si el rango tiene varias columnas puedes indicar además la posición de columna. Devuelve el valor que ocupa esas posiciones.

## Ejemplo [1] · Obtener el segundo nombre del catálogo

1. En Products revisa los nombres de B2 a B4. La lista empieza por Mouse, ratón.

2. En A921 de Scratch escribe el rango de nombres y un 2 como segundo argumento. Pulsa Entrar y vuelve a seleccionar A921.

```excel probar
=INDEX(Products!B2:B4,2)
```

### Resultado

```text
Monitor
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=INDEX(Products!B2:B4,2)'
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
    - [Monitor, '']
    - ['', '']
  desde: A921
  pestana: Scratch
  mostrar: A921:B922
  seleccionar: A921
descripcion: En Scratch, tras pulsar Entrar, A921 muestra Monitor. Con A921 seleccionada, la barra de fórmulas muestra =INDEX(Products!B2:B4,2).
```

La segunda celda de B2:B4 es B3. Su contenido es Monitor. La palabra que ves es el valor encontrado.

## Comprueba

Si amplías el rango a B1:B4 y mantienes el 2, ¿qué devuelve la fórmula?

### Respuesta

Mouse. El título de B1 pasa a ocupar el primer lugar y el primer producto queda en segundo lugar.

## Error frecuente

`=INDEX(Products!B2:B4,4)` produce `#REF!`, referencia inválida. El rango solo contiene tres lugares. Para leer el último usa 3.

## Para recordar

Cuenta dentro del rango que escribiste, aunque el número de fila de la hoja sea distinto.

## Ejercicio

Lee el último código de A2:A4 y el nombre que corresponde a esa misma posición en B2:B4.

### Solución

`=INDEX(Products!A2:A4,3)` devuelve P3 y `=INDEX(Products!B2:B4,3)` devuelve Cable. Los dos rangos empiezan en la misma fila.
