---
titulo: Detección de valores atípicos
orden: 80
busqueda: [outlier, IQR, atípicos, valores extremos]
ensena: deteccion-de-valores-atipicos
terminos: [rango intercuartílico, IQR]
requiere: [analisis-de-datos/excel/graficos/caja-y-bigotes, analisis-de-datos/excel/estadistica-descriptiva/cuartiles, analisis-de-datos/excel/matrices-dinamicas/filter]
referencia: https://support.microsoft.com/es-es/excel/functions/quartile-inc-function
---

## Qué aprenderás

A encontrar con fórmulas los números que están demasiado lejos de los demás.

## Para qué sirve

Tienes diez mil pedidos y quieres revisar los raros. En un gráfico de caja y bigotes verías puntos sueltos, pero no qué pedidos son. Y si cada persona decide a ojo qué es raro, cada una dará una lista distinta.

## Idea intuitiva

La caja del gráfico es una casa, y a cada lado tiene un jardín que mide una casa y media. Donde acaba el jardín hay una valla. Quien está fuera de la valla está demasiado lejos.

```grafica
tipo: caja
titulo: Tiempos de entrega
datos: {minutos: [10, 12, 15, 15, 20, 22, 25, 30, 30, 35, 60]}
partes: [atipico, caja]
descripcion: Una caja de 15 a 30 minutos y un punto suelto en 60. Dos números señalan el punto y la caja.
```

Esta caja va de 15 a 30, así que mide 15. El jardín mide 22.5, y la valla de arriba está en 30 + 22.5 = 52.5. La entrega de 60 minutos queda fuera.

## Definición precisa

El **rango intercuartílico** (en inglés, IQR) es el tercer cuartil menos el primero. Aquí un rango no son celdas, sino una distancia. Los dos cuartiles se calculan con QUARTILE.INC.

Con él se ponen las dos vallas, que aquí se llaman límites. Un número es atípico si se cumple una de estas dos cosas:

- Es menor que el límite bajo, Q1 − 1.5 × IQR.
- Es mayor que el límite alto, Q3 + 1.5 × IQR.

El 1.5 es una costumbre, no una ley. Lo importante es fijar los límites antes de mirar quién queda fuera.

## Ejemplo [1] · Los pedidos demasiado grandes

1. Estos son los importes (amount) de la hoja de ventas (Sales), ordenados: 100, 100, 200, 200, 300, 300, 300 y 600.
2. En A2381 de Scratch, la hoja de pruebas, pide el primer cuartil, y en A2382, el tercero. Son las dos primeras fórmulas del bloque. Pulsa Entrar después de cada una. Dan 175 y 300.
3. Calcula los límites con esos dos números:

```datos
tablas:
  - nombre: los límites
    columnas: [qué, cuenta, da]
    filas: [[IQR, 300 − 175, 125], ['1.5 × IQR', 1.5 × 125, 187.5], [límite bajo, 175 − 187.5, −12.5], [límite alto, 300 + 187.5, 487.5]]
    resaltar: {filas: [3, 4]}
descripcion: El IQR es 300 − 175 = 125. Una vez y media son 187.5. El límite bajo es 175 − 187.5 = −12.5, y el alto, 300 + 187.5 = 487.5.
```

4. Ningún importe baja de −12.5, así que solo hay que buscar por arriba. En A2383 escribe la tercera fórmula y pulsa Entrar. FILTER (FILTRAR) deja los números de pedido (order_id) cuyo importe pasa de 487.5. Si no hubiera ninguno, escribiría Ninguno.

```excel probar
=QUARTILE.INC(tSales[amount],1)
=QUARTILE.INC(tSales[amount],3)
=FILTER(tSales[order_id],tSales[amount]>487.5,"Ninguno")
```

### Resultado

```text
175
300
103
```

Vuelve a seleccionar A2383 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=FILTER(tSales[order_id],tSales[amount]>487.5,"Ninguno")'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['175', '']
    - ['300', '']
    - ['103', '']
  desde: A2381
  pestana: Scratch
  mostrar: A2381:B2383
  seleccionar: A2383
descripcion: Excel en la hoja Scratch. A2381, A2382 y A2383 muestran 175, 300 y 103. A2383 está seleccionada y la barra de fórmulas contiene =FILTER(tSales[order_id],tSales[amount]>487.5,"Ninguno").
```

Solo sale el pedido 103, el de 600.

## Comprueba

Con estos mismos límites, ¿marcarías un pedido de 480? ¿Y uno de 500?

### Respuesta

El de 480, no: queda por debajo de 487.5. El de 500, sí.

## Error frecuente

Borrar lo que sale sin mirarlo. Puede ser un error al escribir o un caso real. El pedido 103 son 2 unidades de 300, y la cuenta está bien: alguien pidió dos monitores y después canceló el pedido. Si lo borras, pierdes un dato verdadero.

## Nota

FILTER está en Microsoft 365, Excel 2021 y Excel 2024. Si los datos van a cambiar, escribe en A2383 el límite con las celdas de los cuartiles en lugar de 487.5: `=FILTER(tSales[order_id],tSales[amount]>A2382+1.5*(A2382-A2381),"Ninguno")`.

La caja del gráfico cuenta los cuartiles de otra manera y puede salir algo distinta. Usa siempre el mismo método para todos los datos.

## Para recordar

En una lista muy larga casi siempre sale alguno, aunque todo vaya bien.

## Ejercicio

Nueve personas esperaron 15, 12, 45, 16, 10, 14, 18, 22 y 20 minutos. Cuenta los pasos, como QUARTILE.INC, y calcula a mano los dos límites. ¿Hay algún valor atípico? Con esos mismos límites, ¿lo sería alguien que esperó 2 minutos?

### Solución

En orden son 10, 12, 14, 15, 16, 18, 20, 22 y 45. Hay 8 pasos: Q1 está a 2 pasos y es 14, y Q3 está a 6 pasos y es 20.

- El rango intercuartílico es 20 − 14 = 6, y una vez y media son 9.
- El límite de abajo es 14 − 9 = 5.
- El límite de arriba es 20 + 9 = 29.

El 45 es atípico, porque pasa de 29. Alguien con 2 minutos también lo sería, porque baja de 5.
