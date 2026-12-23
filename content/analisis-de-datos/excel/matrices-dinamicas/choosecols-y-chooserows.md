---
titulo: CHOOSECOLS y CHOOSEROWS
orden: 90
busqueda: [elegir columnas, elegir filas]
ensena: posiciones-matriz
terminos: [CHOOSECOLS, ELEGIRCOLS, CHOOSEROWS, ELEGIRFILAS, selección por posición]
referencia: https://support.microsoft.com/es-es/excel/functions/choosecols-function
---

## Qué aprenderás

A elegir columnas o filas separadas y decidir en qué orden las presentarás.

## Para qué sirve

Un compañero necesita solo el número y el importe de los dos primeros pedidos. Entre esas columnas hay otras siete que le estorban.

## Idea intuitiva

Nueve personas forman una fila y las numeras de izquierda a derecha. Si llamas a la novena y después a la primera, se presentan en ese orden.

```datos
tablas:
  - nombre: dos extremos de Sales
    columnas: [fila, A (1), I (9)]
    filas: [['2', '101', '200'], ['3', '102', '300']]
    resaltar: {filas: [1]}
descripcion: La columna A es la primera de A a I y contiene los números de pedido. La I es la novena y contiene los importes. El pedido 101 de la fila resaltada vale 200 y el 102 de la fila 3 vale 300.
```

## Definición precisa

CHOOSECOLS (ELEGIRCOLS) recibe un rango y, detrás, las posiciones de las columnas que quieres. CHOOSEROWS (ELEGIRFILAS) hace lo mismo con filas. La posición 1 es la primera del rango y la -1 es la última.

## Ejemplo [1] · Extraer número e importe de dos pedidos

1. Abre Sales y localiza el rango A2:I3. Empieza en el pedido 101 y termina en el importe del 102. Cuenta sus columnas desde la A. La I es la novena.

2. En A1211 de Scratch escribe CHOOSECOLS. El primer argumento, `Sales!A2:I3`, es el rango con el nombre de su hoja y un signo de exclamación delante. Los otros dos son las posiciones 1 y 9. Deja libre un bloque de dos filas por dos columnas desde esa celda. Pulsa Entrar y selecciona A1211.

```excel probar
=CHOOSECOLS(Sales!A2:I3,1,9)
```

### Resultado

```text
101	200
102	300
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=CHOOSECOLS(Sales!A2:I3,1,9)'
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
    - ['101', '200']
    - ['102', '300']
  desde: A1211
  pestana: Scratch
  mostrar: A1211:B1212
  seleccionar: A1211
descripcion: En Scratch, tras pulsar Entrar, A1211 muestra 101, B1211 muestra 200, A1212 muestra 102 y B1212 muestra 300. Con A1211 seleccionada, la barra de fórmulas muestra =CHOOSECOLS(Sales!A2:I3,1,9).
```

La primera posición aporta 101 y 102. La novena aporta 200 y 300. Se conservan juntas las dos cifras de cada pedido. El resultado ocupa dos filas y dos columnas.

## Comprueba

Si pides 9 y después 1, ¿cómo se leerá cada fila?

### Respuesta

La primera dirá 200 y 101, la segunda 300 y 102. Solo cambia el orden de las columnas.

## Error frecuente

`=CHOOSECOLS(Sales!A2:I3,10)` devuelve `#VALUE!`, error de valor. Ese rango tiene nueve columnas. Usa 9 o -1 para elegir la última.

## Nota

CHOOSECOLS y CHOOSEROWS están en Microsoft 365 y Excel 2024. En versiones anteriores, `=INDEX(Sales!A2:I3,1,9)` lee un solo dato, el importe del pedido 101.

## Para recordar

Cuenta las posiciones dentro del rango, no en la hoja. Escríbelas en el orden en que quieres leerlas.

## Ejercicio

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, name]
    filas: [[C1, Ana], [C2, Luis], [C3, Marta], [C4, Leo], [C5, Eva]]
    resaltar: {filas: [1, 5]}
descripcion: El rango A2:B6 de Customers contiene el código (customer_id) y el nombre (name) de cinco clientes. Están resaltadas la primera fila, con Ana, y la última, con Eva.
```

¿Cómo obtienes primero a Eva y luego a Ana, cada una con su código?

### Solución

`=CHOOSEROWS(Customers!A2:B6,5,1)` copia la quinta fila completa, C5 y Eva, y después la primera, C1 y Ana. La cabecera de la hoja queda fuera del rango.
