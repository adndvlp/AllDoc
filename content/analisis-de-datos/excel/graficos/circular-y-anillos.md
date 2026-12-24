---
titulo: Circular y anillos
orden: 50
busqueda: [pie, donut, share]
ensena: partes-de-un-total
terminos: [gráfico circular, gráficos circulares, gráfico de anillos, gráficos de anillos, Etiquetas de datos, Opciones de etiqueta]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas, analisis-de-datos/excel/libro-hojas-y-celdas/fechas-y-porcentajes, analisis-de-datos/excel/tablas-dinamicas/mostrar-valores-como]
referencia: https://support.microsoft.com/es-es/office/agregar-un-gr%C3%A1fico-circular-1a5f08ae-ba40-46f2-9ed0-ff84873b7863
---

## Qué aprenderás

A enseñar qué parte de un total se lleva cada grupo.

## Para qué sirve

Vendes por internet y en tienda. No te preguntan cuánto vendió cada canal, sino qué parte del total viene de internet: ¿la mitad, más, mucho más?

## Idea intuitiva

Cortas una pizza en trozos. Quien pone más dinero se lleva un trozo más grande. Todos los trozos juntos forman la pizza entera, ni más ni menos.

```grafica
tipo: circular
titulo: Dinero para la pizza
valores: [[Rosa, 10], [Iván, 5], [Noa, 5]]
etiquetas: [nombre, valor]
descripcion: Un círculo en tres trozos. El de Rosa, con 10, ocupa la mitad. Los de Iván y Noa, con 5 cada uno, ocupan un cuarto cada uno.
```

## Definición precisa

Un **gráfico circular** (pie chart) reparte un círculo en trozos. El círculo entero es la suma de todos los números, el 100 %. El porcentaje de un trozo es su número dividido entre esa suma y multiplicado por 100. Cada trozo lleva un color, y la leyenda dice de quién es cada uno.

Un **gráfico de anillos** (doughnut chart) hace lo mismo con un hueco en el centro. En Excel está entre los dibujos del tipo Circular.

```grafica
tipo: anillo
titulo: Dinero para la pizza
valores: [[Rosa, 10], [Iván, 5], [Noa, 5]]
etiquetas: [porcentaje]
descripcion: El reparto de la pizza dibujado como un anillo, con un hueco en el centro. Rosa ocupa la mitad, 50 %. Iván y Noa ocupan un cuarto cada uno, 25 %.
```

Solo sirven si se cumplen tres condiciones:

- Los números son partes de un mismo total y ninguna se cuenta dos veces.
- No hay números negativos.
- Hay pocos trozos. Con más de cinco o seis ya cuesta compararlos; usa barras.

## Ejemplo [1] · Parte de cada canal

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas, y escribe esta tabla. Es la suma de los pedidos completados de la hoja de ventas (Sales) por canal: Online (internet) y Store (tienda).

```hoja
datos: [[canal, venta], [Online, 800], [Store, 400]]
pestana: Hoja1
mostrar: A1:B3
seleccionar: A1
descripcion: Una hoja con dos columnas desde A1, canal y venta. Online 800 y Store 400.
```

2. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Circular (Pie), deja el primer dibujo y pulsa Aceptar (OK).

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Circular, Barra]
  subtipo: Circular
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Circular, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Circular y el subtipo también es Circular. Abajo está elegido Aceptar.
```

3. Los trozos salen sin números. Pulsa el botón + que sale a la derecha del gráfico. Pon el ratón encima de Etiquetas de datos (Data Labels), pulsa la flecha de su derecha y elige Más opciones (More Options):

```interfaz
app: excel-elementos-de-grafico
resaltar: submenu
valores:
  elementos: [☑ Título del gráfico, ☑ Etiquetas de datos ▸, ☑ Leyenda]
  submenu: [Centro, Extremo externo, Más opciones…]
elegir: {elementos: ☑ Etiquetas de datos ▸, submenu: Más opciones…}
descripcion: La lista del botón Elementos de gráfico. Está abierta la flecha de Etiquetas de datos y, en su segundo menú, recortado, está elegido Más opciones.
```

4. A la derecha se abre un panel. En Opciones de etiqueta (Label Options), marca Porcentaje (Percentage) y quita la marca de Valor (Value):

```interfaz
app: excel-panel-de-formato
resaltar: opciones
valores:
  titulo: Formato de etiquetas de datos
  seccion: Opciones de etiqueta
  opciones: [☐ Nombre de categoría, ☐ Valor, ☑ Porcentaje]
descripcion: El panel Formato de etiquetas de datos, en su sección Opciones de etiqueta. Está marcado Porcentaje. Nombre de categoría y Valor están sin marcar.
```

### Resultado

```grafica
tipo: circular
titulo: venta
valores: [[Online, 800], [Store, 400]]
etiquetas: [porcentaje]
descripcion: Un círculo en dos trozos. Online ocupa dos tercios, 67 %. Store ocupa el tercio restante, 33 %.
```

- El total es 800 + 400 = 1200.
- Online es 800 ÷ 1200 × 100 = 66.67. Redondeado, el 67 %: dos de cada tres.
- Store es 400 ÷ 1200 × 100 = 33.33. Redondeado, el 33 %.

## Comprueba

En una clase de 20 estudiantes, 15 vienen a pie y 5 en autobús. ¿Qué parte del círculo ocupan quienes vienen a pie? ¿Cambiaría el dibujo si fueran 150 y 50?

### Respuesta

Tres cuartos, el 75 %: 15 de 20. No cambiaría, porque 150 de 200 también es el 75 %. El círculo enseña partes y no cantidades.

## Error frecuente

Dibujar respuestas que no suman un total. Se pregunta a 100 personas cómo se mueven, y cada una puede decir varias: 60 autobús, 45 bici y 30 tren.

```grafica
tipo: circular
titulo: Cómo se mueven
valores: [[autobús, 60], [bici, 45], [tren, 30]]
etiquetas: [porcentaje]
descripcion: Un círculo en tres trozos. Autobús 44 %, bici 33 % y tren 22 %.
```

El gráfico dice que va en autobús el 44 %, pero fueron 60 de cada 100. Las respuestas suman 135 y el círculo reparte esas 135: 60 ÷ 135 × 100 = 44.44. Si cada persona puede dar varias respuestas, usa barras.

Los tres trozos suman 99 y no 100 porque Excel ha redondeado cada uno. Eso no es un error.

## Para recordar

Pregúntate de qué total es parte cada trozo. Si no sabes decirlo en una frase, elige otro dibujo.

## Ejercicio

Una familia gana 1000 al mes y los reparte así: 500 en alquiler, 300 en comida y 200 en lo demás. ¿Qué porcentaje es cada parte?

Al mes siguiente gana 1250 y guarda los 250 nuevos como ahorro. Los gastos no cambian. ¿Qué le pasa al trozo del alquiler?

Compruébalo en la hoja nueva. Escribe desde D1 una tabla con las cuatro filas del segundo mes: alquiler, comida, lo demás y ahorro. Haz clic en D1 e inserta otro gráfico circular.

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

El primer mes, alquiler 50 %, comida 30 % y lo demás 20 %, sobre un total de 1000. En el segundo, el total es 1250 y los tres trozos encogen:

```grafica
tipo: circular
titulo: Reparto del segundo mes
valores: [[alquiler, 500], [comida, 300], [lo demás, 200], [ahorro, 250]]
etiquetas: [porcentaje]
descripcion: Un círculo en cuatro trozos. Alquiler 40 %, comida 24 %, lo demás 16 % y ahorro 20 %.
```

El alquiler baja al 40 %, 500 ÷ 1250 × 100, aunque sigue siendo 500. Un trozo más pequeño no quiere decir menos dinero.
