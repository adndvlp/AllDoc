---
titulo: Caja y bigotes
orden: 74
busqueda: [box and whisker, box plot, valores alejados]
ensena: caja-y-bigotes
terminos: [caja y bigotes, Cajas y bigotes, bigote, bigotes, mediana, valor atípico, valores atípicos]
requiere: [analisis-de-datos/excel/graficos/definicion, analisis-de-datos/excel/graficos/barras-y-columnas, analisis-de-datos/excel/agregaciones/average]
referencia: https://support.microsoft.com/es-es/office/crear-un-gr%C3%A1fico-de-cajas-y-bigotes-62f4219f-db4b-4754-aca8-4743f6190f0d
---

## Qué aprenderás

A ver de un vistazo dónde está el centro de unos datos, cuánto se separan y si hay alguno muy alejado.

## Para qué sirve

Los pedidos tardan de media 25 minutos en llegar. ¿Casi todos tardan 25, o unos tardan 10 y otros 60? La media sola no lo dice, y al cliente que espera 60 le importa.

## Idea intuitiva

Siete amigos hacen el mismo puzzle. Se ponen en fila, del que menos tardó al que más. El cuarto está justo en medio de los siete. A su izquierda quedan tres, y el segundo está en medio de ellos. A su derecha quedan otros tres, y el sexto está en medio. Entre el segundo y el sexto va el grupo central.

```datos
tablas:
  - nombre: amigos en fila
    columnas: [puesto, minutos]
    filas: [[1, 10], [2, 15], [3, 20], [4, 25], [5, 30], [6, 35], [7, 40]]
    resaltar: {filas: [2, 4, 6]}
descripcion: Siete amigos ordenados de 10 a 40 minutos, de 5 en 5. Están resaltados el puesto 2, con 15 minutos, el puesto 4, con 25, y el puesto 6, con 35.
```

## Definición precisa

Un gráfico de **caja y bigotes** (box and whisker) resume una lista de números con estas piezas:

- La raya de dentro es la **mediana** (median), el número que queda en medio al ordenarlos: hay tantos por debajo como por encima. Si quedan dos en medio, es el punto intermedio entre los dos.
- La caja guarda la parte central, más o menos la mitad de los números. Empieza en el centro de los que quedan por debajo de la mediana y acaba en el centro de los que quedan por encima.
- Los **bigotes** (whiskers) son las dos rayas que salen de la caja. Llegan hasta el número más bajo y el más alto que no están demasiado lejos.
- Un punto suelto es un **valor atípico** (outlier): está más lejos de la caja que una vez y media lo que mide ella de alto.
- La equis es la media (average), que ya conoces.

## Ejemplo [1] · Tiempos de entrega

1. Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva, escribe estos once tiempos. Da igual el orden:

```hoja
datos: [[minutos], [10], [12], [15], [18], [20], [22], [25], [28], [30], [35], [60]]
pestana: Hoja1
mostrar: A1:A12
seleccionar: A1
descripcion: Una hoja con una columna desde A1, minutos, y once números. 10, 12, 15, 18, 20, 22, 25, 28, 30, 35 y 60.
```

2. Haz clic en A1. En la pestaña Insertar (Insert), pulsa Gráficos recomendados (Recommended Charts) y, en el cuadro, Todos los gráficos (All Charts). A la izquierda elige Cajas y bigotes (Box & Whisker) y pulsa Aceptar (OK).

```interfaz
app: excel-insertar-grafico
resaltar: [tipos, subtipo]
valores:
  pestanas-del-cuadro: [Gráficos recomendados, Todos los gráficos]
  tipos: [Columna, Línea, Histograma, Cajas y bigotes, Cascada]
  subtipo: Cajas y bigotes
  botones: [Aceptar, Cancelar]
elegir: {pestanas-del-cuadro: Todos los gráficos, tipos: Cajas y bigotes, botones: Aceptar}
descripcion: El cuadro Insertar gráfico, con la lista de tipos recortada. Está elegido Cajas y bigotes, también como subtipo. Abajo está elegido Aceptar.
```

### Resultado

```grafica
tipo: caja
titulo: Título del gráfico
datos: {minutos: [10, 12, 15, 18, 20, 22, 25, 28, 30, 35, 60]}
partes: [atipico, bigote-superior, caja, mediana, bigote-inferior]
descripcion: Una caja de 15 a 30 minutos con la raya en 22 y la equis en 25. El bigote de abajo llega a 10 y el de arriba, a 35. Hay un punto suelto en 60. Cinco números señalan el punto, los dos bigotes, la caja y la mediana.
```

- La mediana es 22: cinco pedidos tardaron menos y cinco, más.
- Por debajo quedan 10, 12, 15, 18 y 20. El de en medio es 15, y ahí empieza la caja.
- Por encima quedan 25, 28, 30, 35 y 60. El de en medio es 30, y ahí acaba.
- El punto de 60 es un valor atípico. La caja mide 15 de alto y una vez y media son 22.5. Todo lo que pase de 30 + 22.5, que es 52.5, sale como punto.
- La media, 25, está más arriba que la mediana. Tira de ella ese único pedido de 60.

## Comprueba

Mira la fila de los amigos del puzzle. Si dibujas su caja, ¿dónde estará la raya de la mediana y entre qué números irá la caja?

### Respuesta

La raya estará en 25, el del cuarto puesto. La caja irá de 15 a 35, el segundo y el sexto.

## Error frecuente

Creer que la parte más larga de la caja o de un bigote tiene más datos. No es así: cada parte tiene más o menos los mismos. En el ejemplo, por debajo de la caja hay dos pedidos, 10 y 12, y por encima otros dos, 35 y 60. Una parte larga quiere decir que sus números están más separados entre sí.

## Para recordar

Un punto suelto no es un error que haya que borrar. Es el primero que conviene investigar.

## Ejercicio

Dos repartidores hicieron siete entregas cada uno. Compara sus cajas. Si te fijas en la mediana, ¿alguno es más rápido? ¿A quién llamas si prometes entregar en menos de 30 minutos?

```grafica
tipo: caja
titulo: Minutos por entrega
datos: {Leo: [10, 15, 20, 25, 30, 35, 40], Eva: [22, 23, 24, 25, 26, 27, 28]}
descripcion: Dos cajas con la raya en 25. La de Leo va de 15 a 35, con bigotes en 10 y 40. La de Eva va de 23 a 27, con bigotes en 22 y 28.
```

Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma.

### Solución

Ninguno: los dos tienen la mediana en 25. Llamas a Eva: su entrega más lenta fue de 28 minutos. Leo a veces llega en 10, pero también en 35 o en 40.
