---
titulo: INDEX y MATCH
orden: 70
busqueda: [INDICE COINCIDIR, buscar izquierda]
ensena: buscar-por-posicion
terminos: [INDEX y MATCH, búsqueda a la izquierda]
referencia: https://support.microsoft.com/es-es/excel/functions/index-function
---

## Qué aprenderás

A localizar un producto por su nombre y leer el código que está a su izquierda.

## Para qué sirve

Quieres pedir un monitor. Conoces el nombre, pero el formulario exige el código. La tabla pone el nombre después del código.

## Idea intuitiva

Imagina dos listas que mantienen el mismo orden. Si el monitor es el segundo nombre, busca el segundo elemento de la lista de códigos.

```datos
tablas:
  - nombre: Products
    fuente: excel-ventas@1/Products
    columnas: [product_id, product_name]
    filas: [[P1, Mouse], [P2, Monitor], [P3, Cable]]
    resaltar: {filas: [2]}
descripcion: En Products la columna product_id guarda códigos y product_name guarda nombres. La segunda fila resaltada enlaza Monitor, pantalla, con P2. También se ven Mouse, ratón, y Cable.
```

## Definición precisa

MATCH busca una posición en la lista de nombres. INDEX usa esa posición en la lista de códigos. Para que funcione, los dos rangos deben representar las mismas filas en el mismo orden.

## Ejemplo [1] · Recuperar el código de un producto

1. En Products comprueba que los nombres estén en B2:B4 y los códigos en A2:A4.

2. En A931 de Scratch escribe INDEX con los códigos. Como segundo argumento inserta MATCH con el nombre Monitor, la columna de nombres y 0 para buscar la coincidencia exacta. Pulsa Entrar y selecciona A931.

```excel probar
=INDEX(Products!A2:A4,MATCH("Monitor",Products!B2:B4,0))
```

### Resultado

```text
P2
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=INDEX(Products!A2:A4,MATCH("Monitor",Products!B2:B4,0))'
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
    - [P2, '']
    - ['', '']
  desde: A931
  pestana: Scratch
  mostrar: A931:B932
  seleccionar: A931
descripcion: En Scratch, tras pulsar Entrar, A931 muestra P2. Con A931 seleccionada, la barra de fórmulas muestra =INDEX(Products!A2:A4,MATCH("Monitor",Products!B2:B4,0)).
```

MATCH devuelve 2. INDEX toma entonces el segundo código de A2:A4, que es P2. La columna de códigos puede estar a la izquierda de los nombres.

## Comprueba

Si el catálogo se ordenara de otra forma, ¿qué habría que mover para seguir obteniendo P2?

### Respuesta

El nombre y su código deben cambiar juntos de fila. Así MATCH encontrará la nueva posición e INDEX leerá el código que lo acompaña.

## Error frecuente

Si usas A1:A4 para los códigos y B2:B4 para los nombres obtendrás P1. La segunda posición ahora es A2 porque incluías el título en una sola lista. Empieza ambos rangos en la fila 2.

## Para recordar

Alinea las listas antes de pasar la posición de una a otra.

## Ejercicio

Busca el código de Cable. ¿Qué posición se transfiere y qué código se obtiene?

### Solución

`=INDEX(Products!A2:A4,MATCH("Cable",Products!B2:B4,0))` devuelve P3. Cable ocupa el tercer lugar y el tercer código es P3.
