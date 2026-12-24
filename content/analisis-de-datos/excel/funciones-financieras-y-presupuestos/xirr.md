---
titulo: XIRR
orden: 45
busqueda: [TIR.NO.PER, tasa interna de retorno con fechas, rentabilidad anual, flujos irregulares]
ensena: tasa-interna-de-retorno-con-fechas
terminos: [XIRR, TIR.NO.PER]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/irr, analisis-de-datos/excel/funciones-financieras-y-presupuestos/xnpv-y-xirr]
referencia: https://support.microsoft.com/es-es/excel/functions/xirr-function
---

## Qué aprenderás

A saber qué porcentaje al año rinde una compra cuando el dinero llega en fechas sueltas.

## Para qué sirve

Compraste el horno en enero de 2026 por 1200. El hotel paga 500 en julio y 900 en enero de 2027. Quieres comparar el horno con una cuenta que da «el 10 % anual». Necesitas que el horno también diga un porcentaje por año.

## Idea intuitiva

Dos autos recorren 60 kilómetros. Uno tarda 30 minutos y el otro, 90. Para compararlos no hace falta que los dos viajen justo una hora: se dice cuánto harían en una hora.

```datos
tablas:
  - nombre: 'la misma distancia'
    columnas: ['auto', 'minutos', 'km por hora']
    filas: [['rojo', '30', '120'], ['azul', '90', '40']]
    resaltar: {columnas: [km por hora]}
descripcion: Dos autos que recorren 60 kilómetros. El rojo tarda 30 minutos, que son 120 kilómetros por hora. El azul tarda 90 minutos, que son 40 kilómetros por hora. Está resaltada la columna de los kilómetros por hora.
```

Con el dinero se hace lo mismo. Dure lo que dure, se dice cuánto rinde en un año.

## Definición precisa

La función **XIRR** (TIR.NO.PER) da la tasa anual con la que XNPV da cero. Necesita dos argumentos, en este orden:

- Los flujos (values): todos, también el primero.
- Las fechas (dates): una por flujo.

Como cuenta los días, su resultado siempre es **anual**, aunque los flujos estén separados por semanas. No es una simple regla de tres, porque lo ganado también gana: un 5 % en medio año no es un 10 % al año, sino un 10.25 %, porque 1.05 × 1.05 = 1.1025.

Igual que IRR, necesita al menos un número negativo y uno positivo.

## Ejemplo [1] · La tasa del horno con fechas

1. Abre dinero.xlsx en la hoja Fechas. Las fechas están en A2:A4 y los flujos, en B2:B4.
2. En A8 escribe XIRR. En B8 escribe `=XIRR(B2:B4,A2:A4)` y pulsa Entrar. Sale 0.206925961, o el mismo número con menos decimales.
3. Selecciona B8. En la cinta (pestaña Inicio, Home), pulsa el botón % y después, dos veces, el de aumentar decimales (Increase Decimal).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: '=XIRR(B2:B4,A2:A4)'
  pestanas: ['Flujos', 'Bici', 'Fechas']
hoja:
  datos:
    - ['fecha', 'flujo']
    - ['1/15/2026', '-1200']
    - ['7/20/2026', '500']
    - ['1/15/2027', '900']
    - ['', '']
    - ['Tasa', '10%']
    - ['XNPV', '94.4776113']
    - ['XIRR', '20.69%']
  desde: A1
  pestana: Fechas
  mostrar: A1:B8
  seleccionar: B8
descripcion: La hoja Fechas con los tres flujos y sus fechas. Tasa 10%, XNPV 94.4776113 y XIRR 20.69%. B8 está seleccionada y su fórmula es =XIRR(B2:B4,A2:A4).
```

Con los pagos del hotel, el horno rinde el 20.69 % anual, más del doble que la cuenta del 10 %. Guarda el libro.

## Comprueba

En la ficha anterior, el hotel retrasaba los 900 hasta enero de 2028. Con esa fecha, XIRR da el 11.30 %. El dinero es el mismo: ¿por qué baja tanto?

### Respuesta

Porque la tasa es por año, y ahora tardas dos en cobrarlo todo. Ganas los mismos 200, pero los repartes en más tiempo.

## Error frecuente

Usar IRR con fechas sueltas. `=IRR(B2:B4)` muestra 10%, que con dos decimales es 9.91%. Parece que el horno rinde lo mismo que la cuenta.

La causa: IRR no ve las fechas. Cree que entre fila y fila pasa el mismo tiempo, y ese 9.91 % es por fila, no por año. Con fechas, usa XIRR.

## Nota

En estas dos funciones cambia el orden: XNPV empieza por la tasa y XIRR, por los flujos. Si en XIRR pones las fechas antes que los flujos, sale un error.

## Para recordar

Desconfía de un porcentaje enorme si solo han pasado unos días. Ganar 1 por cada 100 en una semana es poco dinero, pero al año parece muchísimo.

## Ejercicio

Prestas 1000 a tu primo el 1 de marzo de 2026. Te devuelve 500 el 1 de septiembre de 2026 y 600 el 1 de marzo de 2027.

1. Escribe los tres flujos con su signo.
2. En una hoja nueva, las fechas estarían en A2:A4 y los flujos, en B2:B4. ¿Qué fórmula da la tasa anual?
3. Sale 13.16 %. Una cuenta te daba el 8 %. ¿Hiciste bien?
4. Si en vez de esos dos pagos te devolviera 1100 el 1 de marzo de 2027, ¿qué tasa saldría? Hazlo sin Excel.

### Solución

1. −1000, 500 y 600. Prestar es dinero que sale.
2. `=XIRR(B2:B4,A2:A4)`.
3. Sí: 13.16 es más que 8.
4. El 10 %. Ganas 100 por 1000 en un año justo. Con los dos pagos la tasa era mayor porque recuperabas la mitad antes.
