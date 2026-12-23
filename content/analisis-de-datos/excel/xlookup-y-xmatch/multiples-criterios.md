---
titulo: Múltiples criterios
orden: 50
busqueda: [XLOOKUP multiple criteria]
ensena: combinar-claves
terminos: [búsqueda con varios criterios, lista de marcas]
referencia: https://support.microsoft.com/es-es/excel/functions/xlookup-function
---

## Qué aprenderás

A exigir que el cliente y el producto coincidan en la misma fila.

## Para qué sirve

El cliente C2 compró más de un producto y P3 lo pidieron varias personas. Una sola de esas pistas no identifica la venta.

## Idea intuitiva

Asigna dos marcas a cada fila. Escribe un 1 por cada acierto y un 0 por cada fallo. Al multiplicarlas, solo queda 1 cuando se cumplen las dos condiciones.

```datos
tablas:
  - nombre: dos pruebas por pedido
    columnas: [¿C2?, ¿P3?, resultado]
    filas: [['0', '0', '0'], ['1', '0', '0'], ['0', '1', '0'], ['1', '1', '1']]
    resaltar: {filas: [4]}
descripcion: La primera columna comprueba el cliente C2 y la segunda, el producto P3. La última fila, resaltada, muestra que 1 por 1 da 1. Si una de las dos pruebas falla, su cero anula el producto.
```

## Definición precisa

Una búsqueda con varios criterios puede usar una lista de marcas. Cada comparación crea valores lógicos. Al multiplicarlos con `*`, TRUE vale 1 y FALSE vale 0. XLOOKUP busca el primer 1 y devuelve el pedido de esa posición.

## Ejemplo [1] · Encontrar el pedido de C2 que incluye P3

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, customer_id, product_id]
    filas: [['101', C1, P1], ['102', C2, P2], ['103', C1, P2], ['104', C3, P1], ['105', C2, P3], ['106', C1, P3], ['107', C4, P2], ['108', C3, P3]]
    resaltar: {filas: [5]}
descripcion: El pedido 105, resaltado, es la única fila que tiene C2 en customer_id y P3 en product_id. La fila de C3 y P3 corresponde al pedido 108.
```

1. En Sales, tSales contiene códigos de cliente (customer_id), producto (product_id) y pedido (order_id). Deja A1:A8 y A11 vacías en Scratch. Si tienen datos, pulsa el signo más junto a las pestañas para añadir una hoja vacía al mismo libro.

2. Escribe la primera fórmula solo en A1. Cada referencia estructurada señala una columna. Al pulsar Entrar, Excel muestra la primera marca en A1 y rellena A2:A8 con las otras siete.

3. En A11 escribe la segunda fórmula y pulsa Entrar. Vuelve a A11. XLOOKUP busca 1 en A1:A8 y devuelve el pedido o el aviso No existe si falta.

```excel probar
=(tSales[customer_id]="C2")*(tSales[product_id]="P3")
=XLOOKUP(1,A1:A8,tSales[order_id],"No existe")
```

### Resultado

```text
0
0
0
0
1
0
0
0
105
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=XLOOKUP(1,A1:A8,tSales[order_id],"No existe")'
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
    - ['0', '']
    - ['0', '']
    - ['0', '']
    - ['0', '']
    - ['1', '']
    - ['0', '']
    - ['0', '']
    - ['0', '']
    - ['', '']
    - ['', '']
    - ['105', '']
  desde: A1
  pestana: Scratch
  mostrar: A1:B11
  seleccionar: A11
descripcion: En Scratch, tras pulsar Entrar, A1 muestra 0, A2 muestra 0, A3 muestra 0, A4 muestra 0, A5 muestra 1, A6 muestra 0, A7 muestra 0, A8 muestra 0 y A11 muestra 105. Con A11 seleccionada, la barra de fórmulas muestra =XLOOKUP(1,A1:A8,tSales[order_id],"No existe").
```

A1:A8 muestra ocho marcas. Solo A5 contiene 1, de modo que la segunda fórmula devuelve en A11 el quinto pedido de la lista, 105. La fila del 102 acierta el cliente pero falla en el producto.

## Comprueba

Si pides el producto P3 para el cliente C4, ¿qué marcas y qué aviso se verán?

### Respuesta

Las ocho marcas valen 0. C4 pidió P2, así que A11 mostrará No existe.

## Error frecuente

Si buscas solo al cliente C2, XLOOKUP trae el pedido 102 de P2. Incluye la segunda comparación dentro de sus propios paréntesis y multiplica las dos listas para descartar esa fila.

## Para recordar

Una marca por fila te permite revisar qué coincidencias admites antes de recuperar un dato.

## Ejercicio

Busca al cliente C3 con el producto P3. ¿Qué cambia en las dos fórmulas y qué pedido se devuelve?

### Solución

En A1 escribe `=(tSales[customer_id]="C3")*(tSales[product_id]="P3")`. Conserva la búsqueda de A11. Solo la octava posición vale 1, así que se devuelve 108.
