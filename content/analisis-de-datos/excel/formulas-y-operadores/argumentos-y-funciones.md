---
titulo: Argumentos y funciones
orden: 60
ensena: funcion
terminos: [función, funciones, argumento, argumentos, MAX, MIN]
referencia: https://support.microsoft.com/es-es/office/informaci%C3%B3n-general-sobre-f%C3%B3rmulas-en-excel-ecfdc708-9162-49e8-b993-c311f47ca173
busqueda: [argumentos, sintaxis, funciones]
---

## Qué aprenderás

A usar una función: un cálculo que Excel ya trae hecho y que recibe sus datos entre paréntesis.

## Para qué sirve

Quieres el mayor de varios importes. Compararlos de dos en dos sería largo; Excel ya tiene una función que lo hace de una vez.

## Idea intuitiva

Una función es una máquina con nombre: le das datos y te devuelve un resultado.

```diagrama
tipo: flujo
nodos:
  - {id: datos, rotulo: 10 · 30 · 20}
  - {id: maquina, rotulo: MAX}
  - {id: salida, rotulo: '30'}
flechas:
  - [datos, maquina, entran]
  - [maquina, salida, devuelve el mayor]
descripcion: Los números 10, 30 y 20 entran en la función MAX, que devuelve el mayor, 30.
```

## Definición precisa

Según la ayuda de Excel, una **función** devuelve un valor. Se escribe con su nombre y, entre paréntesis, sus **argumentos**: los datos que recibe, separados por comas. Un argumento puede ser un número, una celda o un rango de celdas. Un rango de otra hoja se escribe como una celda: `Sales!I2:I5` es el rango I2:I5 de Sales.

## Ejemplo [1] · Elegir máximo

1. En Scratch, ve a Z1 con el cuadro de nombres.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=MAX(10,30,20)
```

### Resultado

```text
30
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MAX(10,30,20)'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '30']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
  pestana: Scratch
  mostrar: Z1:Z2
  seleccionar: Z1
descripcion: Excel en la hoja Scratch después de pulsar Entrar. Z1, seleccionada, muestra 30, y la barra de fórmulas, resaltada, muestra =MAX(10,30,20).
```

MAX recibió tres argumentos y devolvió el mayor.

## Comprueba

MIN hace lo contrario: devuelve el menor. ¿Qué da `=MIN(Sales!I2,Sales!I3,Sales!I4)`?

### Respuesta

200: los importes son 200, 300 y 600.

## Error frecuente

Copiar el separador sin mirar tu Excel. Este curso escribe los decimales con punto y separa los argumentos con coma. Si tu Excel escribe los decimales con coma, como 0,25, suele separar con punto y coma: `=MAX(10;30;20)`. El curso usa los nombres en inglés; MAX y MIN se llaman igual en español, y cada ficha te dirá el nombre cuando cambie.

## Para recordar

Nombre, paréntesis y argumentos separados por comas.

Una celda o un rango también sirven de argumento.

## Ejercicio

Quieres el mayor importe de los pedidos 101 a 104, que están en I2:I5 de Sales. ¿Qué fórmula escribes y qué da?

### Solución

`=MAX(Sales!I2:I5)`, que da 600. Un rango es un solo argumento con varias celdas dentro.
