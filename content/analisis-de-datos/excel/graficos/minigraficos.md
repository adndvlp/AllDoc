---
titulo: Minigráficos
orden: 90
busqueda: [sparklines, tendencia celda]
ensena: minigrafico
terminos: [minigráfico, minigráficos]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas, analisis-de-datos/excel/graficos/lineas]
referencia: https://support.microsoft.com/es-es/office/analizar-tendencias-en-datos-con-minigr%C3%A1ficos-be6579cf-a8e3-471a-a459-873614413ce1
---

## Qué aprenderás

A dibujar, dentro de una celda, cómo cambian los números de su fila.

## Para qué sirve

Tienes una tabla con las ventas de cada zona, mes a mes. Quieres ver qué zonas suben y cuáles bajan. Un gráfico grande por zona no cabe, y uno solo con todas las líneas sería un ovillo.

## Idea intuitiva

En una libreta apuntas cada semana lo que mide cada planta. Al final del renglón haces un garabato que sube, baja o se queda plano. No sustituye a los números; te dice dónde mirar.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: plantas.xlsx - Excel
  barra-de-formulas: planta
  pestanas: [Hoja1]
hoja:
  datos: [[planta, s1, s2, s3, ''], [rosa, 5, 8, 12, ''], [cactus, 4, 4, 4, '']]
  mostrar: A1:E3
  seleccionar: A1
  pestana: Hoja1
  minigraficos: {celdas: E2:E3, datos: B2:D3, tipo: linea}
descripcion: Dos plantas medidas tres semanas. La rosa mide 5, 8 y 12, y la rayita del final de su fila sube. El cactus mide 4 las tres semanas, y su rayita es plana.
```

## Definición precisa

Un **minigráfico** (sparkline) es un dibujo pequeño que va dentro de una celda, detrás de lo que haya escrito en ella. Resume unos cuantos números, casi siempre los de su fila. Cambia si cambian los números.

No lleva título, ejes ni números. Enseña la forma, no las cantidades. Hay de tres tipos: de línea (Line), de columna (Column) y de ganancias o pérdidas (Win/Loss), que solo dice si cada número es positivo o negativo.

## Ejemplo [1] · Ventas por zona

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe esta tabla:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: ' '
  pestanas: [Hoja1]
hoja:
  datos: [[zona, ene, feb, mar, abr, ''], [Sur, 10, 12, 15, 19, ''], [Este, 40, 38, 41, 39, '']]
  mostrar: A1:F3
  seleccionar: F2:F3
  pestana: Hoja1
descripcion: Una hoja con las ventas de dos zonas en cuatro meses. Sur 10, 12, 15 y 19. Este 40, 38, 41 y 39. Está seleccionado F2:F3, dos celdas vacías a la derecha.
```

2. Selecciona F2:F3, las celdas donde irán los dibujos.
3. En la pestaña Insertar (Insert) de la cinta, busca el grupo Minigráficos (Sparklines), a la derecha de los gráficos, y pulsa Línea (Line).
4. En el cuadro, haz clic en el primer campo, Rango de datos, y escribe B2:E3, los números de las dos zonas. En el segundo, el de la ubicación, ya están las celdas que elegiste. Excel las escribe con el signo $:

```interfaz
app: excel-crear-minigraficos
valores:
  rango-de-datos: B2:E3
  ubicacion: $F$2:$F$3
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Crear grupo Minigráfico. El rango de datos es B2:E3 y la ubicación, F2:F3 con el signo $ delante de cada letra y cada número. Está elegido Aceptar.
```

5. Pulsa Aceptar (OK).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: ' '
  pestanas: [Hoja1]
hoja:
  datos: [[zona, ene, feb, mar, abr, ''], [Sur, 10, 12, 15, 19, ''], [Este, 40, 38, 41, 39, '']]
  mostrar: A1:F3
  seleccionar: F2:F3
  pestana: Hoja1
  minigraficos: {celdas: F2:F3, datos: B2:E3, tipo: linea}
descripcion: La misma tabla con una rayita al final de cada fila. La de Sur sube sin parar. La de Este baja, sube y vuelve a bajar.
```

Sur sube cada mes. Este baja, sube y vuelve a bajar.

## Comprueba

Mirando solo la rayita de Sur, sin los números, ¿puedes decir si abril fue mejor que marzo? ¿Y cuánto se vendió en abril?

### Respuesta

Lo primero sí: la rayita sube al final. Lo segundo no, porque no hay eje ni números. Hay que mirar la celda E2.

## Error frecuente

Comparar la altura de dos minigráficos. Cada uno se estira para llenar su celda. Por eso Este parece dar saltos enormes, aunque solo se mueve entre 38 y 41.

Para que todos usen la misma regla:

1. Haz clic en F2. La cinta muestra una pestaña más, Minigráfico (Sparkline). Púlsala y pulsa Eje (Axis). El eje no se ve, pero ahí se elige la regla.
2. Bajo las opciones del valor mínimo, elige Igual para todos los minigráficos (Same for All Sparklines).
3. Abre Eje otra vez y elige lo mismo bajo las opciones del valor máximo.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: ' '
  pestanas: [Hoja1]
hoja:
  datos: [[zona, ene, feb, mar, abr, ''], [Sur, 10, 12, 15, 19, ''], [Este, 40, 38, 41, 39, '']]
  mostrar: A1:F3
  seleccionar: F2
  pestana: Hoja1
  minigraficos: {celdas: F2:F3, datos: B2:E3, tipo: linea, igual: true}
descripcion: La misma tabla con las rayitas en la misma escala. La de Sur sube un poco, abajo en su celda. La de Este va casi plana, arriba en la suya.
```

Han cambiado las dos rayitas, porque las creaste a la vez. Ahora se ve que Este vende más que Sur y que apenas cambia.

## Para recordar

Úsalo para elegir qué fila merece un gráfico completo.

## Ejercicio

Añade esta zona en la fila 4 de la hoja nueva. Antes de dibujar, di qué forma tendrá su minigráfico. Después créalo en F4. ¿Qué escribes en Rango de datos?

Mira solo su forma. Como lo creas aparte, no usa la misma regla que los otros dos.

```hoja
datos: [[Oeste, 30, 24, 20, 12, '']]
desde: A4
pestana: Hoja1
mostrar: A4:F4
seleccionar: F4
descripcion: La fila 4 de la hoja nueva. Oeste tiene 30, 24, 20 y 12. Está seleccionada F4, vacía.
```

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

Baja sin parar, de 30 a 12. En Rango de datos va B4:E4: solo los números, sin el nombre de la zona.
