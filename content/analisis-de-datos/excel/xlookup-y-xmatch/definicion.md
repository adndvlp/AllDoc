---
titulo: XLOOKUP y XMATCH
orden: 10
busqueda: [BUSCARX, COINCIDIRX, lookup moderno]
ensena: funcion-xlookup
terminos: [XLOOKUP, BUSCARX, rango de búsqueda, rango de resultados]
anticipa: [funcion-xmatch]
referencia: https://support.microsoft.com/es-es/excel/functions/xlookup-function
---

## Qué aprenderás

A recuperar un nombre eligiendo la columna donde buscar y la que tiene la respuesta.

## Para qué sirve

Recibes el código C2 en un pedido. Quieres leer el nombre del cliente sin contar cuántas columnas lo separan del código.

## Idea intuitiva

Imagina dos listas alineadas, una de códigos y otra de nombres. Encuentra el código en la primera y lee el mismo lugar de la segunda.

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, name]
    filas: [[C1, Ana], [C2, Luis], [C3, Marta], [C4, Leo], [C5, Eva]]
    resaltar: {filas: [2]}
descripcion: La columna customer_id contiene códigos y name contiene nombres. El código C2 y el nombre Luis comparten la segunda fila de datos, resaltada.
```

## Definición precisa

XLOOKUP (BUSCARX) recibe la clave, el rango de búsqueda y el rango de resultados. Por defecto busca una coincidencia exacta desde el principio. Devuelve el valor de la misma posición en el segundo rango.

## Ejemplo [1] · Encontrar a un cliente por su código

1. En la hoja Customers busca la tabla tCustomers. La referencia estructurada `tCustomers[customer_id]` nombra la columna de códigos y `tCustomers[name]` la de nombres.

2. En la hoja de práctica Scratch escribe en A1001 la clave `"C2"` seguida de las dos referencias dentro de XLOOKUP. Las comillas señalan un código de texto. Sin comillas, `C2` indica una celda. Pulsa Entrar y selecciona A1001.

```excel probar
=XLOOKUP("C2",tCustomers[customer_id],tCustomers[name])
```

### Resultado

```text
Luis
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=XLOOKUP("C2",tCustomers[customer_id],tCustomers[name])'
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
    - [Luis, '']
    - ['', '']
  desde: A1001
  pestana: Scratch
  mostrar: A1001:B1002
  seleccionar: A1001
descripcion: En Scratch, tras pulsar Entrar, A1001 muestra Luis. Con A1001 seleccionada, la barra de fórmulas muestra =XLOOKUP("C2",tCustomers[customer_id],tCustomers[name]).
```

C2 está en segundo lugar entre los códigos. El segundo nombre de la tabla es Luis. Las dos columnas empiezan en la misma fila.

## Comprueba

Si escribes C3 entre comillas en lugar de C2, ¿qué cambia?

### Respuesta

Se toma la tercera fila de datos y se ve Marta. Las columnas elegidas siguen siendo las mismas.

## Error frecuente

Intercambiar las columnas al buscar C2 da `#N/A`, dato no disponible. Estarías buscando el código entre nombres. Pon primero la columna que contiene la clave.

## Nota

La práctica web coloca esta fórmula en A1 de Scratch. XLOOKUP se incluye en Microsoft 365 y Excel 2021 y 2024. En Excel 2016 o 2019, `=INDEX(Customers!B2:B6,MATCH("C2",Customers!A2:A6,0))` recupera el mismo nombre. MATCH obtiene la posición 2 e INDEX la lee en la columna de nombres.

## Para recordar

Lee los argumentos como tres decisiones. Qué dato tienes, dónde aparece y qué quieres traer de su fila.

## Ejercicio

En la misma tabla, ¿cómo obtienes el nombre de C5?

### Solución

`=XLOOKUP("C5",tCustomers[customer_id],tCustomers[name])` da Eva porque C5 está en quinto lugar y Eva también.
