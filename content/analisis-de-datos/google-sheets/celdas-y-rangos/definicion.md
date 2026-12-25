---
titulo: Celdas y rangos
orden: 10
ensena: formula
terminos: [fórmula, fórmulas, signo igual]
referencia: https://support.google.com/docs/answer/46977?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Celdas y rangos, leer el primer importe, fórmula, signo igual, barra de fórmulas]
---

## Qué aprenderás

A reconocer si una celda guarda un dato escrito o una fórmula, y a escribir una fórmula que lee otra celda. Los rangos llegan en la ficha siguiente.

## Para qué sirve

En Ventas, el importe de cada pedido es la cantidad (columna E) por el precio (columna F). Si haces la cuenta a mano y mañana corriges una cantidad, el importe queda mal y nada te avisa.

## Idea intuitiva

Una fórmula es una cuenta que la celda guarda y Google Sheets hace por ti. La celda muestra el resultado. Lo que guarda se lee en la barra de fórmulas (Formula bar), encima de la cuadrícula.

```interfaz
app: google-sheets
resaltar: barra-de-formulas
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: J1:J4
  seleccionar: J2
descripcion: Google Sheets en la hoja Ventas con la celda J2 seleccionada, bajo el título importe. La celda muestra 200 y la barra de fórmulas, resaltada, muestra =E2*F2.
```

J2 muestra 200, pero guarda `=E2*F2`: la cantidad de E2, que es 2, por el precio de F2, que es 100. El asterisco (*) multiplica. E2 y F2 quedan a la izquierda, fuera del dibujo. Si cambias una de las dos, Google Sheets rehace la cuenta sin que se la pidas.

## Definición precisa

Una **fórmula** es un contenido que empieza con el **signo igual** (=). Google Sheets calcula lo que sigue y muestra el resultado en la celda. Puede llevar números escritos, como 2, y referencias de celda, como E2, que toman el valor de esa celda. La más corta solo lee una celda: `=E2`.

Para leer una celda de otra hoja, escribe el nombre de la hoja, un signo de exclamación (!) y la celda, sin espacios: `Ventas!J2` es J2 de la hoja Ventas.

## Ejemplo [1] · Leer el primer importe

Quieres ver en la hoja Practica, que está vacía, el importe del primer pedido.

Probar, el botón que está junto a la fórmula, abre un archivo de práctica con estas mismas hojas y la fórmula ya escrita en A1. No necesitas cuenta de Google y ningún archivo tuyo cambia. En Google Sheets, los pasos son estos:

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Ventas!J2
```

3. Al pulsar Entrar, la marca baja a A2. Vuelve a hacer clic en A1 para ver qué guarda.

### Resultado

```text
200
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!J2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['200', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: Google Sheets en la hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 200 y la barra de fórmulas muestra =Ventas!J2.
```

A1 muestra el mismo importe que J2 de Ventas. No es un número copiado: si J2 cambia, A1 cambia también.

## Comprueba

Imagina que la cantidad E2 de Ventas pasa de 2 a 3. ¿Qué mostrarían J2 de Ventas y A1 de Practica?

### Respuesta

300 las dos. J2 vuelve a multiplicar, 3 por 100, y A1 lee el valor nuevo de J2.

## Error frecuente

Olvidar el signo igual. Si escribes `Ventas!J2` sin él, la celda muestra esas mismas letras, Ventas!J2, y no 200: para Google Sheets es un texto más. Escríbelo de nuevo empezando con =.

## Para recordar

Dos celdas pueden mostrar lo mismo y guardar cosas distintas.

Sin el signo igual no hay fórmula.

## Ejercicio

En C1 de Practica quieres el nombre del primer producto, que está en B2 de Productos. ¿Qué fórmula escribes? (En el archivo de práctica, haz clic en C1, escríbela en el recuadro de arriba y pulsa Aplicar). Después, ¿cómo comprueba otra persona si C1 guarda una fórmula o alguien escribió el nombre a mano?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Productos
  mostrar: A1:C3
  seleccionar: A1
descripcion: Google Sheets muestra la hoja Productos. En la fila 1 están los títulos id, nombre y categoria, y en las filas 2 y 3 el Mouse y el Monitor.
```

### Solución

`=Productos!B2`, que muestra Mouse. Para comprobarlo hace clic en C1 y lee la barra de fórmulas: si empieza con =, es una fórmula; si solo dice Mouse, alguien lo escribió.
