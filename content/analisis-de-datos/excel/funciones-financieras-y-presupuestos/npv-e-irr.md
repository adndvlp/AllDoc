---
titulo: NPV
orden: 30
busqueda: [VNA, TIR, inversión, valor presente neto, valor actual neto, VAN, VPN]
ensena: valor-presente-neto
terminos: [NPV, VNA, valor presente neto]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion, analisis-de-datos/excel/funciones-financieras-y-presupuestos/valor-presente, analisis-de-datos/excel/formulas-y-operadores/argumentos-y-funciones]
referencia: https://support.microsoft.com/es-es/excel/functions/npv-function
---

## Qué aprenderás

A saber si una compra deja más dinero que tenerlo en una cuenta.

## Para qué sirve

El horno cuesta 1200 hoy y te dará 750 cada uno de los dos años siguientes. Sumado, te deja 300. Pero esos 1200 también podrían estar en una cuenta al 10 % anual. ¿Ganas más con el horno o con la cuenta?

## Idea intuitiva

Tienes 10 dólares y 10 euros. No dices «tengo 20»: primero pasas todo a una sola moneda y después sumas.

El dinero de años distintos es como dinero de países distintos. Primero lo pasas todo a dinero de hoy, con el valor presente, y después lo sumas. Por ejemplo, pagas 160 hoy y cobras 100 dentro de un año y otros 100 dentro de dos, con el 10 %:

```datos
tablas:
  - nombre: 'pasar todo a hoy'
    columnas: ['año', 'flujo', 'hoy vale']
    filas: [['0', '−160', '−160.00'], ['1', '100', '90.91'], ['2', '100', '82.64']]
    resaltar: {columnas: [hoy vale]}
descripcion: Tres flujos con lo que valen hoy al 10 %. Año 0, menos 160, que hoy valen menos 160. Año 1, 100, que hoy valen 90.91. Año 2, 100, que hoy valen 82.64. Está resaltada la columna de lo que valen hoy.
```

La última columna ya se puede sumar: 13.55.

## Definición precisa

El **valor presente neto** (net present value) es la suma de todos los flujos después de pasarlos a dinero de hoy. Se llama neto porque ya lleva restado lo que pagas. Se compara con cero:

- Más de cero: la compra te deja más que la cuenta.
- Cero: te deja lo mismo.
- Menos de cero: te deja menos.

La función **NPV** (VNA) hace casi todo el trabajo. Recibe la tasa de un período y los flujos en orden, uno por período. Da por hecho que el primero de la lista llega al final del primer período. Por eso el dinero de hoy no entra en la lista: se suma aparte.

valor presente neto = NPV(tasa, flujos desde el año 1) + flujo de hoy

## Ejemplo [1] · Evaluar inversión

1. Abre dinero.xlsx (Archivo > Abrir; en inglés, File > Open) y haz clic en la pestaña Flujos. Tiene −1200, 750 y 750 en B2, B3 y B4.
2. En A7 escribe Tasa y en B7, 10%. Es lo que te daría la cuenta.
3. En A8 escribe NPV. En B8 escribe `=NPV(B7,B3:B4)+B2` y pulsa Entrar. B7 es la tasa, B3:B4 son los flujos de los años 1 y 2, y B2 es el pago de hoy, que ya es negativo.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: '=NPV(B7,B3:B4)+B2'
  pestanas: ['Flujos']
hoja:
  datos:
    - ['año', 'flujo']
    - ['0', '-1200']
    - ['1', '750']
    - ['2', '750']
    - ['', '']
    - ['Suma', '300']
    - ['Tasa', '10%']
    - ['NPV', '$101.65']
  desde: A1
  pestana: Flujos
  mostrar: A1:B8
  seleccionar: B8
descripcion: La hoja Flujos. Flujos de -1200, 750 y 750. Suma, 300. Tasa, 10%. NPV, $101.65. B8 está seleccionada y su fórmula es =NPV(B7,B3:B4)+B2.
```

Los 750 del primer año valen hoy 681.82, y los del segundo, 619.83. Suman 1301.65. Quita los 1200 y quedan 101.65. El signo de moneda lo pone Excel, como en PMT, y el tuyo puede ser otro.

El horno conviene: te deja lo mismo que la cuenta y, además, 101.65 de hoy. Guarda el libro.

## Comprueba

Un vecino te propone otra cosa: si le prestas los 1200, te paga el 20 % al año. Escribe 20% en B7. ¿Qué sale y qué te conviene? Después vuelve a escribir 10%.

### Respuesta

Sale −54.17. Es menos de cero: con esa tasa, el horno te deja menos que el vecino. El horno no ha cambiado; ha cambiado con qué lo comparas.

## Error frecuente

Meter el pago de hoy en la lista. `=NPV(B7,B2:B4)` da 92.41 y no avisa de nada.

La causa: NPV cree que el primer número llega dentro de un año. Trata el pago de hoy como si fuera del año que viene y retrasa también los demás. Deja B2 fuera y súmalo.

## Nota

Si un año no hay dinero, escribe 0. NPV se salta las celdas vacías, y los flujos que vienen después se adelantan un año.

## Para recordar

Este resultado solo es tan bueno como los flujos que imaginaste. Prueba también con unos ingresos peores antes de comprar nada.

## Ejercicio

Una bici de reparto cuesta 500. Te dejaría 200 el primer año, 250 el segundo y 150 el tercero. En dinero.xlsx añade una hoja con el botón + (Nueva hoja), llámala Bici y escribe esto:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: ''
  pestanas: ['Flujos', 'Bici']
hoja:
  datos:
    - ['año', 'flujo']
    - ['0', '-500']
    - ['1', '200']
    - ['2', '250']
    - ['3', '150']
    - ['', '']
    - ['Tasa', '8%']
    - ['NPV', '']
  desde: A1
  pestana: Bici
  mostrar: A1:B8
  seleccionar: B8
descripcion: 'La hoja Bici, con los flujos de los años 0 a 3: -500, 200, 250 y 150. En la fila 7, Tasa y 8%. En la fila 8, NPV, con la celda B8 vacía y seleccionada.'
```

1. ¿Qué fórmula va en B8?
2. ¿Qué sale con el 8 %? ¿Y con el 12 %?
3. ¿En qué caso compras la bici?

Al terminar, deja 8% en B7 y guarda el libro: usarás esta hoja en la ficha siguiente.

### Solución

1. `=NPV(B7,B3:B5)+B2`. La lista empieza en el año 1.
2. Con el 8 %, 18.59. Con el 12 %, −15.36.
3. Si tu dinero puede ganar el 8 % en otro sitio, cómprala. Si puede ganar el 12 %, no.
