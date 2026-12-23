---
titulo: UNIQUE
orden: 30
busqueda: [UNICOS, distinct]
ensena: funcion-unique
terminos: [UNIQUE, UNICOS, valores distintos]
referencia: https://support.microsoft.com/es-es/excel/functions/unique-function
---

## Qué aprenderás

A distinguir una lista sin repeticiones de la lista de quienes aparecen una sola vez.

## Para qué sirve

Quieres invitar a todos los clientes que hicieron algún pedido. Después necesitas reconocer a los que hicieron uno solo.

## Idea intuitiva

Prepara una invitación por nombre. Los clientes que hicieron tres compras siguen recibiendo una invitación. Para premiar la primera compra interesan únicamente quienes hicieron una.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, customer_id]
    filas: [['101', C1], ['102', C2], ['103', C1], ['104', C3], ['105', C2], ['106', C1], ['107', C4], ['108', C3]]
    resaltar: {filas: [1, 2, 4, 7]}
descripcion: La columna customer_id indica el cliente de cada pedido (order_id). Las primeras apariciones de C1, C2, C3 y C4 están resaltadas. C4 es el único código que figura una sola vez.
```

## Definición precisa

UNIQUE (UNICOS) recibe una lista y conserva una copia de cada valor distinto.

Admite otros dos argumentos. El segundo, con FALSE, compara filas, que es lo que necesita una lista vertical. Con TRUE compara columnas. El tercero, con TRUE, deja solo los valores que aparecen exactamente una vez. Si no los escribes, los dos valen FALSE.

## Ejemplo [1] · Enumerar clientes con pedidos

1. En Sales encuentra los códigos de cliente, de C1 a C4. Son textos de la tabla, aunque parezcan direcciones de celda. La referencia estructurada `tSales[customer_id]` señala esa columna.

2. En A1151 de Scratch escribe la función con esa referencia como único argumento. Deja cuatro celdas libres en vertical. Pulsa Entrar y selecciona A1151.

```excel probar
=UNIQUE(tSales[customer_id])
```

### Resultado

```text
C1
C2
C3
C4
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=UNIQUE(tSales[customer_id])'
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
    - [C1, '']
    - [C2, '']
    - [C3, '']
    - [C4, '']
  desde: A1151
  pestana: Scratch
  mostrar: A1151:B1154
  seleccionar: A1151
descripcion: En Scratch, tras pulsar Entrar, A1151 muestra C1, A1152 muestra C2, A1153 muestra C3 y A1154 muestra C4. Con A1151 seleccionada, la barra de fórmulas muestra =UNIQUE(tSales[customer_id]).
```

De los ocho pedidos surgen cuatro clientes. Aparecen en el orden de su primera compra dentro de la tabla. La práctica muestra la lista en A1:A4.

## Comprueba

Si C4 realiza un segundo pedido, ¿seguirá figurando en la lista del ejemplo?

### Respuesta

Sí. Sigue siendo uno de los cuatro códigos distintos y se mostrará una sola vez.

## Error frecuente

`=UNIQUE(tSales[customer_id],FALSE,TRUE)` devuelve solo C4. El FALSE ocupa el lugar del segundo argumento y el TRUE del tercero excluye los clientes repetidos. Omite los dos si quieres invitar a todos.

## Nota

UNIQUE está en Microsoft 365, Excel 2021 y Excel 2024.

## Para recordar

Una cosa es mostrar cada dato una sola vez y otra pedir solo los datos que aparecen una vez.

## Ejercicio

```datos
tablas:
  - nombre: tLeads en Leads
    fuente: excel-ventas@1/Leads
    columnas: [lead_id, email]
    filas: [['1', ana@example.com], ['2', luis@example.com], ['3', ana@example.com], ['4', eva@example.com], ['5', ana@example.com]]
descripcion: La columna email contiene el correo de cada uno de los cinco contactos (lead_id). La dirección ana@example.com aparece tres veces.
```

La tabla tLeads está en la hoja Leads. ¿Cómo obtienes cada correo una sola vez? ¿Y solo los correos que no se repiten?

### Solución

`=UNIQUE(tLeads[email])` devuelve ana@example.com, luis@example.com y eva@example.com, una copia de cada uno. `=UNIQUE(tLeads[email],FALSE,TRUE)` devuelve solo los dos últimos, porque ana@example.com figura tres veces.
