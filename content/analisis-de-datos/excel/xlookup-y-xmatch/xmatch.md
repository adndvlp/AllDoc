---
titulo: XMATCH
orden: 60
busqueda: [COINCIDIRX, posición]
ensena: funcion-xmatch
terminos: [XMATCH, COINCIDIRX]
referencia: https://support.microsoft.com/es-es/excel/functions/xmatch-function
---

## Qué aprenderás

A obtener el lugar de una clave dentro de una lista sin pedir una columna de resultados.

## Para qué sirve

Estás revisando el orden de la lista. Necesitas saber en qué lugar figura C3 antes de usar esa posición para consultar otra columna.

## Idea intuitiva

Cuenta los códigos desde el primer cliente, sin incluir el título. En cuanto leas C3, anota cuántos lugares llevas.

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, name]
    filas: [[C1, Ana], [C2, Luis], [C3, Marta], [C4, Leo], [C5, Eva]]
    resaltar: {filas: [3]}
descripcion: En Customers, la columna customer_id identifica los clientes. C1, C2 y C3 ocupan las tres primeras posiciones. La tercera, resaltada, corresponde a Marta en la columna name.
```

## Definición precisa

XMATCH (COINCIDIRX) devuelve una posición relativa. Recibe la clave y una sola fila o columna. Busca desde el principio con coincidencia exacta si no indicas otras opciones.

## Ejemplo [1] · Encontrar la posición de un cliente

1. Abre Customers y reconoce la columna de códigos de la tabla tCustomers. La referencia estructurada usa customer_id entre corchetes.

2. En A1051 de Scratch escribe XMATCH con C3 entre comillas y la columna de códigos. Pulsa Entrar y vuelve a seleccionar A1051.

```excel probar
=XMATCH("C3",tCustomers[customer_id])
```

### Resultado

```text
3
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=XMATCH("C3",tCustomers[customer_id])'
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
    - ['3', '']
    - ['', '']
  desde: A1051
  pestana: Scratch
  mostrar: A1051:B1052
  seleccionar: A1051
descripcion: En Scratch, tras pulsar Entrar, A1051 muestra 3. Con A1051 seleccionada, la barra de fórmulas muestra =XMATCH("C3",tCustomers[customer_id]).
```

C1 ocupa el primer lugar y C2 el segundo. La coincidencia C3 queda en el tercero. La fila de la hoja es la 4 porque la fila de encabezados se excluye.

## Comprueba

Si buscas C3 en el rango A1:A6 de Customers en vez de la columna de datos, ¿qué cambia?

### Respuesta

El título ocupa el primer lugar del rango y la posición de C3 aumenta de 3 a 4.

## Error frecuente

`=XMATCH("C9",tCustomers[customer_id])` da `#N/A`, dato no disponible. La clave no existe. Comprueba la lista antes de interpretar el resultado como posición.

## Para recordar

Usa la posición de una clave para consultar otra lista que esté en el mismo orden.

## Ejercicio

Localiza a Eva por su nombre y utiliza esa posición para recuperar su código con INDEX.

### Solución

`=XMATCH("Eva",tCustomers[name])` en A1051 da 5. Escribe `=INDEX(tCustomers[customer_id],A1051)` en A1052 para leer el quinto código, C5. También puedes poner la búsqueda en el lugar de A1051 y resolverlo en una sola celda con `=INDEX(tCustomers[customer_id],XMATCH("Eva",tCustomers[name]))`.
