---
titulo: Dispersión
orden: 40
busqueda: [scatter, correlación]
ensena: grafico-de-dispersion
terminos: [gráfico de dispersión, gráficos de dispersión, Títulos del eje]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas]
referencia: https://support.microsoft.com/es-es/excel/present-your-data-in-a-scatter-chart-or-a-line-chart
---

## Qué aprenderás

A dibujar parejas de números para ver si se mueven juntos.

## Para qué sirve

Sospechas que, cuando un producto es caro, la gente compra menos unidades. Cada pedido tiene los dos números, el precio y la cantidad. Quieres ver los dos a la vez, pedido por pedido.

## Idea intuitiva

En el suelo de una plaza hay baldosas. Todos salen de la misma esquina. Le dices a cada persona: camina hacia la derecha tantos pasos como años tienes y, después, hacia el fondo tantos como hermanos tienes. Desde un balcón, el fondo se ve arriba. Miras si los mayores acaban más arriba.

```grafica
tipo: dispersion
titulo: Personas en la plaza
puntos: [[8, 1], [10, 0], [30, 2], [45, 3], [62, 5], [70, 4]]
ejes: {horizontal: años, vertical: hermanos}
descripcion: Seis puntos, uno por persona. Los de la izquierda, con 8 y 10 años, están abajo, con 1 y 0 hermanos. Los de la derecha, con 62 y 70 años, están arriba, con 5 y 4.
```

## Definición precisa

Un **gráfico de dispersión** (scatter chart) pone un punto por cada pareja de números. El primer número dice cuánto a la derecha va el punto y el segundo, cuánto arriba. Los dos ejes llevan números.

Lo que se mira es la forma del conjunto. Si los puntos suben hacia la derecha, los dos números crecen a la vez. Si bajan, uno crece cuando el otro disminuye. Si no hay forma, no se ve relación.

## Ejemplo [1] · Precio y cantidad

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. Los datos salen de la hoja de ventas (Sales), así que se copian.
2. Ve a esa hoja, selecciona F1:F9 y pulsa las teclas Ctrl y C a la vez para copiar. Vuelve a la hoja nueva, haz clic en A1 y pulsa Ctrl y V para pegar. Es unit_price, el precio de una unidad.
3. Vuelve a la hoja de ventas, copia E1:E9 y pégalo en B1 de la hoja nueva. Es quantity, la cantidad de unidades. La hoja queda así:

```hoja
datos: [[unit_price, quantity], [100, 2], [300, 1], [300, 2], [100, 3], [50, 2], [50, 4], [300, 1], [50, 2]]
pestana: Hoja1
mostrar: A1:B9
seleccionar: A1
descripcion: Una hoja con dos columnas, unit_price y quantity, y ocho filas. 100 y 2, 300 y 1, 300 y 2, 100 y 3, 50 y 2, 50 y 4, 300 y 1, 50 y 2.
```

4. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts).
5. A la izquierda elige X Y (Dispersión), en inglés X Y (Scatter). La primera columna da la posición hacia la derecha, X, y la segunda, la altura, Y. Elige el primer dibujo, el de puntos sueltos:

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Circular, Barra, X Y (Dispersión)]
  subtipo: Dispersión
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: X Y (Dispersión), botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido X Y (Dispersión) y el subtipo es Dispersión. Abajo está elegido Aceptar.
```

6. Pulsa Aceptar (OK). Nadie sabrá qué mide cada eje si no lo pones. Con el gráfico seleccionado, pulsa el botón + que sale a su derecha. Se abre una lista con las piezas del gráfico (Elementos de gráfico, Chart Elements). Marca Títulos del eje (Axis Titles):

```interfaz
app: excel-elementos-de-grafico
resaltar: elementos
valores:
  elementos: [☑ Ejes, ☑ Títulos del eje, ☑ Título del gráfico, ☐ Leyenda]
descripcion: El botón Elementos de gráfico y su lista, recortada. Están marcados Ejes, Títulos del eje y Título del gráfico. Leyenda está sin marcar.
```

7. Aparecen dos textos que dicen Título del eje. Haz clic en el de abajo, escribe Precio y pulsa Entrar. Haz lo mismo con el de la izquierda y escribe Cantidad.

### Resultado

```grafica
tipo: dispersion
titulo: quantity
puntos: [[100, 2], [300, 1], [300, 2], [100, 3], [50, 2], [50, 4], [300, 1], [50, 2]]
ejes: {horizontal: Precio, vertical: Cantidad}
descripcion: Seis puntos visibles. Con precio 50 hay puntos en 2 y 4 unidades. Con precio 100, en 2 y 3. Con precio 300, en 1 y 2.
```

- A la izquierda, lo barato, hay pedidos de hasta 4 unidades. A la derecha, con precio 300, nadie pide más de 2.
- Hay ocho pedidos y solo se ven seis puntos. Dos parejas se repiten, 300 con 1 y 50 con 2, y un punto tapa a otro igual.
- Parece que lo caro se pide menos, pero ocho pedidos son muy pocos para asegurarlo.
- Arriba pone quantity, el encabezado de la segunda columna. Puedes hacer clic ahí y escribir otro título.

## Comprueba

Una frutería apunta la temperatura de cada día y los helados que vende. Un punto está en 30 hacia la derecha y 12 hacia arriba, con la temperatura en el eje de abajo. ¿Qué pasó ese día?

### Respuesta

Hizo 30 grados y se vendieron 12 helados. Primero se lee el eje de abajo y después, el de la izquierda.

## Error frecuente

Elegir Línea en lugar de X Y (Dispersión). Con los mismos datos sale esto:

```grafica
tipo: lineas
titulo: Título del gráfico
categorias: ['1', '2', '3', '4', '5', '6', '7', '8']
series: {unit_price: [100, 300, 300, 100, 50, 50, 300, 50], quantity: [2, 1, 2, 3, 2, 4, 1, 2]}
descripcion: Dos líneas sobre los números del 1 al 8. La de unit_price sube y baja entre 50 y 300. La de quantity está pegada al cero.
```

Excel ha dibujado una línea por columna. Abajo no está el precio, sino el orden: 1 es el primer pedido y 8, el último. Las parejas se han perdido.

## Para recordar

Que dos cosas se muevan juntas no demuestra que una cause la otra. Puede haber una tercera detrás de las dos.

## Ejercicio

Cinco estudiantes apuntan sus horas de estudio y su nota. Escribe la tabla en la hoja nueva, desde D1. Haz clic en D1 e inserta otro gráfico de dispersión. ¿Qué forma tienen los puntos? ¿Cuál se sale de esa forma?

```hoja
datos: [[horas, nota], [1, 3], [2, 5], [4, 7], [5, 9], [6, 2]]
desde: D1
pestana: Hoja1
mostrar: D1:E6
seleccionar: D1
descripcion: Una hoja con dos columnas desde D1, horas y nota. 1 y 3, 2 y 5, 4 y 7, 5 y 9, 6 y 2.
```

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

```grafica
tipo: dispersion
titulo: nota
puntos: [[1, 3], [2, 5], [4, 7], [5, 9], [6, 2]]
ejes: {horizontal: Horas, vertical: Nota}
descripcion: Cuatro puntos suben hacia la derecha, de 1 hora con un 3 a 5 horas con un 9. El quinto está abajo a la derecha, 6 horas con un 2.
```

Cuatro puntos suben: con más horas, más nota. Se sale quien estudió 6 horas y sacó un 2. El gráfico no dice por qué; dice a quién preguntar.
