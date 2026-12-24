---
titulo: Promedio móvil
orden: 30
busqueda: [moving average, rolling, media móvil]
ensena: promedio-movil
terminos: [promedio móvil, promedios móviles, media móvil]
requiere: [analisis-de-datos/excel/agregaciones/average, analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series, analisis-de-datos/excel/referencias/relativas, analisis-de-datos/excel/graficos/lineas]
referencia: https://support.microsoft.com/es-es/office/usar-las-herramientas-para-an%C3%A1lisis-para-realizar-an%C3%A1lisis-de-datos-complejos-6c67ccf0-f4a9-487c-8dec-bdb5a2cefab6
---

## Qué aprenderás

A quitar los saltos de una lista para ver hacia dónde va.

## Para qué sirve

Un cine pequeño vendió 30, 60, 30, 60, 90 y 60 entradas en seis semanas. Una semana sube y la siguiente baja. Mirando solo las dos últimas, 90 y 60, dirías que el cine va peor. ¿Va peor de verdad?

## Idea intuitiva

Escribe las seis ventas una debajo de otra. Recorta en un cartón una ventana por la que se vean tres. Ponla sobre las tres primeras y calcula su media. Baja el cartón una semana: por abajo entra una nueva y por arriba sale la más antigua. Vuelve a calcular.

```datos
tablas:
  - nombre: la ventana baja
    columnas: [semanas, se ven, media]
    filas: [[1 a 3, '30, 60, 30', 40], [2 a 4, '60, 30, 60', 50], [3 a 5, '30, 60, 90', 60], [4 a 6, '60, 90, 60', 70]]
descripcion: Cuatro posiciones de la ventana. En las semanas 1 a 3 se ven 30, 60 y 30, con media 40. En las semanas 2 a 4, 60, 30 y 60, con media 50. En las semanas 3 a 5, 30, 60 y 90, con media 60. En las semanas 4 a 6, 60, 90 y 60, con media 70.
```

Las entradas saltan. Las medias, no: 40, 50, 60 y 70.

## Definición precisa

Un **promedio móvil** (moving average) es la media de los últimos números de una lista. Siempre se toman los mismos: los tres últimos, por ejemplo. En cada fila entra el número nuevo y sale el más antiguo.

Tú eliges cuántos números entran. Con más, la línea sale más lisa, pero tarda más en notar un cambio.

También sirve de pronóstico. Supone que lo próximo se parecerá a lo último, así que el pronóstico de la semana siguiente es la última media.

## Ejemplo [1] · Las entradas del cine

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla:

```hoja
datos: [[semana, entradas, media de 3], [1, 30, ''], [2, 60, ''], [3, 30, ''], [4, 60, ''], [5, 90, ''], [6, 60, '']]
pestana: Hoja1
mostrar: A1:C7
seleccionar: C4
descripcion: Una hoja con tres columnas desde A1, semana, entradas y media de 3. Las entradas de las semanas 1 a 6 son 30, 60, 30, 60, 90 y 60. La tercera columna está vacía y C4 está seleccionada.
```

2. Deja vacías C2 y C3: ahí todavía no hay tres semanas. En C4 escribe `=AVERAGE(B2:B4)` y pulsa Entrar. AVERAGE (PROMEDIO) calcula la media de esas tres celdas. Sale 40.
3. Vuelve a seleccionar C4. Arrastra el controlador de relleno, el cuadrito de su esquina, hasta C7:

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=AVERAGE(B2:B4)'
  pestanas: [Sales, Targets, Scratch, Hoja1]
hoja:
  datos: [[semana, entradas, media de 3], [1, 30, ''], [2, 60, ''], [3, 30, 40], [4, 60, ''], [5, 90, ''], [6, 60, '']]
  pestana: Hoja1
  mostrar: A1:C7
  seleccionar: C4
  relleno: true
descripcion: C4, seleccionada, muestra 40, y la barra de fórmulas contiene =AVERAGE(B2:B4). En la esquina inferior derecha de C4 está el cuadrito del controlador de relleno.
```

### Resultado

```hoja
datos: [[semana, entradas, media de 3], [1, 30, ''], [2, 60, ''], [3, 30, 40], [4, 60, 50], [5, 90, 60], [6, 60, 70]]
pestana: Hoja1
mostrar: A1:C7
seleccionar: C4:C7
descripcion: La columna media de 3 muestra 40, 50, 60 y 70 desde C4 hasta C7. C2 y C3 siguen vacías.
```

La ventana se ha movido sola, porque el rango es relativo: C5 usa B3:B5 y C7 usa B5:B7. Este gráfico de líneas compara las dos columnas. No hace falta que lo dibujes:

```grafica
tipo: lineas
titulo: Entradas y su promedio móvil
categorias: ['1', '2', '3', '4', '5', '6']
series: {entradas: [30, 60, 30, 60, 90, 60], media de 3: [null, null, 40, 50, 60, 70]}
ejes: {horizontal: semana}
descripcion: Dos líneas. La de las entradas sube y baja, 30, 60, 30, 60, 90 y 60. La de la media de 3 empieza en la semana 3 y sube sin saltos, 40, 50, 60 y 70.
```

- El cine no va peor. La media sube 10 cada semana.
- El pronóstico de la semana 7 es 70, la última media. Si las ventas siguen subiendo, se quedará corto.

## Comprueba

En la semana 7 el cine vende 90 entradas. ¿Qué tres números entran en la media de esa semana? ¿Cuánto vale?

### Respuesta

Entran 90, 60 y 90, los de las semanas 5, 6 y 7. Suman 240, y 240 ÷ 3 = 80.

## Error frecuente

Copiar la fórmula también hacia arriba. En C3 queda `=AVERAGE(B1:B3)`. B1 guarda un título, y AVERAGE se lo salta sin avisar. Muestra 45, la media de solo dos semanas. Parece un resultado más, pero no se puede comparar con los otros.

## Para recordar

Si apuntas algo cada día, prueba con 7 números. Así cada media incluye todos los días de la semana una vez, y no te engaña que los sábados siempre se venda más.

## Ejercicio

Una biblioteca prestó 8, 4, 12, 16 y 8 libros en cinco días. Escribe en la misma hoja, desde E1, las columnas día, libros y media de 2. Haz el promedio móvil de dos días. ¿En qué celda va la primera fórmula y cuál es? ¿Cuál es el pronóstico del sexto día?

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

La primera va en G3, porque en la fila del segundo día ya hay dos números. Es `=AVERAGE(F2:F3)`, y la copias hasta G6:

```hoja
datos: [[día, libros, media de 2], [1, 8, ''], [2, 4, 6], [3, 12, 8], [4, 16, 14], [5, 8, 12]]
desde: E1
pestana: Hoja1
mostrar: E1:G6
seleccionar: G3:G6
descripcion: La tabla desde E1. Los libros de los días 1 a 5 son 8, 4, 12, 16 y 8. La media de 2 empieza en G3 y muestra 6, 8, 14 y 12.
```

El pronóstico del sexto día es 12, la última media: (16 + 8) ÷ 2.
