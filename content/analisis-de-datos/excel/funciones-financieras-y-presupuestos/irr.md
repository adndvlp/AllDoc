---
titulo: IRR
orden: 35
busqueda: [TIR, tasa interna de retorno, rentabilidad, rendimiento, internal rate of return]
ensena: tasa-interna-de-retorno
terminos: [IRR, TIR, tasa interna de retorno]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/npv-e-irr]
referencia: https://support.microsoft.com/es-es/excel/functions/irr-function
---

## Qué aprenderás

A saber qué porcentaje al año rinde una compra.

## Para qué sirve

Con una tasa del 10 %, el horno conviene. Con una del 20 %, no. Si tu hermana te pregunta «¿y cuánto rinde el horno?», con NPV no puedes contestar: siempre necesita que le des tú una tasa. Quieres saber cuál es la suya.

## Idea intuitiva

En el salto de altura se sube el listón poco a poco. Lo pasas a 1.10, lo pasas a 1.15 y lo tiras a 1.20. Lo más alto que puedes saltar, tu límite, está entre 1.15 y 1.20.

El horno también tiene un límite. Su listón es la tasa. Mientras el NPV está por encima de cero, lo pasa:

```grafica
tipo: lineas
titulo: NPV del horno con cada tasa
categorias: ['0 %', '5 %', '10 %', '15 %', '20 %', '25 %']
series: {NPV: [300, 194.56, 101.65, 19.28, -54.17, -120]}
ejes: {horizontal: tasa}
descripcion: Una línea que baja al subir la tasa. Con 0 % el NPV es 300. Con 5 %, 194.56. Con 10 %, 101.65. Con 15 %, 19.28. Con 20 %, ya por debajo de cero, −54.17. Con 25 %, −120. Cruza el cero entre 15 % y 20 %.
```

La línea cruza el cero entre el 15 % y el 20 %. Ese punto exacto es el límite del horno.

## Definición precisa

La **tasa interna de retorno** es la tasa con la que el valor presente neto da cero. Se llama interna porque sale de los propios flujos, sin mirar ninguna cuenta. La función **IRR** (TIR, por sus iniciales) la busca. Le basta un argumento: todos los flujos, en orden y uno por período. Aquí el dinero de hoy sí va en la lista.

Se compara con lo que te daría tu dinero en otro sitio:

- Si la IRR es mayor, la compra conviene.
- Si es menor, no.

Excel la encuentra probando tasas, como tú con el listón. Para que exista, la lista necesita al menos un número negativo y uno positivo. La tasa es del período de las filas: si cada fila es un año, es anual.

## Ejemplo [1] · La tasa del horno

1. Abre dinero.xlsx en la hoja Flujos. Los flujos están en B2, B3 y B4.
2. En A9 escribe IRR. En B9 escribe `=IRR(B2:B4)` y pulsa Entrar. Sale 16%.
3. Para ver decimales, selecciona B9 y pulsa dos veces el botón de aumentar decimales (Increase Decimal), el de los ceros con una flecha hacia la izquierda. Está en la cinta (pestaña Inicio, Home).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: '=IRR(B2:B4)'
  pestanas: ['Flujos', 'Bici']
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
    - ['IRR', '16.26%']
  desde: A1
  pestana: Flujos
  mostrar: A1:B9
  seleccionar: B9
descripcion: La hoja Flujos. Flujos de -1200, 750 y 750. Suma 300, tasa 10%, NPV $101.65 e IRR 16.26%. B9 está seleccionada y su fórmula es =IRR(B2:B4).
```

El horno rinde el 16.26 % anual sobre el dinero que aún no has recuperado. El primer año, 1200 crecen hasta 1395.11. Cobras 750 y quedan dentro 645.11. El segundo año, esos 645.11 crecen hasta 750, justo lo que cobras.

Por eso ganaba a la cuenta del 10 % y perdía contra el vecino del 20 %.

Compruébalo: escribe `=B9` en B7, para usar la IRR como tasa. El NPV de B8 pasa a $0.00. Después escribe otra vez 10% en B7 y guarda.

## Comprueba

Un banco te ofrece el 15 % anual por tus 1200. Sin usar NPV, ¿qué conviene más, el horno o el banco? ¿Y si te ofreciera el 18 %?

### Respuesta

Contra el 15 %, conviene el horno, porque 16.26 es más. Contra el 18 %, conviene el banco.

## Error frecuente

Olvidar el pago de hoy, como se hace en NPV. `=IRR(B3:B4)` da `#NUM!` (`#¡NUM!`).

La causa: solo hay cobros. Recibir dinero sin haber puesto nada no tiene ninguna tasa. Empieza la lista en B2. Si el error sigue, mira si escribiste 1200 sin el signo menos.

## Nota

El porcentaje no dice cuánto dinero ganas. Una compra de 10 que rinde el 50 % te deja 5. Y si los signos cambian más de una vez, por ejemplo porque al final hay que pagar por retirar una máquina, puede haber más de una tasa. En esos casos, decide con NPV.

## Para recordar

Mira primero si las filas son meses o años. Un 2 % mensual y un 2 % anual se escriben igual en la celda.

## Ejercicio

La bici de reparto de la ficha anterior cuesta 500 y deja 200, 250 y 150 en tres años. Si no hiciste la hoja Bici, créala con estos datos y deja vacía la fila 8, que aquí no hace falta:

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
    - ['NPV', '$18.59']
    - ['IRR', '']
  desde: A1
  pestana: Bici
  mostrar: A1:B9
  seleccionar: B9
descripcion: La hoja Bici, con flujos de -500, 200, 250 y 150. Tasa 8%, NPV $18.59 e IRR con la celda B9 vacía y seleccionada.
```

1. ¿Qué fórmula va en B9?
2. Sale 10.13 %. Tu cuenta da el 8 %. ¿Compras la bici?
3. Con una tasa del 9 %, ¿el NPV de la bici será mayor o menor que cero? ¿Y con el 11 %? Contesta sin calcularlo.

### Solución

1. `=IRR(B2:B5)`. Son cuatro flujos, con el de hoy incluido.
2. Sí: 10.13 es más que 8.
3. Con el 9 %, mayor; con el 11 %, menor. El límite de la bici, 10.13 %, queda entre los dos.
