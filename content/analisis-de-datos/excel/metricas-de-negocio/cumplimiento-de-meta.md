---
titulo: Cumplimiento de meta
orden: 50
busqueda: [actual vs target, attainment, desviación, objetivo]
ensena: cumplimiento
terminos: [cumplimiento de meta, cumplimiento de la meta]
requiere: [analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio]
referencia: https://learn.microsoft.com/es-es/dynamics365/business-central/finance-powerbi-kpis
---

## Qué aprenderás

A decir si un resultado llegó a su meta, y por cuánto.

## Para qué sirve

En febrero vendiste 700. ¿Está bien? Con ese número solo no se sabe. Si querías vender 650, sí. Si querías vender 1000, te quedaste lejos.

## Idea intuitiva

Quieres ahorrar 200 para una bici y ya tienes 150. Llevas 150 de 200, el 75 %. Te faltan 50.

```grafica
tipo: columnas
horizontal: true
titulo: Ahorro para la bici
categorias: [meta, ahorrado]
series: {dinero: [200, 150]}
etiquetas: true
descripcion: Dos barras tumbadas. La de lo ahorrado llega a 150 y la de la meta, a 200. A la primera le falta un cuarto para alcanzar a la segunda.
```

## Definición precisa

El **cumplimiento de meta** es el resultado real dividido entre la meta. Un 100 % significa llegar justo. El resultado no es una parte de la meta, así que puede pasar del 100 %.

Para saber la distancia, resta: resultado real − meta. Si sale positivo, te pasaste. Si sale negativo, te faltó.

Pasarse no siempre es bueno. Vender más de lo previsto suele ser buena noticia; gastar más, no. Di siempre cuál de los dos casos es.

## Ejemplo [1] · La meta de febrero

1. En la hoja de metas (Targets), la columna B, target, guarda la meta de cada mes. La columna C, actual, guarda lo que se vendió. Febrero está en la fila 3:

```hoja
datos: excel-ventas@1
pestana: Targets
mostrar: A1:C3
seleccionar: B3:C3
descripcion: La hoja Targets. En la fila 3, febrero, B3 guarda la meta, 650, y C3 guarda la venta real, 700. En la fila 2, enero, la meta es 600 y la venta, 500.
```

2. En Scratch, la hoja de pruebas, escribe la primera fórmula en A2221 y la segunda en A2222. Pulsa Entrar después de cada una. La primera es lo real entre la meta. La segunda es lo real menos la meta.

```excel probar
=Targets!C3/Targets!B3
=Targets!C3-Targets!B3
```

### Resultado

```text
1.076923077
50
```

En la celda verás menos decimales si la columna es estrecha. Selecciona A2221 y pulsa el botón % de la cinta (pestaña Inicio, Home):

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=Targets!C3/Targets!B3'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['108%', '']
    - ['50', '']
    - ['', '']
  desde: A2221
  pestana: Scratch
  mostrar: A2221:B2223
  seleccionar: A2221
descripcion: Excel en la hoja Scratch. A2221, seleccionada, muestra 108%, y A2222 muestra 50. La barra de fórmulas contiene =Targets!C3/Targets!B3.
```

Febrero cumplió el 108 % de su meta: vendió 50 más de lo previsto. Son ventas, así que es buena noticia.

## Comprueba

En enero la meta era 600 y se vendió 500. ¿Qué cumplimiento y qué diferencia salen? ¿Y si juntas los dos meses?

### Respuesta

Enero cumplió el 83 %: 500 ÷ 600 = 0.83. Le faltaron 100: 500 − 600 = −100.

Entre los dos meses se vendió 1200 y la meta era 1250. El cumplimiento es 1200 ÷ 1250 = 0.96, el 96 %, y faltaron 50. Lo que sobró en febrero no tapa lo que faltó en enero.

## Error frecuente

Dividir al revés. `=Targets!B3/Targets!C3` da 0.93, un 93 %. Parece que febrero no llegó, cuando vendió de más. La meta va siempre detrás de la barra (/).

## Para recordar

Antes de medir, decide si pasarte sería bueno o malo.

## Ejercicio

Esta semana querías correr 20 kilómetros y corriste 25. También querías usar el teléfono 10 horas como mucho, y lo usaste 12. Calcula el cumplimiento y la diferencia de cada meta. ¿Las dos salieron bien?

### Solución

- Correr: 25 ÷ 20 = 1.25, el 125 %. Son 5 kilómetros de más. Salió bien.
- Teléfono: 12 ÷ 10 = 1.2, el 120 %. Son 2 horas de más. Salió mal, porque la meta era no pasarse.
