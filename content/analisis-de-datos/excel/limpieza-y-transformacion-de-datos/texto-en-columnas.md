---
titulo: Texto en columnas
orden: 40
busqueda: [text to columns, split]
ensena: texto-en-columnas
terminos: [Texto en columnas]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/tipos-de-datos-y-formatos]
referencia: https://support.microsoft.com/es-es/Excel/distribute-the-contents-of-a-cell-into-adjacent-columns
---

## Qué aprenderás

A repartir un texto en varias columnas sin escribir una fórmula.

## Para qué sirve

Recibes códigos como C1-MX-Online, con el cliente, el país y el canal juntos. Quieres dejar cada parte en su columna. TEXTSPLIT lo hace con una fórmula, pero no está en todas las versiones de Excel.

## Idea intuitiva

Una tableta de chocolate se parte por sus líneas marcadas. En el código, esas líneas son los guiones.

```datos
tablas:
  - nombre: antes
    columnas: [A]
    filas: [[C1-MX-Online]]
  - nombre: después
    columnas: [A, B, C]
    filas: [[C1, MX, Online]]
    resaltar: {filas: [1]}
operacion: cortar por cada guion
descripcion: Antes, la columna A guarda C1-MX-Online. Después de cortar por los guiones, A guarda C1, B guarda MX y C guarda Online.
```

## Definición precisa

**Texto en columnas** (Text to Columns) abre un asistente, varios cuadros seguidos, que reparte el texto de una columna. Puede cortar por un separador, que es un signo como el guion o la coma, o por posiciones fijas. La primera parte se queda en la misma columna y las demás van a las de su derecha. La ayuda de Excel aconseja tener vacías las de la derecha, porque se escribe encima de lo que haya.

## Ejemplo [1] · Separar un código

1. En A1551 de Scratch escribe C1-MX-Online y pulsa Entrar. Comprueba que B1551 y C1551 están vacías y vuelve a hacer clic en A1551.
2. En la pestaña Datos (Data) de la cinta, pulsa Texto en columnas. En el primer cuadro elige Delimitados (Delimited), porque un signo separa las partes. Pulsa Siguiente (Next).

```interfaz
app: excel-texto-en-columnas
resaltar: tipo
valores:
  tipo: [◉ Delimitados, ○ De ancho fijo]
  vista-previa: [C1-MX-Online]
  botones: [Cancelar, < Atrás, Siguiente >, Finalizar]
elegir:
  botones: Siguiente >
descripcion: El primer cuadro del asistente. De los dos tipos de datos, resaltados, está elegido Delimitados y no De ancho fijo. La vista previa muestra C1-MX-Online en una sola columna. El botón Siguiente está elegido.
```

3. Separadores (Delimiters) trae casillas para la tabulación, el punto y coma, la coma y el espacio. El guion no está: marca Otro (Other), escríbelo en su cuadro y desmarca las demás. La vista previa ya muestra las tres partes.

```interfaz
app: excel-texto-en-columnas
resaltar: [separadores, vista-previa]
valores:
  separadores: [☐ Tabulación, ☐ Punto y coma, ☐ Coma, ☐ Espacio, '☑ Otro: -']
  vista-previa: [C1, MX, Online]
  botones: [Cancelar, < Atrás, Siguiente >, Finalizar]
elegir:
  botones: Siguiente >
descripcion: El segundo cuadro del asistente. En Separadores solo está marcada la casilla Otro, con un guion. La vista previa muestra tres columnas, C1, MX y Online. El botón Siguiente está elegido.
```

4. Pulsa Siguiente. En el último cuadro se elige el formato de cada columna: déjalas en General. Destino (Destination) dice en qué celda irá la primera parte. Aquí es la del propio código, pero puedes escribir otra. Pulsa Finalizar (Finish).

```interfaz
app: excel-texto-en-columnas
resaltar: destino
valores:
  formato: [◉ General, ○ Texto, ○ Fecha, ○ No importar columna (saltar)]
  destino: $A$1551
  vista-previa: [C1, MX, Online]
  botones: [Cancelar, < Atrás, Siguiente >, Finalizar]
elegir:
  botones: Finalizar
descripcion: El último cuadro del asistente. El formato de la columna es General y Destino, resaltado, dice $A$1551. La vista previa muestra C1, MX y Online. El botón Finalizar está elegido.
```

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: C1
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [C1, MX, Online]
    - ['', '', '']
  desde: A1551
  pestana: Scratch
  mostrar: A1551:C1552
  seleccionar: A1551
descripcion: Excel en la hoja Scratch. A1551, seleccionada, guarda C1; B1551, MX; y C1551, Online. La barra de fórmulas muestra C1, sin ninguna fórmula.
```

Dos guiones dan tres partes. El código entero ya no está en A1551: lo sustituyó la primera parte, C1. Como no hay fórmulas, nada cambiará si más tarde llega otro código.

## Comprueba

A7 guarda C2-ES-Store y B7, una nota tuya. ¿Qué le pasa a la nota si separas el código con el Destino que propone Excel? ¿Cómo la salvas sin moverla?

### Respuesta

ES se escribe en B7, encima de la nota. Cambia Destino por una celda con sitio a su derecha, como D7. Las partes irán a D7, E7 y F7, y A7 y B7 quedarán igual. Si Excel pregunta si quieres reemplazar datos, cancela y elige otro destino.

## Error frecuente

Separar P1-007 y dejar todas las columnas en General. Excel lee la segunda parte como un número y guarda 7. En el último cuadro, haz clic en esa columna de la vista previa y elige Texto (Text): quedará 007.

## Para recordar

Cuenta las partes y deja libres esas columnas.

El resultado son datos sueltos: si el código cambia, repites los pasos.

## Ejercicio

A5 guarda juntos el nombre, el país y el número de un socio.

```datos
tablas:
  - nombre: socios
    columnas: [celda, texto guardado]
    filas: [[A5, Luis;Spain;0042]]
descripcion: La celda A5 guarda Luis;Spain;0042, tres datos separados por punto y coma.
```

¿Qué separador marcas, qué formato das a cada columna y qué queda en A5, B5 y C5?

### Solución

Marcas Punto y coma, que ya tiene su casilla. El nombre y el país pueden quedarse en General. Para el número eliges Texto, porque sus ceros forman parte de él. Quedan Luis, Spain y 0042.
