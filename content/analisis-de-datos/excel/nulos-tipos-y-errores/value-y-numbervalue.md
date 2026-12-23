---
titulo: VALUE y NUMBERVALUE
orden: 70
busqueda: [VALOR, VALOR.NUMERO, texto a número]
ensena: conversion-numerica
terminos: [función VALUE, NUMBERVALUE, VALOR.NUMERO, conversión numérica]
referencia: https://support.microsoft.com/es-es/excel/functions/numbervalue-function
---

## Qué aprenderás

A transformar un texto en una cantidad con la que puedas calcular.

## Para qué sirve

Una factura dice «1.200,50». Quieres sumar ese importe a otros, pero la hoja espera un punto para separar los decimales.

## Idea intuitiva

Lee la cifra por partes. El punto agrupa miles. La coma separa los cincuenta centavos.

```datos
tablas:
  - nombre: lectura del importe
    columnas: [parte, significado]
    filas: [['1.200', mil doscientos], [',50', medio peso]]
    resaltar: {filas: [2]}
descripcion: El punto agrupa tres cifras. La coma de la fila resaltada introduce cincuenta centavos, que equivalen a medio peso.
```

## Definición precisa

La función VALUE (VALOR) convierte texto que Excel reconoce como número según los signos que tu equipo usa para los miles y los decimales. NUMBERVALUE (VALOR.NUMERO) permite indicar qué signo separa los decimales y cuál agrupa los miles, en ese orden.

## Ejemplo [1] · Leer el importe de una factura

1. En A361 de Scratch escribe la fórmula. El primer argumento es el texto completo de la factura. El segundo es una coma entre comillas y el tercero, un punto entre comillas.

2. Pulsa Entrar y selecciona A361. Distingue las comas entre argumentos de la coma escrita como texto.

```excel probar
=NUMBERVALUE("1.200,50",",",".")
```

### Resultado

```text
1200.5
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=NUMBERVALUE("1.200,50",",",".")'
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
    - ['1200.5', '']
    - ['', '']
  desde: A361
  pestana: Scratch
  mostrar: A361:B362
  seleccionar: A361
descripcion: En Scratch, tras pulsar Entrar, A361 muestra 1200.5. Con A361 seleccionada, la barra de fórmulas muestra =NUMBERVALUE("1.200,50",",",".").
```

Mil doscientos más medio peso son 1200.5. La práctica usa punto decimal y omite el último cero porque no cambia la cantidad.

## Comprueba

¿Qué cambiarías para leer «1,200.50» sin cambiar la cantidad?

### Respuesta

Usaría `=NUMBERVALUE("1,200.50",".",",")`. Ahora el punto abre la parte decimal y la coma agrupa los miles.

## Error frecuente

`=VALUE("0075")` devuelve 75. Si 0075 identifica un pedido, pierde dos cifras necesarias para reconocerlo. Conserva los códigos como texto.

## Para recordar

Para leer importes de otro lugar, averigua qué signo introduce los centavos antes de convertir.

## Ejercicio

Una transferencia dice «2,505.75». ¿Cómo obtienes el valor y compruebas que es numérico?

### Solución

`=NUMBERVALUE("2,505.75",".",",")` da 2505.75. El punto precede a los centavos. `=ISNUMBER(NUMBERVALUE("2,505.75",".",","))` devuelve TRUE.
