---
titulo: QUARTILE.INC
orden: 55
busqueda: [cuartil, cuartiles, CUARTIL.INC, quartile, Q1, Q3]
ensena: cuartil
terminos: [cuartil, cuartiles, QUARTILE.INC, CUARTIL.INC]
requiere: [analisis-de-datos/excel/graficos/caja-y-bigotes, analisis-de-datos/excel/estadistica-descriptiva/percentile-inc-y-quartile-inc]
referencia: https://support.microsoft.com/es-es/excel/functions/quartile-inc-function
---

## Qué aprenderás

A dividir una lista en cuatro partes y a ver entre qué números se mueve la mitad central.

## Para qué sirve

Buscas piso y te dicen: «Aquí los alquileres van de 500 a 1500». No te sirve. Quieres saber cuánto se paga por un piso corriente, sin contar los más baratos ni los más caros.

## Idea intuitiva

Escribe los datos ordenados en una tira de papel, con la misma distancia entre ellos. El primero va en un extremo y el último, en el otro. Dóblala por la mitad y vuelve a doblarla por la mitad. Al abrirla hay tres pliegues y cuatro partes iguales.

```datos
tablas:
  - nombre: nueve personas por altura
    columnas: [centímetros, pliegue]
    filas: [[150, ''], [155, ''], [160, primero], [165, ''], [170, segundo], [175, ''], [180, tercero], [185, ''], [190, '']]
    resaltar: {filas: [3, 5, 7]}
descripcion: Nueve alturas ordenadas, de 150 a 190 centímetros, de 5 en 5. El primer pliegue cae en 160, el segundo en 170 y el tercero en 180.
```

Entre el primer pliegue y el tercero está la mitad central: va de 160 a 180.

## Definición precisa

Los **cuartiles** (quartiles) son los tres números que caen en los pliegues:

- El primero, Q1, está a un cuarto del camino. Es el percentil 25.
- El segundo, Q2, está a la mitad. Es la mediana.
- El tercero, Q3, está a tres cuartos. Es el percentil 75.

QUARTILE.INC (CUARTIL.INC) lleva la lista y el número del cuartil: 1, 2 o 3. Con 0 da el menor, y con 4, el mayor.

## Ejemplo [1] · Los cuartiles de los importes

1. Estos son los importes (amount) de la hoja de ventas (Sales), ordenados: 100, 100, 200, 200, 300, 300, 300 y 600.
2. En A2351, A2352 y A2353 de Scratch, la hoja de pruebas, escribe estas fórmulas y pulsa Entrar después de cada una.

```excel probar
=QUARTILE.INC(tSales[amount],1)
=QUARTILE.INC(tSales[amount],2)
=QUARTILE.INC(tSales[amount],3)
```

### Resultado

```text
175
250
300
```

Vuelve a seleccionar A2351 para ver su fórmula en la barra:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=QUARTILE.INC(tSales[amount],1)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['175', '']
    - ['250', '']
    - ['300', '']
  desde: A2351
  pestana: Scratch
  mostrar: A2351:B2353
  seleccionar: A2351
descripcion: Excel en la hoja Scratch. A2351, A2352 y A2353 muestran 175, 250 y 300. A2351 está seleccionada y la barra de fórmulas contiene =QUARTILE.INC(tSales[amount],1).
```

De los ocho importes salen 7 pasos, y un cuarto de 7 es 1.75. Con 1 paso estás en 100 y con 2, en 200. Te quedan 0.75 pasos: 0.75 × 100 = 75, y 100 + 75 = 175.

La mitad central de los pedidos va de 175 a 300. Uno de 100 es de los pequeños, y el de 600, de los grandes.

## Comprueba

¿Qué darán `=QUARTILE.INC(tSales[amount],0)` y `=QUARTILE.INC(tSales[amount],4)`? ¿Qué dos funciones que ya conoces dan lo mismo?

### Respuesta

100 y 600, el menor y el mayor. Dan lo mismo MIN y MAX.

## Error frecuente

Escribir 0.75 para pedir el tercer cuartil, como en PERCENTILE.INC. `=QUARTILE.INC(tSales[amount],0.75)` da 100, sin avisar. Excel quita los decimales, se queda con 0 y te da el menor. El tercer cuartil se pide con un 3.

## Nota

En un gráfico de caja y bigotes, los bordes de la caja pueden no coincidir con estos números. Si no cambias nada, Excel los cuenta allí de otra manera.

## Para recordar

Para hablar de un piso, un sueldo o un pedido corriente, di la mediana y los dos cuartiles de los lados.

## Ejercicio

Nueve pisos se alquilan por 500, 900, 550, 650, 600, 700, 1500, 620 y 750. Calcula a mano los tres cuartiles contando pasos, como QUARTILE.INC. ¿Pagar 900 es corriente en este barrio?

### Solución

En orden son 500, 550, 600, 620, 650, 700, 750, 900 y 1500. Hay 8 pasos, así que los pliegues caen a 2, 4 y 6 pasos.

- Q1 es 600.
- Q2 es 650.
- Q3 es 750.

La mitad central va de 600 a 750. Pagar 900 no es lo corriente: solo hay un piso más caro.
