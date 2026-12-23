---
titulo: COUNTA y COUNTBLANK
orden: 50
ensena: funcion-counta
terminos: [COUNTA, CONTARA, COUNTBLANK, CONTAR.BLANCO]
referencia: https://support.microsoft.com/es-es/excel/functions/counta-function
busqueda: [CONTARA, CONTAR.BLANCO]
---

## Qué aprenderás

A contar cuántas celdas tienen datos y cuántas están vacías.

## Para qué sirve

Quieres saber a cuántos clientes les falta el país. COUNT no sirve, porque los países son texto.

## Idea intuitiva

Recorre la columna country de la tabla tCustomers. Por cada cliente marca una de dos casillas, «tiene país» o «falta el país».

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos: excel-ventas@1
  pestana: Customers
  mostrar: B1:C6
  seleccionar: C5
  tabla: A1:C6
descripcion: La tabla tCustomers ocupa A1:C6 de Customers. Se ven name y country. Ana, Luis y Eva tienen Mexico y Marta tiene Spain. La celda C5, junto a Leo, está seleccionada y vacía.
```

## Definición precisa

La función COUNTA cuenta las celdas con datos, incluido el texto. En español se llama CONTARA. COUNTBLANK cuenta las celdas vacías y en español se llama CONTAR.BLANCO.

## Ejemplo [1] · Contar países registrados

1. En Scratch, usa la referencia estructurada `tCustomers[country]` para revisar la columna de países. Escribe la primera fórmula en A141 y la segunda en A142.

```excel probar
=COUNTA(tCustomers[country])
=COUNTBLANK(tCustomers[country])
```

2. Pulsa Entrar y vuelve a seleccionar A142. En la práctica de la web verás los dos resultados en A1 y A11.

### Resultado

```text
4
1
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTBLANK(tCustomers[country])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['4', '']
    - ['1', '']
  desde: A141
  pestana: Scratch
  mostrar: A141:B142
  seleccionar: A142
descripcion: Excel en la hoja Scratch después de pulsar Entrar. A141 muestra 4 y A142, seleccionada, 1. La barra de fórmulas, resaltada, muestra =COUNTBLANK(tCustomers[country]).
```

Cuatro clientes tienen el país registrado. Solo falta el de Leo, en C5.

## Comprueba

¿Qué da `=COUNTA(tCustomers[name])` en la columna de nombres?

### Respuesta

Da 5 porque todos los clientes tienen nombre, incluido Leo.

## Error frecuente

Dejar un espacio donde falta el país. La celda parece vacía, pero contiene texto. En ese caso COUNTA daría 5 y COUNTBLANK daría 0.

## Para recordar

Usa COUNTA para saber cuántas respuestas llegaron y COUNTBLANK para saber cuántas faltan.

## Ejercicio

En Leads hay correos repetidos. ¿Qué fórmula cuenta todas las celdas con correo y qué resultado da?

```datos
tablas:
  - nombre: correos de tLeads
    fuente: excel-ventas@1/Leads
    columnas: [email]
    filas: [[ana@example.com], [luis@example.com], [ana@example.com], [eva@example.com], [ana@example.com]]
descripcion: La columna email de tLeads contiene los correos de Ana, Luis, Ana, Eva y Ana en ese orden. Las tres apariciones del correo de Ana son idénticas.
```

### Solución

`=COUNTA(tLeads[email])` da 5. Cada aparición ocupa una celda, así que el correo de Ana cuenta tres veces.
