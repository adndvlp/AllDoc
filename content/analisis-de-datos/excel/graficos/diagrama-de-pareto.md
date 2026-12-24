---
titulo: Diagrama de Pareto
orden: 72
busqueda: [Pareto chart, causas principales]
ensena: pareto
terminos: [diagrama de Pareto, diagramas de Pareto, porcentaje acumulado, Pareto]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas, analisis-de-datos/excel/graficos/combinado-y-eje-secundario, analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como]
referencia: https://support.microsoft.com/es-ES/Excel/create-a-pareto-chart
---

## Qué aprenderás

A encontrar las pocas causas que explican la mayor parte de un problema.

## Para qué sirve

Los clientes devuelven pedidos por cinco motivos y no puedes arreglarlos todos a la vez. Quieres saber cuáles atacar primero y cuánto problema quitarías.

## Idea intuitiva

Vas a vaciar un trastero. Empiezas por la caja más grande y sigues con la segunda. Con dos cajas fuera ya has liberado casi todo el sitio; las demás apenas se notan.

```grafica
tipo: columnas
titulo: Espacio que ocupa cada caja
categorias: [caja 1, caja 2, caja 3, caja 4]
series: {espacio: [6, 3, 1, 1]}
descripcion: Cuatro columnas de mayor a menor. La caja 1 ocupa 6, la caja 2 ocupa 3 y las cajas 3 y 4, 1 cada una.
```

## Definición precisa

Un **diagrama de Pareto** (Pareto chart) junta dos dibujos:

- Columnas ordenadas de mayor a menor. Se leen a la izquierda.
- Una línea con el **porcentaje acumulado** (cumulative percentage). Se lee a la derecha.

El porcentaje acumulado dice qué parte del total llevas sumada al llegar a una columna, con ella incluida. Se calcula en tres pasos: suma esa columna y todas las de su izquierda, divide entre el total y multiplica por 100. En la última siempre es el 100 %.

## Ejemplo [1] · Motivos de devolución

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla. No hace falta ordenarla:

```hoja
datos: [[motivo, casos], [Talla, 60], [Color, 12], [Roto, 90], [Otro, 8], [Tarde, 30]]
pestana: Hoja1
mostrar: A1:B6
seleccionar: A1
descripcion: Una hoja con dos columnas desde A1, motivo y casos. Talla 60, Color 12, Roto 90, Otro 8 y Tarde 30.
```

2. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts).
3. A la izquierda elige Histograma (Histogram). Excel guarda ahí el Pareto, aunque abajo lleva nombres y no tramos. Es el segundo de los dibujos que hay encima de la vista previa. Elígelo y pulsa Aceptar (OK).

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Histograma, Cascada]
  subtipo: Pareto
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Histograma, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Histograma y el subtipo es Pareto. Abajo está elegido Aceptar.
```

### Resultado

```grafica
tipo: pareto
titulo: Título del gráfico
valores: [[Talla, 60], [Color, 12], [Roto, 90], [Otro, 8], [Tarde, 30]]
etiquetas: true
descripcion: Cinco columnas de mayor a menor, Roto 90, Talla 60, Tarde 30, Color 12 y Otro 8. Una línea sube del 45 % al 75 %, al 90 %, al 96 % y al 100 %.
```

- Excel ha ordenado los motivos: primero Roto y después Talla.
- En total hay 200 devoluciones. Roto y Talla juntos son 90 + 60 = 150.
- La línea sobre Talla marca el 75 %, porque 150 ÷ 200 × 100 = 75.
- Si arreglas esos dos motivos de cinco, quitas tres de cada cuatro devoluciones.

## Comprueba

En el gráfico anterior, ¿qué porcentaje marca la línea sobre Tarde y qué quiere decir?

### Respuesta

El 90 %. Los tres primeros motivos, Roto, Talla y Tarde, son 90 + 60 + 30 = 180 de las 200 devoluciones: 180 ÷ 200 × 100 = 90.

## Error frecuente

Leer la línea como si fuera el porcentaje de cada motivo. Sobre Talla marca el 75 %, y es fácil decir que «el 75 % se devuelve por la talla». No es así: ese 75 % incluye también a Roto.

Para saber la parte de un solo motivo, usa su columna. La de Talla es 60 y el total, 200: 60 ÷ 200 × 100 = 30. Por la talla se devuelve el 30 %.

## Para recordar

Este dibujo ordena por tamaño, no por gravedad. Un motivo raro puede ser el más urgente.

## Ejercicio

Estas son las ventas de tres productos: Cable 400, Monitor 1200 y Mouse 500. Di en qué orden saldrán las columnas y calcula los tres porcentajes acumulados. Usa los tres pasos de la definición.

Compruébalo en la hoja nueva: escribe la tabla desde D1, haz clic en D1 e inserta otro Pareto. La línea no lleva escritos los porcentajes; mira si sus puntos quedan más o menos a la altura de los tuyos.

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

```grafica
tipo: pareto
titulo: Ventas por producto
valores: [[Cable, 400], [Monitor, 1200], [Mouse, 500]]
etiquetas: true
descripcion: Tres columnas, Monitor 1200, Mouse 500 y Cable 400. La línea sube del 57 % al 81 % y al 100 %.
```

Monitor, Mouse y Cable. El total es 2100.

- Monitor: 1200 ÷ 2100 × 100 = 57.14, el 57 %.
- Con Mouse: 1700 ÷ 2100 × 100 = 80.95, el 81 %.
- Con Cable: 2100 ÷ 2100 × 100 = 100, el 100 %.
