---
titulo: CHOOSE
orden: 70
busqueda: [ELEGIR, índice]
ensena: funcion-choose
terminos: [CHOOSE, ELEGIR]
referencia: https://support.microsoft.com/es-es/excel/functions/choose-function
---

## Qué aprenderás

A elegir un elemento de una lista por el lugar que ocupa.

## Para qué sirve

Divides el año en cuatro periodos de tres meses llamados trimestres. Te llega el número de trimestre y necesitas la etiqueta del informe.

## Idea intuitiva

Como al contar asientos desde la puerta, el primero ocupa el puesto 1. El orden de la lista determina qué hay en cada posición.

```datos
tablas:
  - nombre: trimestres
    columnas: [puesto, meses, rótulo]
    filas: [['1', ene a mar, Q1], ['2', abr a jun, Q2], ['3', jul a sep, Q3], ['4', oct a dic, Q4]]
    resaltar: {filas: [2]}
descripcion: La etiqueta Q seguida del número identifica cada trimestre. El segundo, de abril a junio, lleva Q2 y aparece resaltado.
```

## Definición precisa

CHOOSE, llamada ELEGIR en español, toma como primer argumento un número de posición o índice. Después vienen los valores entre los que elige. El primer valor de esa lista ocupa la posición 1.

## Ejemplo [1] · Etiqueta de trimestre

1. En Scratch, selecciona A261. Escribe la fórmula con el índice 2 seguido de las cuatro etiquetas entre comillas.

2. Pulsa Entrar y vuelve a seleccionar A261. Cuenta los textos desde Q1.

```excel probar
=CHOOSE(2,"Q1","Q2","Q3","Q4")
```

### Resultado

```text
Q2
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=CHOOSE(2,"Q1","Q2","Q3","Q4")'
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
    - [Q2, '']
    - ['', '']
  desde: A261
  pestana: Scratch
  mostrar: A261:B262
  seleccionar: A261
descripcion: En Scratch, tras pulsar Entrar, A261 muestra Q2. Con A261 seleccionada, la barra de fórmulas muestra =CHOOSE(2,"Q1","Q2","Q3","Q4").
```

El segundo texto de la lista es Q2, el trimestre de abril a junio. El número que fija la posición queda fuera del recuento.

## Comprueba

¿Qué devuelve `=CHOOSE(2,"Q4","Q3","Q2","Q1")`?

### Respuesta

Q3. Al invertir los textos, Q3 pasó a ocupar la segunda posición.

## Error frecuente

Intentar empezar en cero con `=CHOOSE(0,"Q1","Q2")` produce `#VALUE!`, un error de valor. Usa un número del 1 al total de opciones.

```datos
tablas:
  - nombre: dos opciones
    columnas: [índice, resultado]
    filas: [['0', '#VALUE!'], ['1', Q1], ['2', Q2]]
    resaltar: {filas: [2]}
descripcion: 'Con dos opciones, el índice cero provoca #VALUE! y el uno resaltado elige Q1. El dos elige Q2.'
```

## Para recordar

Para elegir por posición, cuenta solo las opciones que siguen al índice.

## Ejercicio

El pedido 104 tiene 3 en E5. Si cada cantidad de una a cuatro unidades tiene un coste de envío de 20, 15, 10 o 0 respectivamente, ¿qué fórmula calcula su coste?

### Solución

`=CHOOSE(Sales!E5,20,15,10,0)` devuelve 10. Las tres unidades hacen que se lea el tercer precio.
