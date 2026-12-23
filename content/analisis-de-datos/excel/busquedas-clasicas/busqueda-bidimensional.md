---
titulo: Búsqueda bidimensional
orden: 80
busqueda: [INDEX MATCH MATCH, doble búsqueda]
ensena: buscar-fila-y-columna
terminos: [búsqueda bidimensional, doble búsqueda]
referencia: https://support.microsoft.com/es-es/excel/functions/index-function
---

## Qué aprenderás

A elegir una celda por el título de su columna y el código de su fila.

## Para qué sirve

Los códigos del catálogo permanecen en la columna A. Cada mes puede cambiar el orden de las demás columnas. Necesitas consultar el precio de P2 sin recordar en qué columna se guardó.

## Idea intuitiva

Como al buscar un asiento, localiza primero la fila y después el lugar dentro de ella.

```datos
tablas:
  - nombre: catálogo de Products
    columnas: [código, nombre, precio]
    filas: [[P1, Mouse, '100'], [P2, Monitor, '300'], [P3, Cable, '50']]
    resaltar: {filas: [2]}
descripcion: El monitor P2 está en la segunda fila de datos. El precio de esa fila es 300. Se muestran solo las columnas de código, nombre y precio.
```

## Definición precisa

Una **búsqueda bidimensional** elige dos posiciones. Un MATCH encuentra el código en la lista vertical y otro MATCH localiza el título en la fila superior. INDEX devuelve el dato del cruce en el rango que contiene los productos.

## Ejemplo [1] · Consultar el precio de un monitor

```datos
tablas:
  - nombre: encabezados de Products
    columnas: [columna, título, significado]
    filas: [[A, product_id, código], [B, product_name, nombre], [C, category, categoría], [D, price, precio]]
    resaltar: {filas: [4]}
descripcion: De A a D se leen código, nombre, categoría y precio. El título price queda resaltado. Electronics indica la categoría electrónica del monitor.
```

1. En Products, los datos están en A2:D4. Los encabezados de A1:D1 son product_id (código), product_name (nombre), category (categoría) y price (precio).

2. En A941 de Scratch escribe INDEX. Usa MATCH con P2 en la columna de códigos y otro MATCH con price en la fila de títulos. El 0 final de cada búsqueda exige igualdad. Pulsa Entrar y selecciona A941.

```excel probar
=INDEX(Products!A2:D4,MATCH("P2",Products!A2:A4,0),MATCH("price",Products!A1:D1,0))
```

### Resultado

```text
300
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=INDEX(Products!A2:D4,MATCH("P2",Products!A2:A4,0),MATCH("price",Products!A1:D1,0))'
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
    - ['300', '']
    - ['', '']
  desde: A941
  pestana: Scratch
  mostrar: A941:B942
  seleccionar: A941
descripcion: En Scratch, tras pulsar Entrar, A941 muestra 300. Con A941 seleccionada, la barra de fórmulas muestra =INDEX(Products!A2:D4,MATCH("P2",Products!A2:A4,0),MATCH("price",Products!A1:D1,0)).
```

La primera búsqueda devuelve 2 y la segunda 4. La segunda fila de datos es la 3 de la hoja. La cuarta columna es D. D3 contiene el precio 300.

## Comprueba

Si buscas product_name en lugar de price y dejas P2, ¿qué parte cambia?

### Respuesta

La columna pasa de la posición 4 a la 2. La fila sigue siendo la segunda y se lee Monitor.

## Error frecuente

Si cuentas columnas desde B1 en vez de A1, price queda en el lugar 3. INDEX devolvería la categoría Electronics, electrónica, de la tercera columna. Haz coincidir el primer encabezado con la primera columna del rango de datos. Si alguna vez mueves los códigos fuera de A, cambia el rango del primer MATCH para que siga a los códigos.

## Para recordar

Los títulos orientan la búsqueda. El cruce se cuenta desde donde empiezan los datos.

## Ejercicio

Usa el código P3 y el encabezado price. ¿Qué posiciones determinan el resultado?

### Solución

`=INDEX(Products!A2:D4,MATCH("P3",Products!A2:A4,0),MATCH("price",Products!A1:D1,0))` devuelve 50. El código es el tercero y el precio ocupa la cuarta columna.
