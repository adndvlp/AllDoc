---
titulo: RANK.EQ y RANK.AVG
orden: 70
busqueda: [jerarquía, ranking, empate, JERARQUIA.EQV, JERARQUIA.MEDIA, puesto]
ensena: puesto-en-una-lista
terminos: [RANK.EQ, RANK.AVG, JERARQUIA.EQV, JERARQUIA.MEDIA]
requiere: [analisis-de-datos/excel/agregaciones/large-y-small]
referencia: https://support.microsoft.com/es-es/excel/functions/rank-eq-function
---

## Qué aprenderás

A saber qué puesto ocupa un número en una lista, también si hay empate.

## Para qué sirve

Con LARGE (K.ESIMO.MAYOR) preguntabas qué número va en segundo lugar. Ahora tienes la pregunta contraria: un pedido vale 300 y quieres saber en qué puesto queda.

## Idea intuitiva

En un concurso, Ana saca 90 puntos, Luis y Eva sacan 80, y Leo, 70. Luis y Eva comparten la medalla de plata, y no hay bronce. Leo es el cuarto, porque tres personas van delante de él.

```datos
tablas:
  - nombre: el concurso
    columnas: [persona, puntos, puesto]
    filas: [[Ana, 90, 1], [Luis, 80, 2], [Eva, 80, 2], [Leo, 70, 4]]
    resaltar: {filas: [2, 3]}
descripcion: Ana, con 90 puntos, es la primera. Luis y Eva, con 80, son los dos segundos y están resaltados. Leo, con 70, es el cuarto.
```

## Definición precisa

RANK.EQ (JERARQUIA.EQV) da el puesto de un número dentro de una lista. Lleva tres argumentos:

1. El número.
2. La lista donde está.
3. El orden: 0 si el primero es el mayor, 1 si el primero es el menor. Si no lo escribes, es 0.

En la lista ordenada, Luis y Eva ocupan los lugares 2 y 3. RANK.EQ da a los que empatan el primero de sus lugares, y los dos son segundos.

RANK.AVG (JERARQUIA.MEDIA) lleva los mismos argumentos y solo cambia en los empates: da la media de los lugares. A Luis y a Eva les daría 2.5.

## Ejemplo [1] · El puesto de un pedido de 300

1. Estos son los importes (amount) de la hoja de ventas (Sales), del mayor al menor. Tres pedidos valen 300:

```datos
tablas:
  - nombre: del mayor al menor
    columnas: [lugar, importe]
    filas: [[1, 600], [2, 300], [3, 300], [4, 300], [5, 200], [6, 200], [7, 100], [8, 100]]
    resaltar: {filas: [2, 3, 4]}
descripcion: Los ocho importes son 600, 300, 300, 300, 200, 200, 100 y 100. Están resaltados los tres de 300, en los lugares 2, 3 y 4.
```

2. En A2371 y A2372 de Scratch, la hoja de pruebas, escribe estas fórmulas y pulsa Entrar después de cada una.

```excel probar
=RANK.EQ(300,tSales[amount],0)
=RANK.AVG(300,tSales[amount],0)
```

### Resultado

```text
2
3
```

Vuelve a seleccionar A2371 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=RANK.EQ(300,tSales[amount],0)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['2', '']
    - ['3', '']
    - ['', '']
  desde: A2371
  pestana: Scratch
  mostrar: A2371:B2373
  seleccionar: A2371
descripcion: Excel en la hoja Scratch. A2371, seleccionada, muestra 2, y A2372 muestra 3. La barra de fórmulas contiene =RANK.EQ(300,tSales[amount],0).
```

- RANK.EQ da 2: solo un pedido, el de 600, va delante.
- RANK.AVG da 3, la media de los lugares 2, 3 y 4.

## Comprueba

¿Qué puesto da `=RANK.EQ(200,tSales[amount],0)`? ¿Y con RANK.AVG?

### Respuesta

Con RANK.EQ, el 5: cuatro pedidos valen más. Con RANK.AVG, 5.5, la media de los lugares 5 y 6.

## Error frecuente

Olvidar el orden cuando gana el menor. En una carrera, los tiempos son 12, 15 y 18 minutos. `=RANK.EQ(18,A1:A3)` da 1 si están escritos en A1, A2 y A3: el más lento sale primero. Para una carrera hace falta un 1 al final: `=RANK.EQ(18,A1:A3,1)` da 3.

## Nota

El número tiene que estar en la lista. Si preguntas por el puesto de 250 en estos importes, sale un error (`#N/A`).

## Para recordar

Antes de repartir premios, decide qué haces con los empates.

## Ejercicio

En una carrera, Ana tarda 11 minutos, Luis 14, Eva 11 y Leo 20. Gana quien tarda menos. ¿Qué escribes como tercer argumento? ¿Qué puesto da RANK.EQ a cada persona? ¿Y RANK.AVG a Ana?

### Solución

Un 1, porque el primero es el menor.

- Ana y Eva empatan en el 1.
- Luis es el 3, porque hay dos personas delante.
- Leo es el 4.

RANK.AVG da a Ana 1.5, la media de los lugares 1 y 2, que comparte con Eva.
