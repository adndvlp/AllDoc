---
titulo: Histograma
orden: 70
busqueda: [histogram, pareto, boxplot]
ensena: histograma
terminos: [histograma, histogramas, Ancho del rango]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas]
referencia: https://support.microsoft.com/es-es/office/crear-un-histograma-85680173-064b-4024-b39d-80f17ff2f4e8
---

## Qué aprenderás

A ver qué tamaños son los más frecuentes en una lista de números.

## Para qué sirve

¿Cómo son tus pedidos: casi todos pequeños, casi todos grandes, o de todo un poco? Un gráfico con una columna por pedido no contesta. Con mil pedidos tendría mil columnas.

## Idea intuitiva

En una fiesta hay tres mesas: hasta 10 años, de 11 a 20 y de 21 a 30. Cada invitado se sienta en la suya. Al final no miras los nombres; cuentas las sillas ocupadas de cada mesa.

```grafica
tipo: columnas
titulo: Invitados por mesa
categorias: [hasta 10, de 11 a 20, de 21 a 30]
series: {invitados: [5, 2, 1]}
etiquetas: true
descripcion: Tres columnas, una por mesa. Hasta 10 años hay 5 invitados, de 11 a 20 hay 2 y de 21 a 30 hay 1.
```

## Definición precisa

Un **histograma** (histogram) reparte los números en tramos seguidos, todos igual de anchos, y dibuja una columna por tramo. La altura es cuántos números han caído en ese tramo. En Excel, el primer tramo empieza en el número más pequeño.

Excel escribe cada tramo con un corchete o un paréntesis en cada lado. El corchete quiere decir «este número entra» y el paréntesis, «este número no entra»:

- [100, 300] va de 100 a 300, con los dos dentro.
- (300, 500] va desde después de 300 hasta 500. El 300 ya está contado en el tramo anterior.

Las columnas van pegadas porque los tramos van uno a continuación del otro. Si ves un hueco, es un tramo sin números.

## Ejemplo [1] · Tamaño de los pedidos

1. Haz clic en la pestaña Sales (ventas) y selecciona I1:I9. Es amount, el importe de cada pedido. Esta vez no basta con elegir una celda: la tabla tiene nueve columnas y solo quieres una.

```hoja
datos: excel-ventas@1
pestana: Sales
mostrar: G1:I9
seleccionar: I1:I9
descripcion: Las columnas status, channel y amount de la hoja Sales. Está seleccionado I1:I9, el encabezado amount y los ocho importes, 200, 300, 600, 300, 100, 200, 300 y 100.
```

2. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Histograma (Histogram), el primer dibujo, y pulsa Aceptar (OK):

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Histograma, Cascada]
  subtipo: Histograma
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Histograma, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Histograma y el subtipo también es Histograma. Abajo está elegido Aceptar.
```

3. Excel elige él solo el ancho de los tramos. Para decidirlo tú, haz doble clic en los rótulos de abajo. En el panel de la derecha, elige Ancho del rango (Bin Width), escribe 200 y pulsa Entrar. Aquí, rango quiere decir tramo, no un grupo de celdas:

```interfaz
app: excel-panel-de-formato
resaltar: opciones
valores:
  titulo: Dar formato a eje
  seccion: Opciones del eje
  opciones: [○ Automático, '◉ Ancho del rango: 200', ○ Número de rangos]
descripcion: El panel Dar formato a eje, en su sección Opciones del eje. Está elegido Ancho del rango, con 200 escrito. Automático y Número de rangos están sin elegir.
```

### Resultado

```grafica
tipo: histograma
titulo: Título del gráfico
datos: [200, 300, 600, 300, 100, 200, 300, 100]
ancho: 200
etiquetas: true
fuente: {datos: excel-ventas@1, pestana: Sales, valor: amount}
descripcion: Tres tramos de 200. De 100 a 300 hay 7 pedidos, de más de 300 a 500 no hay ninguno y de más de 500 a 700 hay 1.
```

- El primer tramo empieza en 100, el importe más pequeño. Siete de los ocho pedidos valen entre 100 y 300.
- El tramo (300, 500] está vacío: ningún pedido cae ahí.
- El pedido de 600 está solo a la derecha.

Las alturas suman 8, los ocho pedidos. Los números de encima de las columnas se añaden en el botón + del gráfico, con Etiquetas de datos.

## Comprueba

Un histograma tiene los tramos [0, 10] y (10, 20]. Estos son los números: 0, 10, 11, 20, 7. ¿Cuántos hay en cada tramo?

### Respuesta

Tres en el primero: 0, 7 y 10. Dos en el segundo: 11 y 20. El 10 se cuenta en el primero, porque ahí lleva corchete y en el segundo, paréntesis.

## Error frecuente

Elegir tramos tan anchos que lo esconden todo. Con 600 de ancho, los ocho pedidos caen juntos:

```grafica
tipo: histograma
titulo: Título del gráfico
datos: [200, 300, 600, 300, 100, 200, 300, 100]
ancho: 600
etiquetas: true
descripcion: Un solo tramo, de 100 a 700, con los 8 pedidos.
```

Una sola columna no dice nada. Tampoco sirven tramos muy estrechos, que dejan casi una columna por pedido. Prueba dos o tres anchos antes de quedarte con uno.

## Para recordar

Aquí no hay productos ni personas, solo cantidades agrupadas por tamaño. Si abajo pondrías nombres, no es este dibujo.

## Ejercicio

Estos son los minutos que esperaron diez clientes: 5, 8, 12, 14, 15, 17, 19, 24, 25 y 33. El más pequeño es 5 y quieres tramos de 10. Escribe los tramos, con sus corchetes y paréntesis, y cuenta cuántos hay en cada uno.

Al acabar, borra el gráfico de Sales: haz clic en su borde y pulsa la tecla de suprimir (Supr).

### Solución

```grafica
tipo: histograma
titulo: Minutos de espera
datos: [5, 8, 12, 14, 15, 17, 19, 24, 25, 33]
ancho: 10
etiquetas: true
descripcion: Tres tramos de 10. De 5 a 15 hay 5 clientes, de más de 15 a 25 hay 4 y de más de 25 a 35 hay 1.
```

[5, 15] tiene 5, contando el 15. (15, 25] tiene 4, contando el 25. (25, 35] tiene 1. En total, 10.
