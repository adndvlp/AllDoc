---
titulo: Porcentaje y ratio
orden: 30
busqueda: [percentage, ratio, tasa cancelación, proporción]
ensena: ratio
terminos: [ratio, ratios]
referencia: https://support.microsoft.com/es-es/excel/calculate-percentages
---

## Qué aprenderás

A comparar dos cantidades con una división y a saber cuándo se lee como porcentaje.

## Para qué sirve

Una tienda canceló 3 pedidos este mes y otra canceló 8. Parece que la segunda trabaja peor. Pero la primera tuvo solo 10 pedidos, y la segunda tuvo 100. Para compararlas hay que tener en cuenta los dos números.

## Idea intuitiva

Juegas 4 partidos y ganas 3. Con 3 limones haces 6 vasos de limonada. Las dos cosas se comparan dividiendo, pero no se leen igual:

```datos
tablas:
  - nombre: dos divisiones
    columnas: [división, se lee]
    filas: [[3 ganados ÷ 4 jugados, el 75 %], [6 vasos ÷ 3 limones, 2 por limón]]
descripcion: Tres partidos ganados entre cuatro jugados es 0.75 y se lee el 75 %. Seis vasos entre tres limones es 2 y se lee dos por limón.
```

Los partidos ganados están dentro de los jugados: son una parte. Los vasos no son una parte de los limones.

## Definición precisa

Un **ratio** es la división de una cantidad entre otra para compararlas. Se lee de dos formas:

- Si la primera es una parte de la segunda, el resultado va de 0 a 1 y se lee como porcentaje. A menudo se llama tasa, como la tasa de cancelación.
- Si son dos grupos distintos, el resultado puede pasar de 1. Se lee «por cada uno», como los vasos por limón.

La segunda cantidad no puede ser cero. Si lo es, la fórmula da un error (`#DIV/0!`).

## Ejemplo [1] · Tasa de cancelación

1. En la hoja de ventas (Sales), el estado (status) de un pedido cancelado es cancelled. Hay uno entre ocho:

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, channel]
    filas: [['101', completed, Online], ['102', completed, Store], ['103', cancelled, Online], ['104', completed, Online], ['105', completed, Store], ['106', completed, Online], ['107', pending, Store], ['108', completed, Online]]
    resaltar: {filas: [3]}
descripcion: Los ocho pedidos con su número (order_id), su estado y su canal (channel). Está resaltado el 103, el único cancelado. Cinco son de Online, por internet, y tres de Store, en tienda.
```

2. En A2191 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. COUNTIFS (CONTAR.SI.CONJUNTO) cuenta los cancelados. COUNT (CONTAR) cuenta todos los números de pedido.

```excel probar
=COUNTIFS(tSales[status],"cancelled")/COUNT(tSales[order_id])
```

### Resultado

```text
0.125
```

El cancelado es uno de los ocho, así que es una parte: 1 ÷ 8 = 0.125. Para leerlo como porcentaje:

1. Selecciona A2191. En la pestaña Inicio (Home) de la cinta, pulsa el botón %:

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: '%'
elegir: {cinta: Inicio}
descripcion: La pestaña Inicio elegida en la cinta. Debajo, resaltado, el botón del porcentaje.
```

2. Se ve 13%, porque Excel redondea lo que muestra. Cerca de ese botón está el de aumentar decimales (Increase Decimal). Si dejas el ratón encima de un botón, aparece su nombre. Púlsalo una vez y se ve 12.5%.

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTIFS(tSales[status],"cancelled")/COUNT(tSales[order_id])'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['12.5%', '']
    - ['', '']
    - ['', '']
  desde: A2191
  pestana: Scratch
  mostrar: A2191:B2193
  seleccionar: A2191
descripcion: Excel en la hoja Scratch. A2191, seleccionada, muestra 12.5%. La barra de fórmulas contiene los pedidos cancelados divididos entre todos los pedidos.
```

Se canceló 1 de cada 8 pedidos, el 12.5 %.

## Comprueba

Hay 3 pedidos en tienda y 5 por internet. Alguien divide 3 ÷ 5 = 0.6 y dice que el 60 % de los pedidos son en tienda. ¿Tiene razón?

### Respuesta

No. Los 3 de tienda no están dentro de los 5 de internet: son dos grupos distintos. Ese 0.6 dice que hay 0.6 pedidos en tienda por cada uno por internet.

El porcentaje se calcula sobre todos los pedidos: 3 ÷ 8 = 0.375, el 37.5 %.

## Error frecuente

Ver 0.125 y apuntar 0.125 %. El signo % ya quiere decir «de cada 100», y 0.125 son 12.5 de cada 100. Un 0.125 % sería 1 pedido cancelado de cada 800, cien veces menos.

## Nota

También se usa el porcentaje para comparar con un punto de partida, como el mes anterior o una meta. Ahí el resultado sí puede pasar del 100 %. Lo verás en fichas siguientes.

## Para recordar

Lee la división en voz alta con «de cada 100». Si la frase suena rara, no es un porcentaje.

## Ejercicio

A una clase van 24 alumnos y 2 maestros. Hoy faltan 6 alumnos. Calcula qué parte de los alumnos falta y cuántos alumnos hay por maestro cuando vienen todos. ¿Cuál se lee como porcentaje?

### Solución

Falta el 25 %: 6 ÷ 24 = 0.25. Se lee como porcentaje porque los que faltan son una parte de los 24.

Hay 12 alumnos por maestro: 24 ÷ 2 = 12. Alumnos y maestros son dos grupos distintos, así que no es un porcentaje.
