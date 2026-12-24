---
titulo: Barras y columnas
orden: 20
busqueda: [bar, column, ranking]
ensena: comparar-con-barras
terminos: [gráfico de barras, gráficos de barras, gráfico de columnas, gráficos de columnas, Barra agrupada]
requiere: [analisis-de-datos/excel/graficos/definicion]
referencia: https://support.microsoft.com/es-es/office/tipos-de-gr%C3%A1fico-disponibles-en-office-a6187218-807e-4103-9e0a-27cdb19afb90
---

## Qué aprenderás

A comparar cosas por la longitud de su barra, sin que el dibujo engañe.

## Para qué sirve

Quieres enseñar qué producto es el más caro y si la diferencia es grande o pequeña. Con los precios escritos, cada persona tiene que hacer la cuenta en su cabeza.

## Idea intuitiva

Pones tres lápices sobre la mesa, todos con un extremo pegado al mismo borde. El que más sobresale es el más largo. Si uno no empezara en el borde, la comparación no valdría.

```grafica
tipo: columnas
horizontal: true
titulo: Largo en centímetros
categorias: [azul, rojo, verde]
series: {largo: [6, 15, 10]}
etiquetas: true
descripcion: Tres barras tumbadas que empiezan en la misma línea. De abajo arriba, azul mide 6, rojo 15 y verde 10.
```

## Definición precisa

Un **gráfico de columnas** (column chart) dibuja un rectángulo de pie por cada cosa que comparas. Un **gráfico de barras** (bar chart) hace lo mismo con los rectángulos tumbados. Cada cosa comparada, como un producto o una tienda, se llama categoría (category).

La longitud representa el número, y se mide desde cero. Por eso, una barra el doble de larga quiere decir el doble.

Las columnas van bien con pocas categorías y nombres cortos. Con nombres largos o muchas categorías se leen mejor las barras, porque el nombre queda a su izquierda.

## Ejemplo [1] · Comparar productos

1. Pulsa el botón + (Nueva hoja, New Sheet), a la derecha de las pestañas. Aparece una hoja vacía llamada Hoja1; si ya tenías una con ese nombre, llevará otro número. Escribe en ella estos precios, los de la hoja de productos (Products):

```hoja
datos: [[producto, precio], [Mouse, 100], [Monitor, 300], [Cable, 50]]
pestana: Hoja1
mostrar: A1:B4
seleccionar: A1
descripcion: Una hoja con dos columnas desde A1, producto y precio. Mouse 100, Monitor 300 y Cable 50.
```

2. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts).
3. Con tres nombres cortos también valdrían las columnas; elige barras para conocerlas. A la izquierda, pulsa Barra (Bar). Encima de la vista previa, deja el primer dibujo, Barra agrupada (Clustered Bar):

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Circular, Barra]
  subtipo: Barra agrupada
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Barra, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Barra y el subtipo es Barra agrupada. Abajo está elegido Aceptar.
```

4. Pulsa Aceptar (OK).

### Resultado

```grafica
tipo: columnas
horizontal: true
titulo: precio
categorias: [Mouse, Monitor, Cable]
series: {precio: [100, 300, 50]}
descripcion: Tres barras tumbadas. Abajo está Mouse, que llega a 100. En medio está Monitor, que llega a 300. Arriba está Cable, que llega a 50.
```

- Monitor es el más caro: su barra mide el triple que la de Mouse, 300 frente a 100.
- El título es precio porque Excel usa el encabezado de la columna. Con una sola serie no hace falta leyenda.
- Excel dibuja la primera fila abajo del todo. Por eso Mouse está abajo y Cable, arriba, al revés que en la tabla.

## Comprueba

Un gráfico de columnas cuenta vasos de agua: el lunes 4 y el martes 8. ¿Cuántas veces es más alta la columna del martes? ¿Cuántas veces parecería más alta si el eje empezara en 3, es decir, si solo se viera lo que pasa de 3?

### Respuesta

El doble, porque 8 es dos veces 4. Con el eje desde 3, la del lunes mediría 1 y la del martes 5: parecería cinco veces más alta. Los vasos serían los mismos.

## Error frecuente

Dejar un eje que no empieza en cero. Cuando los números se parecen mucho, Excel puede cortarlo él solo:

```grafica
tipo: columnas
titulo: ventas
minimo: 98
categorias: [Norte, Sur]
series: {ventas: [100, 104]}
etiquetas: true
descripcion: Dos columnas en un eje que empieza en 98. Norte vale 100 y Sur vale 104, pero la columna de Sur se ve tres veces más alta.
```

Sur parece vender el triple y solo vende 4 más. Haz doble clic en los números del eje. A la derecha se abre un panel. En Mínimo (Minimum) escribe 0 y pulsa Entrar. El otro campo, Máximo (Maximum), no hace falta tocarlo:

```interfaz
app: excel-panel-de-formato
resaltar: opciones
valores:
  titulo: Dar formato a eje
  seccion: Opciones del eje
  opciones: ['Mínimo: 0', 'Máximo: 120']
descripcion: El panel Dar formato a eje, en su sección Opciones del eje. El campo Mínimo dice 0 y el campo Máximo, 120.
```

## Para recordar

Mira siempre dónde empieza la regla. Si no es en cero, compara los números y no los dibujos.

## Ejercicio

Quieres un gráfico de barras que ordene estas ciudades por visitas, con la más visitada arriba. ¿En qué orden pones las filas de la tabla antes de insertarlo?

Pruébalo en la hoja nueva. Escribe la tabla desde D1, ya en tu orden; si el primer gráfico tapa esas celdas, arrástralo. Haz clic en D1 antes de insertar el gráfico nuevo.

```hoja
datos: [[ciudad, visitas], [Lima, 120], [Quito, 80], [Bogotá, 200], [La Paz, 60]]
desde: D1
pestana: Hoja1
mostrar: D1:E5
seleccionar: D1
descripcion: Una hoja con dos columnas desde D1, ciudad y visitas. Lima 120, Quito 80, Bogotá 200 y La Paz 60.
```

Al acabar, borra la hoja nueva. Haz clic en su pestaña con el botón derecho del ratón, comprueba que es ella y elige Eliminar (Delete). Si Excel pregunta, vuelve a pulsar Eliminar:

```interfaz
app: excel-menu-contextual
resaltar: menu
valores:
  elemento: la pestaña Hoja1
  menu: [Insertar…, Eliminar, Cambiar nombre, Mover o copiar…]
elegir: {menu: Eliminar}
descripcion: El menú que se abre con el botón derecho en la pestaña Hoja1, recortado. Está elegido Eliminar.
```

### Solución

```grafica
tipo: columnas
horizontal: true
titulo: visitas
categorias: [La Paz, Quito, Lima, Bogotá]
series: {visitas: [60, 80, 120, 200]}
descripcion: Cuatro barras. De arriba abajo, Bogotá 200, Lima 120, Quito 80 y La Paz 60.
```

De menor a mayor: La Paz, Quito, Lima y Bogotá. La primera fila se dibuja abajo, así que la última, la mayor, queda arriba.
