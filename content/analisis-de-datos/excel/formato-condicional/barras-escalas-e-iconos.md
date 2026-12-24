---
titulo: Barras, escalas e iconos
orden: 40
busqueda: [data bars, color scales, icon sets]
ensena: barras-escalas-e-iconos
anticipa: [administrar-reglas]
terminos: [barra de datos, barras de datos, Barras de datos, escala de color, escalas de color, conjunto de iconos, conjuntos de iconos]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas, analisis-de-datos/excel/formato-condicional/definicion]
referencia: https://support.microsoft.com/es-es/office/usar-barras-de-datos-escalas-de-color-y-conjuntos-de-iconos-para-resaltar-datos-f118d0a6-5921-4e2e-905b-fe00f3378fb9
---

## Qué aprenderás

A ver de un vistazo qué valores son grandes y cuáles pequeños dentro de un rango.

## Para qué sirve

Una regla como «mayor que 300» contesta sí o no. Ahora quieres comparar los ocho importes entre sí: cuál destaca y por cuánto. Leer los números uno a uno es lento; un dibujo dentro de cada celda se entiende antes.

## Idea intuitiva

Pones varios lápices juntos y ves enseguida cuál es el más largo, sin medirlos. Una barra dentro de la celda hace lo mismo con un número. También sirven un color o una flecha:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ejemplo.xlsx - Excel
  barra-de-formulas: barra
hoja:
  datos:
    - [barra, color, icono]
    - ['100', '100', '100']
    - ['300', '300', '300']
    - ['600', '600', '600']
  mostrar: A1:C4
  seleccionar: A1
  barras: A2:A4
  escala: B2:B4
  iconos: C2:C4
descripcion: Un libro de ejemplo con los importes 100, 300 y 600 en tres columnas. En la primera, cada celda tiene una barra más larga cuanto mayor es el número. En la segunda, el fondo pasa del rojo de 100 al amarillo de 300 y al verde de 600. En la tercera, 100 lleva una flecha hacia abajo, 300 una de lado y 600 una hacia arriba.
```

## Definición precisa

Estos tres formatos condicionales comparan cada celda con las demás de su rango:

- Las **barras de datos** (Data Bars) dibujan una barra más larga cuanto mayor es el valor.
- Las **escalas de color** (Color Scales) cambian el fondo poco a poco, del color del menor al del mayor.
- Los **conjuntos de iconos** (Icon Sets) separan los valores en grupos, como alto, medio y bajo, y ponen un símbolo a cada uno.

## Ejemplo [1] · Comparar importes

1. Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Selecciona I2:I9, los importes (amount).
2. En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting) y elige Barras de datos:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Formato condicional ▾
  lista: [Reglas para resaltar celdas, Reglas superiores e inferiores, Barras de datos, Escalas de color, Conjuntos de iconos, Nueva regla…, Borrar reglas, Administrar reglas…]
elegir: {cinta: Inicio, lista: Barras de datos}
descripcion: La pestaña Inicio elegida. Debajo, el botón Formato condicional con su lista abierta y resaltada. Barras de datos está elegida.
```

3. Se abre una lista de colores. En el segundo grupo, Relleno sólido (Solid Fill), haz clic en el primer color, el azul. No hay que aceptar nada: las barras aparecen al momento.
4. Haz clic en G2 para quitar la selección.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: completed
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel, amount]
    - [completed, Online, '200']
    - [completed, Store, '300']
    - [cancelled, Online, '600']
    - [completed, Online, '300']
    - [completed, Store, '100']
    - [completed, Online, '200']
    - [pending, Store, '300']
    - [completed, Online, '100']
  desde: G1
  pestana: SalesCopy
  mostrar: G1:I9
  seleccionar: G2
  tabla: A1:I9
  barras: I2:I9
descripcion: Las tres últimas columnas de la hoja SalesCopy. Cada importe de la columna I lleva una barra. La de 600, en I4, ocupa toda la celda. Las de 300 llegan a la mitad. Las de 100, en I6 e I9, son las más cortas.
```

La barra de 600 es la más larga y las dos de 100, las más cortas e iguales. Se ve que un pedido vale mucho más que los demás. Los números se siguen leyendo sobre la barra, en la misma celda. Las escalas de color y los iconos se ponen igual: están debajo de Barras de datos, en la misma lista.

Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet).

## Comprueba

En I4 cambias 600 por 6000. ¿Qué pasa con las barras de los otros siete pedidos? ¿Han cambiado sus importes? Si lo pruebas, pulsa Ctrl+Z (Deshacer) antes de seguir.

### Respuesta

Se acortan mucho, porque ahora se comparan con 6000. Sus importes son los mismos. La barra solo dice cuánto es cada valor al lado de los demás.

## Error frecuente

Comparar barras de dos rangos distintos. Si pones unas en las cantidades y otras en los importes, la cantidad 4 y el importe 600 tienen las dos la barra más larga. Cada una es el mayor valor de su columna, y nada más. Compara solo barras de la misma regla.

## Nota

Con tres flechas, Excel mide la distancia entre el menor y el mayor; no cuenta cuántos pedidos hay. De 100 a 600 van 500. Si no cambias nada, la flecha hacia arriba empieza en el 67 % de esa distancia y la de lado, en el 33 %:

- Hacia arriba: 500 × 67 ÷ 100 = 335, y 100 + 335 = 435.
- De lado: 500 × 33 ÷ 100 = 165, y 100 + 165 = 265.

## Para recordar

Si un valor enorme es un error, corrígelo antes de sacar conclusiones del dibujo.

Escribe cerca qué significa cada color o icono: quien abre la hoja no vio tu regla.

## Ejercicio

Quitas las barras y pones tres flechas en los ocho importes: Formato condicional, Conjuntos de iconos y la primera opción, la de flechas de colores. Los límites son los de la nota: de 435 en adelante, flecha hacia arriba; de 265 a 435, de lado; por debajo de 265, hacia abajo. ¿Qué flecha llevan 100, 200, 300 y 600? ¿Cuántos pedidos tienen cada una?

### Solución

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: completed
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel, amount]
    - [completed, Online, '200']
    - [completed, Store, '300']
    - [cancelled, Online, '600']
    - [completed, Online, '300']
    - [completed, Store, '100']
    - [completed, Online, '200']
    - [pending, Store, '300']
    - [completed, Online, '100']
  desde: G1
  pestana: SalesCopy
  mostrar: G1:I9
  seleccionar: G2
  tabla: A1:I9
  iconos: I2:I9
descripcion: Las tres últimas columnas de la hoja SalesCopy. En la columna I, 600 lleva una flecha hacia arriba. Los tres 300 llevan una flecha de lado. Los dos 200 y los dos 100 llevan una flecha hacia abajo.
```

600 supera 435 y lleva la flecha hacia arriba: un pedido. 300 está entre los dos límites y la lleva de lado: tres pedidos. 100 y 200 no llegan a 265 y la llevan hacia abajo: cuatro pedidos.
