---
titulo: REDUCE y SCAN
orden: 50
busqueda: [acumulador, reduce, scan]
ensena: acumulador
terminos: [acumulador, acumuladores, REDUCE, SCAN]
referencia: https://support.microsoft.com/es-es/excel/functions/scan-function
---

## Qué aprenderás

A llevar una suma que crece pedido a pedido y ver todos sus pasos o solo el final.

## Para qué sirve

Sabes que los importes de los tres primeros pedidos suman 1100. Ahora quieres ver con qué pedido se pasa de 400. La suma final no te lo dice.

## Idea intuitiva

Cada vez que metes dinero en una hucha o alcancía, apuntas cuánto hay dentro. Lo que apuntas parte siempre de lo que ya había.

```datos
tablas:
  - nombre: hucha
    columnas: [había, entra, queda]
    filas: [['0', '200', '200'], ['200', '300', '500'], ['500', '600', '1100']]
    resaltar: {filas: [3]}
descripcion: La hucha empieza en 0. Entran 200 y quedan 200. Entran 300 y quedan 500. En la última fila, resaltada, entran 600 y quedan 1100. Cada fila empieza con lo que quedó en la anterior.
```

## Definición precisa

Un **acumulador** es un nombre cuyo valor se actualiza con cada dato del rango. SCAN tiene tres argumentos. Son el valor inicial del acumulador, el rango y una LAMBDA con dos parámetros. El primer parámetro recibe lo acumulado hasta ese momento y el segundo, el dato que toca. El resultado de la cuenta pasa a ser el nuevo acumulado.

SCAN muestra lo acumulado después de cada dato. REDUCE recibe los mismos argumentos y muestra solo el último acumulado.

## Ejemplo [1] · Ver cuánto llevas sumado tras cada pedido

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600']]
descripcion: La columna amount contiene el importe de cada pedido (order_id). Los tres primeros valen 200, 300 y 600.
```

1. En Sales, localiza I2:I4, los importes de los tres primeros pedidos.

2. En A1301 de Scratch empieza con `=SCAN(`. El primer argumento es `0`, porque al empezar todavía no has sumado nada. El segundo es el rango `Sales!I2:I4`. El tercero es la LAMBDA, con los parámetros `acum` y `valor` y la cuenta `acum+valor`.

3. Cierra el paréntesis de SCAN y deja libres las dos celdas de abajo para el derrame. Pulsa Entrar y selecciona A1301.

```excel probar
=SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))
```

### Resultado

```text
200
500
1100
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))'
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
    - ['200', '']
    - ['500', '']
    - ['1100', '']
  desde: A1301
  pestana: Scratch
  mostrar: A1301:B1303
  seleccionar: A1301
descripcion: En Scratch, tras pulsar Entrar, A1301 muestra 200, A1302 muestra 500 y A1303 muestra 1100. Con A1301 seleccionada, la barra de fórmulas muestra =SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor)).
```

Con el primer pedido, acum vale 0 y valor vale 200, y su suma es 200. Con el segundo, 200 más 300 da 500. Con el tercero, 500 más 600 da 1100. Se pasa de 400 con el segundo pedido.

Con los mismos argumentos, `=REDUCE(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))` da solo 1100, el último paso.

## Comprueba

Ya llevabas 100 de un pedido anterior y pones 100 como primer argumento de SCAN. ¿Qué tres números salen?

### Respuesta

Salen 300, 600 y 1200. El primer paso suma 100 y 200, y los siguientes parten de ese resultado.

## Error frecuente

`=SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,valor))` devuelve 200, 300 y 600, los importes tal como estaban. La cuenta olvida lo acumulado y se queda con cada dato. Escribe `acum+valor` para que cada paso parta del anterior.

## Nota

SCAN está en Microsoft 365 y Excel 2024. La ayuda oficial de REDUCE cita solo Microsoft 365. Si tu Excel no conoce una de las dos, muestra el aviso de nombre desconocido (`#NAME?`).

En ese caso, escribe `=SUM(Sales!I$2:I2)` en una celda libre y arrastra el controlador de relleno hasta cubrir las dos de abajo. El signo `$` deja fijo el comienzo del rango y el final avanza al copiar. Verás los mismos tres números.

## Para recordar

SCAN enseña el camino completo. REDUCE enseña solo la llegada.

## Ejercicio

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, quantity]
    filas: [['101', '2'], ['102', '1'], ['103', '2'], ['104', '3']]
descripcion: La columna quantity contiene las unidades de cada pedido (order_id). Los cuatro primeros pedidos tienen 2, 1, 2 y 3 unidades.
```

En la hoja Sales, E2:E5 contiene las unidades de los cuatro primeros pedidos. ¿Qué fórmula muestra cuántas llevabas después de cada uno? ¿Y cuál muestra solo la última cifra?

### Solución

`=SCAN(0,Sales!E2:E5,LAMBDA(acum,valor,acum+valor))` devuelve 2, 3, 5 y 8. `=REDUCE(0,Sales!E2:E5,LAMBDA(acum,valor,acum+valor))` devuelve 8, el último acumulado. Para una suma sencilla como esta basta `=SUM(Sales!E2:E5)`, que también da 8. REDUCE sirve cuando cada paso lleva una cuenta que SUM no sabe hacer.
