---
titulo: Funciones de texto
orden: 10
busqueda: [texto, strings, limpiar]
ensena: funciones-de-texto
terminos: [función de texto, funciones de texto, cadena de texto]
anticipa: [funcion-mayusculas]
referencia: https://support.microsoft.com/es-es/excel/functions/upper-function
---

## Qué aprenderás

A transformar un texto sin perder el original.

## Para qué sirve

Quieres imprimir los nombres de tus clientes en mayúsculas y mantener la escritura habitual para saludarlos por correo.

## Idea intuitiva

Imagina dos tarjetas. En la primera lees el nombre que te dieron. En la otra imprimes ese mismo nombre con letras mayúsculas.

```datos
tablas:
  - nombre: etiquetas
    columnas: [nombre, impresión]
    filas: [[Ana, ANA], [Luis, LUIS], [Marta, MARTA]]
    resaltar: {filas: [1]}
descripcion: Ana pasa a ANA en la fila resaltada. Luis y Marta se imprimen como LUIS y MARTA sin tocar la primera columna.
```

## Definición precisa

Un **carácter** es una unidad de texto, como una letra, un dígito o un espacio. Una serie de caracteres forma una cadena de texto. Una función de texto trabaja con esa cadena. Por ejemplo, UPPER (MAYUSC) devuelve una copia en mayúsculas.

## Ejemplo [1] · Preparar el nombre de una etiqueta

1. En Customers, la hoja de clientes, busca el nombre Ana en B2.

2. En la hoja de práctica Scratch, escribe en A501 la función y la referencia de ese nombre entre paréntesis. Pulsa Entrar y selecciona A501.

```excel probar
=UPPER(Customers!B2)
```

### Resultado

```text
ANA
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=UPPER(Customers!B2)'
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
    - [ANA, '']
    - ['', '']
  desde: A501
  pestana: Scratch
  mostrar: A501:B502
  seleccionar: A501
descripcion: En Scratch, tras pulsar Entrar, A501 muestra ANA. Con A501 seleccionada, la barra de fórmulas muestra =UPPER(Customers!B2).
```

La primera letra de Ana ya era mayúscula. La función convierte la n y la a finales. B2 conserva Ana y la etiqueta muestra ANA.

## Comprueba

Sin modificar el libro, imagina que B2 contiene «Marta». ¿Qué cambiaría en la etiqueta?

### Respuesta

Mostraría MARTA. La referencia toma el nuevo contenido cada vez que se calcula.

## Error frecuente

`=UPPER("B2")` muestra B2. Las comillas indican que quieres transformar esos dos caracteres. Para leer una celda usa su referencia sin comillas.

## Nota

En la web, la primera fórmula se prueba en A1 de Scratch. Si hay más, se colocan en A11 y A21. Las celdas de los pasos sirven para guardar los ejemplos de este grupo en Excel.

## Para recordar

Conserva el original en una celda y prepara cada versión a partir de su dirección.

## Ejercicio

Luis está en B3 de Customers. Prepara su etiqueta. Sin cambiar B3, propón otra escritura de Luis que conservaría la misma impresión.

### Solución

`=UPPER(Customers!B3)` da LUIS. Si escribieras luis se imprimiría también LUIS porque solo cambian las mayúsculas.
