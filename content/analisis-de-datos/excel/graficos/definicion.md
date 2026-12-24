---
titulo: Gráficos
orden: 10
busqueda: [charts, visualización]
ensena: grafico
terminos: [gráfico, gráficos, leyenda, serie de datos, Insertar gráfico, Todos los gráficos]
referencia: https://support.microsoft.com/es-es/excel/get-started/create-a-chart-from-start-to-finish
---

## Qué aprenderás

A convertir una tabla de números en un dibujo y a nombrar sus partes.

## Para qué sirve

La hoja Targets (metas) guarda dos números por mes: cuánto se quería vender y cuánto se vendió. Para saber en qué meses se llegó a la meta, hay que leer los números y compararlos de dos en dos. Con dos meses es fácil. Con doce cansa, y es fácil saltarse uno.

## Idea intuitiva

Tres amigos apilan sus monedas, una pila al lado de otra. No hace falta contarlas para ver quién tiene más: es la pila más alta.

```grafica
tipo: columnas
titulo: Monedas ahorradas
categorias: [Rosa, Iván, Noa]
series: {monedas: [9, 4, 6]}
descripcion: Tres columnas, una por amigo, tan altas como sus monedas. La de Rosa llega a 9, la de Iván a 4 y la de Noa a 6.
```

## Definición precisa

Un **gráfico** (chart) es un dibujo de los números que hay en unas celdas. Cada número se convierte en una altura, un tamaño o una posición. El dibujo sigue unido a las celdas: si cambias un número, el dibujo cambia.

Estas palabras salen en casi todos los gráficos:

- **Eje** (axis): una línea con marcas que sirve de regla. Lo normal es que uno lleve los números y el otro, lo que comparas.
- **Serie de datos** (data series): unos números que se dibujan juntos. Lo normal es que sean los de una misma columna de la hoja y lleven el mismo color.
- **Leyenda** (legend): la lista que dice qué significa cada color.

## Ejemplo [1] · Comparar metas y ventas

1. Haz clic en la pestaña Targets y después en A2. La tabla tiene tres columnas: month (mes), target (lo que se quería vender) y actual (lo que se vendió). Basta con elegir una celda: Excel usa la tabla entera.

```hoja
datos: excel-ventas@1
pestana: Targets
mostrar: A1:C3
seleccionar: A2
descripcion: La hoja Targets. En la fila 2, enero de 2026 tiene 600 en target y 500 en actual. En la fila 3, febrero tiene 650 y 700. Está seleccionada A2.
```

2. En la pestaña Insertar (Insert) de la cinta, pulsa Gráficos recomendados (Recommended Charts):

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Gráficos recomendados
elegir: {cinta: Insertar}
descripcion: La pestaña Insertar elegida en la cinta. Debajo, resaltado, el botón Gráficos recomendados.
```

3. Se abre el cuadro Insertar gráfico (Insert Chart). Pulsa arriba la pestaña Todos los gráficos (All Charts). A la izquierda, elige Columna (Column). En el centro hay una muestra grande del gráfico, la vista previa. Encima de ella hay unos dibujos pequeños: elige el primero, Columna agrupada (Clustered Column):

```interfaz
app: excel-insertar-grafico
resaltar: [pestanas-del-cuadro, tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Circular, Barra]
  subtipo: Columna agrupada
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Columna, botones: Aceptar}
descripcion: El cuadro Insertar gráfico con la pestaña Todos los gráficos elegida. En la lista de tipos, recortada en esta figura, está elegido Columna. El subtipo es Columna agrupada. Abajo está elegido Aceptar.
```

4. Pulsa Aceptar (OK). El gráfico queda encima de las celdas, como un papel suelto. Si tapa la tabla, arrástralo desde una zona blanca del propio gráfico.
5. Encima de las columnas pone Título del gráfico (Chart Title). Haz clic ahí, escribe Meta y venta y pulsa Entrar. Es posible que, mientras escribes, las letras solo se vean en la barra de fórmulas.

### Resultado

```grafica
tipo: columnas
titulo: Meta y venta
categorias: ['2026-01-01', '2026-02-01']
series: {target: [600, 650], actual: [500, 700]}
fuente: {datos: excel-ventas@1, pestana: Targets, etiqueta: month, valor: [target, actual]}
partes: [titulo, eje-vertical, eje-horizontal, serie, leyenda]
descripcion: Dos grupos de dos columnas. En enero, target llega a 600 y actual a 500. En febrero, target llega a 650 y actual a 700. Cinco números señalan el título, el eje vertical, el eje horizontal, una serie y la leyenda.
```

- La altura de cada columna se lee en el eje de la izquierda. Abajo está el mes: 2026-01-01 es enero y 2026-02-01, febrero.
- Enero: la meta era 600 y se vendieron 500. No se llegó.
- Febrero: la meta era 650 y se vendieron 700. Se superó.
- Hay dos series, target y actual. La leyenda dice de qué color es cada una.

## Comprueba

Este gráfico cuenta las horas de estudio de tres días. ¿Cuántas series tiene y dónde lo ves? ¿Qué día se estudió más en la segunda semana que en la primera?

```grafica
tipo: columnas
titulo: Horas de estudio
categorias: [lunes, martes, jueves]
series: {semana 1: [2, 1, 3], semana 2: [1, 2, 3]}
descripcion: Tres grupos de dos columnas. El lunes, 2 horas en la semana 1 y 1 en la semana 2. El martes, 1 y 2. El jueves, 3 y 3.
```

### Respuesta

Dos: lo dice la leyenda, semana 1 y semana 2. El martes, con 2 horas en lugar de 1. El lunes bajó y el jueves fue igual.

## Error frecuente

Incluir la fila del total en el gráfico. Aquí se ha dibujado también la suma de las tres tiendas:

```grafica
tipo: columnas
titulo: Ventas por tienda
categorias: [Norte, Sur, Este, Total]
series: {ventas: [20, 14, 17, 51]}
descripcion: Cuatro columnas. Norte 20, Sur 14, Este 17 y Total 51. La del total es tan alta que las otras tres se ven pequeñas.
```

El total no es una tienda más: es la suma de las tres. Su columna encoge a las otras y cuesta ver sus diferencias.

Para dejarlo fuera, no basta con elegir una celda, porque Excel usaría la tabla entera. Antes de insertar el gráfico, selecciona desde los encabezados hasta la última tienda, sin la fila del total.

## Para recordar

Escribe la pregunta antes de insertar el dibujo. Si no responde a ninguna, sobra.

A simple vista se ve quién gana. Para saber por cuánto, vuelve a la tabla.

## Ejercicio

Llega una corrección: en febrero se vendieron 600, no 700. ¿Cuál de las cuatro columnas del gráfico cambia de número? ¿Se sigue llegando a la meta de febrero? Piénsalo. Después escribe 600 en C3 de Targets, pulsa Entrar y mira el gráfico.

Al acabar, escribe otra vez 700 en C3. Borra el gráfico: haz clic en su borde y pulsa la tecla de suprimir (Supr).

### Solución

```grafica
tipo: columnas
titulo: Meta y venta
categorias: ['2026-01-01', '2026-02-01']
series: {target: [600, 650], actual: [500, 600]}
descripcion: El mismo gráfico con actual en 600 en febrero. En los dos meses, la columna de actual queda por debajo de la de target.
```

Solo cambia la columna actual de febrero, de 700 a 600, sin tocar el gráfico. Ya no se llega: 600 es menos que 650.

Excel también ajusta el eje él solo: antes llegaba a 800 y ahora puede llegar a 700. Por eso las otras tres columnas se ven algo más altas, aunque valen lo mismo.
