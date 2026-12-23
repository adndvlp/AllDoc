---
titulo: TEXTSPLIT
orden: 110
busqueda: [DIVIDIRTEXTO, split]
ensena: funcion-textsplit
terminos: [TEXTSPLIT, DIVIDIRTEXTO, derrame, error SPILL]
anticipa: [texto-en-columnas]
referencia: https://support.microsoft.com/es-es/excel/functions/textsplit-function
---

## Qué aprenderás

A repartir todas las partes de un texto entre varias celdas con una sola fórmula.

## Para qué sirve

Recibes códigos con tres datos juntos. Necesitas una columna para el cliente, otra para el país y otra para el canal de venta.

## Idea intuitiva

Piensa en una tira de etiquetas unidas por guiones. Separa la tira por cada guion y coloca las etiquetas una al lado de otra.

```datos
tablas:
  - nombre: partes de C1-MX-Online
    columnas: [cliente, país, canal]
    filas: [[C1, MX, Online]]
    resaltar: {filas: [1]}
descripcion: Los dos guiones marcan tres partes. C1 identifica al cliente, MX significa México y Online indica venta por internet.
```

## Definición precisa

TEXTSPLIT (DIVIDIRTEXTO) toma el texto y un delimitador de columnas. Devuelve una serie de valores que se extiende a las celdas vecinas. Esta expansión desde una sola fórmula se llama derrame. Si el delimitador no aparece, todo el texto queda en la primera celda.

## Ejemplo [1] · Separar un código en tres columnas

1. En Scratch revisa que desde A601 hasta C601 haya tres celdas libres. Usa otra fila vacía si ya guardaste datos ahí.

2. En la primera celda libre que elegiste (A601 en la maqueta), escribe la fórmula con el código y el guion entre comillas. Pulsa Entrar una sola vez y selecciona de nuevo esa misma celda.

```excel probar
=TEXTSPLIT("C1-MX-Online","-")
```

### Resultado

```text
C1	MX	Online
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TEXTSPLIT("C1-MX-Online","-")'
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
    - [C1, MX, Online]
    - ['', '', '']
  desde: A601
  pestana: Scratch
  mostrar: A601:C602
  seleccionar: A601
descripcion: En Scratch, tras pulsar Entrar, A601 muestra C1, B601 muestra MX y C601 muestra Online. Con A601 seleccionada, la barra de fórmulas muestra =TEXTSPLIT("C1-MX-Online","-").
```

Dos guiones producen tres partes. En la maqueta, la fórmula está en A601. Las columnas B y C reciben MX y Online automáticamente. En la práctica web se usan A1, B1 y C1.

## Comprueba

¿Qué verías si usas una coma en lugar del guion para separar ese mismo código?

### Respuesta

El código entero en una única celda. No contiene ninguna coma que indique dónde cortarlo.

## Error frecuente

Si B601 ya tiene un dato, en la práctica aparece `#SPILL!`, aviso de que falta espacio para el resultado. Conserva el dato y escribe la fórmula en una zona vacía con tres celdas libres.

## Nota

Disponible en Microsoft 365 y Excel 2024. Si tu versión no tiene esta función, en la pestaña Datos existe la opción Texto en columnas para separar una copia de la etiqueta.

## Para recordar

Una sola fórmula puede ocupar varias celdas. Cuenta los fragmentos para reservarles sitio.

## Ejercicio

```datos
tablas:
  - nombre: otra etiqueta
    columnas: [producto, color, talla]
    filas: [[P2, Rojo, M]]
descripcion: Se quieren tres columnas. La primera contiene P2, la segunda el color Rojo y la tercera la talla M.
```

La etiqueta P2,Rojo,M combina producto, color y talla. ¿Cómo repartes esas partes en columnas?

### Solución

`=TEXTSPLIT("P2,Rojo,M",",")` devuelve P2, Rojo y M en tres celdas consecutivas. Cada coma separa dos fragmentos.
