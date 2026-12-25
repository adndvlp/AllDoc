---
titulo: LEFT, RIGHT y MID
orden: 30
busqueda: [IZQUIERDA, DERECHA, EXTRAE]
ensena: extraer-caracteres
terminos: [LEFT, IZQUIERDA, RIGHT, DERECHA, MID, EXTRAE]
referencia: https://support.microsoft.com/es-es/excel/functions/mid-function
---

## Qué aprenderás

A extraer caracteres de un lugar conocido de un código.

## Para qué sirve

En la etiqueta P123 la primera letra indica el tipo de artículo y las cifras identifican el producto. Necesitas consultar ambas partes por separado.

## Idea intuitiva

Escribe una posición sobre cada carácter. Si quieres dos caracteres empezando en el segundo, toma el segundo y el tercero.

```datos
tablas:
  - nombre: código P123
    columnas: [posición, '1', '2', '3', '4']
    filas: [[carácter, P, '1', '2', '3']]
    resaltar: {filas: [1]}
descripcion: En la fila resaltada, P ocupa el lugar 1. Las cifras 1, 2 y 3 ocupan los lugares 2, 3 y 4 respectivamente.
```

## Definición precisa

LEFT (IZQUIERDA) toma caracteres desde el comienzo. RIGHT (DERECHA) toma los últimos. Ambas reciben el texto y cuántos caracteres quieres. MID (EXTRAE) recibe el texto, la posición inicial contada desde 1 y la cantidad.

## Ejemplo [1] · Leer un código por partes

1. En A521, A522 y A523 de Scratch escribe una fórmula en cada celda. La primera pide un carácter por la izquierda. La segunda pide tres por la derecha. La tercera comienza en la posición 2 y lee dos caracteres.

2. Pulsa Entrar tras cada fórmula y vuelve a seleccionar A523.

```excel probar
=LEFT("P123",1)
=RIGHT("P123",3)
=MID("P123",2,2)
```

### Resultado

```text
P
123
12
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MID("P123",2,2)'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - [P, '']
    - ['123', '']
    - ['12', '']
  desde: A521
  pestana: Scratch
  mostrar: A521:B523
  seleccionar: A523
  texto: [A522, A523]
descripcion: En Scratch, tras pulsar Entrar, A521 muestra P, A522 muestra 123 y A523 muestra 12. Con A523 seleccionada, la barra de fórmulas muestra =MID("P123",2,2).
```

Del código P123 salen la letra P, el texto 123 y el texto 12. La tercera fórmula se detiene antes de la última cifra. En la web aparecen en A1, A11 y A21.

## Comprueba

¿Qué sucede con los ceros si cambias el código de la segunda fórmula a P007?

### Respuesta

`=RIGHT("P007",3)` conserva 007. El resultado es texto y se guardan los tres caracteres.

## Error frecuente

`=MID("P123",0,2)` da `#VALUE!` (error de valor). La posición 0 no existe. Empieza en 1 para incluir la P.

## Para recordar

Decide desde qué extremo contar. Si ya sabes dónde empieza el fragmento, indica la posición y la longitud.

## Ejercicio

```datos
tablas:
  - nombre: código de almacén
    columnas: [zona, signo, serie]
    filas: [[MX, '-', '425']]
descripcion: La zona MX ocupa las dos primeras posiciones. Tras un guion van las tres cifras de la serie 425.
```

En MX-425, extrae las dos letras y las tres cifras sin el guion.

### Solución

`=LEFT("MX-425",2)` da MX. `=MID("MX-425",4,3)` da 425 porque la cuarta posición queda justo después del guion.
