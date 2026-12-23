---
titulo: Fórmulas reutilizables y matrices
orden: 10
busqueda: [array formulas, LET, LAMBDA]
ensena: formula-reutilizable
terminos: [fórmula reutilizable, fórmulas reutilizables, nombre interno, nombres internos]
anticipa: [funcion-let]
referencia: https://support.microsoft.com/es-es/excel/functions/let-function
---

## Qué aprenderás

A dar nombre a un cálculo dentro de una fórmula para no escribirlo dos veces.

## Para qué sirve

Sumas los importes de todos los pedidos, apartas el 10 % y quieres saber cuánto queda. `=SUM(tSales[amount])-SUM(tSales[amount])*10%` da el número correcto, pero la suma está escrita dos veces. Si un día cambia la columna, tendrás dos copias que corregir.

## Idea intuitiva

Una receta dice una vez «masa: harina, agua y sal». Más abajo solo pide «extiende la masa». Esa palabra sustituye a la lista entera.

```diagrama
tipo: flujo
nodos:
  - id: p0
    rotulo: SUM(tSales[amount]) = 2100
  - id: p1
    rotulo: total
  - id: p2
    rotulo: total-total*10% = 1890
flechas:
  - - p0
    - p1
    - se guarda como
  - - p1
    - p2
    - se usa en
descripcion: La suma de los importes, 2100, se guarda con el nombre total. La cuenta total-total*10% usa ese nombre dos veces y da 1890.
```

## Definición precisa

Una **fórmula reutilizable** escribe cada cálculo una sola vez y lo vuelve a usar en cualquier punto de esa misma fórmula. Para eso guarda el resultado con un **nombre interno**, una palabra que eliges tú.

La función LET crea esos nombres. Su primer argumento es el nombre, el segundo es el cálculo que guarda y el último es la cuenta que se muestra en la celda. Fuera de esa fórmula, el nombre no existe.

## Ejemplo [1] · Calcular lo que queda tras apartar el 10 %

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, amount]
    filas: [['101', '200'], ['102', '300'], ['103', '600'], ['104', '300'], ['105', '100'], ['106', '200'], ['107', '300'], ['108', '100']]
descripcion: La columna amount contiene el importe de cada pedido (order_id). Los ocho importes suman 2100.
```

1. En Sales, busca la columna amount, que contiene el importe de cada pedido. La referencia estructurada `tSales[amount]` señala sus ocho importes.

2. Ve a la hoja de práctica Scratch, escribe A1261 en el cuadro de nombres y pulsa Entrar.

3. Empieza la fórmula con `=LET(` y escribe tres argumentos separados por comas. Son el nombre `total`, el cálculo `SUM(tSales[amount])` y la cuenta `total-total*10%`. Cierra el paréntesis, pulsa Entrar y selecciona A1261.

```excel probar
=LET(total,SUM(tSales[amount]),total-total*10%)
```

### Resultado

```text
1890
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=LET(total,SUM(tSales[amount]),total-total*10%)'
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
    - ['1890', '']
    - ['', '']
  desde: A1261
  pestana: Scratch
  mostrar: A1261:B1262
  seleccionar: A1261
descripcion: En Scratch, tras pulsar Entrar, A1261 muestra 1890. Con A1261 seleccionada, la barra de fórmulas muestra =LET(total,SUM(tSales[amount]),total-total*10%).
```

Los ocho importes suman 2100, y eso es lo que guarda total. En la última cuenta se multiplica antes de restar. El 10 % de 2100 es 210, y 2100 menos 210 son 1890. La suma está escrita una sola vez, aunque se usa dos.

## Comprueba

Ahora quieres ver el 10 % que apartas, no lo que queda. ¿Qué cuenta escribes como último argumento y qué da?

### Respuesta

`total*10%` da 210. El nombre y la suma no cambian. Solo cambia la cuenta que se muestra.

## Error frecuente

Si escribes `=total*10%` en otra celda, aparece el aviso de nombre desconocido (`#NAME?`). Fuera de su fórmula, total no significa nada. Escribe allí un LET completo, o guarda el total en una celda y usa su dirección.

## Nota

LET está en Microsoft 365, Excel 2021 y Excel 2024. En versiones anteriores escribe la suma en una celda y haz la segunda cuenta con la dirección de esa celda.

## Para recordar

Elige un nombre que explique la cuenta a quien la lea por primera vez.

## Ejercicio

```datos
tablas:
  - nombre: Targets
    fuente: excel-ventas@1/Targets
    columnas: [month, actual]
    filas: [['2026-01-01', '500'], ['2026-02-01', '700']]
descripcion: La columna actual contiene lo vendido cada mes (month). En enero de 2026 fueron 500 y en febrero, 700.
```

En la hoja Targets, actual es lo vendido cada mes. Los datos de enero y febrero están en C2:C3. Quieres una meta un 5 % mayor que la suma de los dos meses. ¿Qué fórmula con LET la calcula sin escribir dos veces la suma?

### Solución

`=LET(ventas,SUM(Targets!C2:C3),ventas+ventas*5%)` da 1260. El nombre ventas guarda 1200. El 5 % de 1200 es 60, y 1200 más 60 son 1260.
