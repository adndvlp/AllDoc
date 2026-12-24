---
titulo: Margen bruto
orden: 100
busqueda: [gross margin, profit, margen, rentabilidad, beneficio]
ensena: margen-bruto
terminos: [margen bruto, beneficio bruto]
referencia: https://learn.microsoft.com/es-es/dynamics365/business-central/finance-powerbi-kpis
---

## Qué aprenderás

A calcular cuánto te queda de lo que cobras, después de pagar lo que vendiste.

## Para qué sirve

En enero vendiste 500. ¿Eso es lo que ganaste? No, porque antes tuviste que comprar esos productos. Si te costaron 490, casi no ganaste nada.

## Idea intuitiva

Vendes un sándwich a 5. El pan y el relleno te costaron 3. Te quedan 2.

```grafica
tipo: circular
titulo: Los 5 que cobras por un sándwich
valores: [[Ingredientes, 3], [Te quedan, 2]]
etiquetas: [nombre, valor]
descripcion: Un círculo que representa los 5 cobrados. Los ingredientes ocupan 3 partes y lo que te queda ocupa 2.
```

De cada 5 que cobras te quedan 2: el 40 %.

## Definición precisa

Hacen falta dos números. Los ingresos son el dinero que cobras por vender. El coste directo es lo que pagaste por eso mismo que vendiste.

- El **beneficio bruto** (gross profit) es ingresos − coste directo. Es una cantidad de dinero.
- El **margen bruto** (gross margin) es ese beneficio dividido entre los ingresos. Es un porcentaje, y dice cuánto te queda de cada 100 que cobras.

«Bruto» avisa de que aún faltan gastos por restar, como el alquiler, los sueldos y los impuestos.

## Ejemplo [1] · El margen de enero

1. Los ingresos son 500, las ventas de enero. Están en C2 de la hoja de metas (Targets). El libro no guarda lo que costaron los productos, así que usa un coste inventado de 350.
2. En A2271 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. LET guarda los dos números con su nombre y termina con la cuenta.

```excel probar
=LET(ingreso,Targets!C2,coste,350,(ingreso-coste)/ingreso)
```

### Resultado

```text
0.3
```

Vuelve a seleccionar A2271 y pulsa el botón % de la cinta (pestaña Inicio, Home):

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=LET(ingreso,Targets!C2,coste,350,(ingreso-coste)/ingreso)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['30%', '']
    - ['', '']
    - ['', '']
  desde: A2271
  pestana: Scratch
  mostrar: A2271:B2273
  seleccionar: A2271
descripcion: Excel en la hoja Scratch. A2271, seleccionada, muestra 30%. La barra de fórmulas contiene =LET(ingreso,Targets!C2,coste,350,(ingreso-coste)/ingreso).
```

El beneficio bruto es 500 − 350 = 150, y 150 ÷ 500 = 0.3. De cada 100 que cobras te quedan 30.

## Comprueba

Haces una rebaja y cobras 400 por los mismos productos, que te siguen costando 350. Antes de calcular, ¿crees que el margen baja un poco o mucho? ¿Cuánto vale?

### Respuesta

Baja mucho, al 12.5 %: (400 − 350) ÷ 400 = 50 ÷ 400. La rebaja fue de 100, y salió entera de los 150 que te quedaban.

## Error frecuente

Dividir entre el coste. 150 ÷ 350 = 0.43, y ese 43 % no es el margen: dice cuánto añadiste a lo que te costó.

El fallo se paga al poner precios. Quieres un margen del 30 % y le sumas un 30 % al coste: 350 + 105 = 455. Pero 105 ÷ 455 = 0.23, y tu margen es del 23 %.

Si te tiene que quedar el 30 %, el coste es el otro 70 % del precio: 350 ÷ 0.7 = 500.

## Nota

La hoja de productos (Products) guarda el precio al que vende la tienda. No lo uses como coste: el coste es lo que la tienda pagó.

LET está en Microsoft 365, Excel 2021 y Excel 2024.

## Para recordar

Vender mucho y ganar poco es posible. Mira siempre los dos números.

## Ejercicio

Una panadería cobra 200 por el pan, que le cuesta 120. Cobra 100 por las tartas, que le cuestan 40. Calcula cuánto dinero le deja cada producto y qué margen tiene. ¿Gana el mismo en las dos cuentas?

### Solución

- Pan: 200 − 120 = 80. Margen: 80 ÷ 200 = 40 %.
- Tartas: 100 − 40 = 60. Margen: 60 ÷ 100 = 60 %.

No gana el mismo. El pan deja más dinero, porque vende el doble. Las tartas tienen más margen: de cada 100 que cobra por ellas le quedan 60, y por el pan, 40.
