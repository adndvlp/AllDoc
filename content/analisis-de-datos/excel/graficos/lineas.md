---
titulo: Líneas
orden: 30
busqueda: [line chart, tendencia]
ensena: grafico-de-lineas
terminos: [gráfico de líneas, gráficos de líneas, tendencia, Línea con marcadores]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas]
referencia: https://support.microsoft.com/es-es/excel/present-your-data-in-a-scatter-chart-or-a-line-chart
---

## Qué aprenderás

A ver cómo cambia un número a lo largo del tiempo.

## Para qué sirve

Tienes las ventas de seis meses. Con columnas se ve qué mes fue el mejor. Pero tu pregunta es otra: si las ventas suben, bajan o se han estancado.

## Idea intuitiva

En la pared marcas la altura de una niña en cada cumpleaños. Si unes las marcas con una raya, la raya cuenta cómo creció: donde sube mucho, creció mucho.

```grafica
tipo: lineas
titulo: Altura en centímetros
categorias: [5 años, 6 años, 7 años, 8 años]
series: {altura: [108, 114, 120, 131]}
minimo: 100
etiquetas: true
descripcion: Una línea con cuatro puntos que siempre sube. Va de 108 a 114, a 120 y a 131. El último tramo es el que más sube.
```

## Definición precisa

Un **gráfico de líneas** (line chart) pone un punto por cada número y une los puntos en orden. Lo que se lee es la inclinación de la raya: si sube, el número crece; si es plana, no cambia.

La dirección que sigue la raya en conjunto se llama **tendencia** (trend).

Sirve cuando el eje de abajo tiene un orden y los pasos son iguales, como los días o los meses. Como no se comparan longitudes, el eje de los números no tiene que empezar en cero. Míralo de todos modos: si la regla va de 100 a 104, una subida de 2 parece enorme.

## Ejemplo [1] · Ventas de seis meses

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla. Enero y febrero son las ventas de la hoja de metas (Targets); los otros cuatro meses son inventados.

```hoja
datos: [[mes, ventas], [enero, 500], [febrero, 700], [marzo, 650], [abril, 800], [mayo, 900], [junio, 1100]]
pestana: Hoja1
mostrar: A1:B7
seleccionar: A1
descripcion: Una hoja con dos columnas desde A1, mes y ventas. Enero 500, febrero 700, marzo 650, abril 800, mayo 900 y junio 1100.
```

2. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts).
3. A la izquierda elige Línea (Line). Encima de la vista previa, elige Línea con marcadores (Line with Markers), la que lleva un punto en cada número. Al dejar el ratón encima de un dibujo se ve su nombre.

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Circular, Barra]
  subtipo: Línea con marcadores
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Línea, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Línea y el subtipo es Línea con marcadores. Abajo está elegido Aceptar.
```

4. Pulsa Aceptar (OK).

### Resultado

```grafica
tipo: lineas
titulo: ventas
categorias: [enero, febrero, marzo, abril, mayo, junio]
series: {ventas: [500, 700, 650, 800, 900, 1100]}
descripcion: Una línea con seis puntos. Sube de 500 a 700, baja a 650 en marzo y después sube cada mes, a 800, 900 y 1100.
```

- La tendencia es a subir: de 500 en enero a 1100 en junio.
- Marzo es la única bajada, de 700 a 650.
- Hay dos tramos igual de inclinados, los que llegan a febrero y a junio. En cada uno se sube 200.

## Comprueba

¿En cuál de estos dos casos usarías líneas? El total de visitas de cuatro ciudades distintas, o la temperatura de una sala medida cada hora.

### Respuesta

En la temperatura: las horas tienen un orden y van de una en una. Las ciudades no tienen un orden, y unirlas con una raya parecería decir que una se convierte en otra. Para ellas, barras o columnas.

## Error frecuente

Borrar la fila de un mes que no tiene dato. Si abril se quedó sin apuntar y quitas su fila, la raya une marzo con mayo y nadie nota que falta un mes. Deja la fila con el mes escrito y el número en blanco:

```grafica
tipo: lineas
titulo: ventas
categorias: [enero, febrero, marzo, abril, mayo, junio]
series: {ventas: [500, 700, 650, null, 900, 1100]}
descripcion: La misma línea con abril sin punto. La raya se corta después de marzo y vuelve a empezar en mayo, en 900.
```

Ahora el corte avisa de que falta abril. Un cero sería peor: diría que ese mes no se vendió nada.

## Para recordar

Si la raya sola ya cuenta la historia, has elegido bien el dibujo. Para saber si el cambio es grande o pequeño, mira los números.

## Ejercicio

Estas son las visitas de dos tiendas, de lunes a viernes. Antes de dibujarlas, ¿entre qué dos días pasa Norte a tener más visitas que Sur? Compruébalo en la hoja nueva: escribe la tabla desde D1, haz clic en D1 e inserta otro gráfico de Línea con marcadores.

```hoja
datos: [[día, Norte, Sur], [lun, 10, 16], [mar, 12, 15], [mié, 14, 13], [jue, 15, 12], [vie, 17, 11]]
desde: D1
pestana: Hoja1
mostrar: D1:F6
seleccionar: D1
descripcion: Una hoja con tres columnas desde D1, día, Norte y Sur. Lunes 10 y 16, martes 12 y 15, miércoles 14 y 13, jueves 15 y 12, viernes 17 y 11.
```

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

```grafica
tipo: lineas
titulo: Visitas
categorias: [lun, mar, mié, jue, vie]
series: {Norte: [10, 12, 14, 15, 17], Sur: [16, 15, 13, 12, 11]}
descripcion: Dos líneas que se cruzan. Norte sube de 10 a 17 y Sur baja de 16 a 11. El cruce está entre el martes y el miércoles.
```

Entre el martes y el miércoles. El martes Norte tiene 12 y Sur, 15; el miércoles, 14 y 13. Ahí se cruzan las rayas.
