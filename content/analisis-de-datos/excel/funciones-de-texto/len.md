---
titulo: LEN
orden: 40
busqueda: [LARGO, longitud]
ensena: funcion-len
terminos: [LEN, LARGO, longitud de texto]
referencia: https://support.microsoft.com/es-es/excel/functions/len-function
---

## Qué aprenderás

A contar todos los caracteres de una etiqueta, incluidos los espacios.

## Para qué sirve

Solo se aceptan códigos de cuatro caracteres. Dos parecen iguales en pantalla, pero uno lleva un espacio al final.

## Idea intuitiva

Reparte los caracteres en casillas. Un espacio también necesita una casilla, aunque no veas tinta en ella.

```datos
tablas:
  - nombre: código C001
    columnas: [puesto, contenido]
    filas: [['1', C], ['2', '0'], ['3', '0'], ['4', '1']]
    resaltar: {filas: [4]}
descripcion: Cada cero ocupa su propio lugar. La cifra 1 ocupa la última casilla, resaltada, así que la longitud de C001 es cuatro.
```

## Definición precisa

LEN (LARGO) devuelve el número de caracteres de un texto. Incluye los espacios al principio, entre palabras y al final. Las comillas que rodean el texto en la fórmula sirven para escribirlo y quedan fuera de la cuenta.

## Ejemplo [1] · Revisar la longitud de un identificador

1. Escribe la fórmula en A531 de Scratch con el código C001 entre comillas.

2. Pulsa Entrar y vuelve a seleccionar A531. Compara el número que aparece con las posiciones de la tabla.

```excel probar
=LEN("C001")
```

### Resultado

```text
4
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=LEN("C001")'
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
    - ['4', '']
    - ['', '']
  desde: A531
  pestana: Scratch
  mostrar: A531:B532
  seleccionar: A531
descripcion: En Scratch, tras pulsar Entrar, A531 muestra 4. Con A531 seleccionada, la barra de fórmulas muestra =LEN("C001").
```

Hay una letra, dos ceros y un uno. Son cuatro caracteres, aunque solo aparezcan tres signos distintos.

## Comprueba

Si añades un espacio al final de C001 dentro de las comillas, ¿seguirá pasando la prueba de cuatro caracteres?

### Respuesta

No. `=LEN("C001 ")` devuelve 5 porque el espacio se suma a los cuatro caracteres originales.

## Error frecuente

`=LEN(001)` devuelve 1. Sin comillas, Excel recibe el número uno y pierde los ceros iniciales. Usa `=LEN("001")` para contar las tres cifras.

## Para recordar

Cuando una longitud sorprenda, busca huecos y ceros que puedan haberse perdido.

## Ejercicio

El código A-12 debe tener cuatro caracteres. ¿Cómo obtienes una respuesta lógica sobre su longitud?

### Solución

`=LEN("A-12")=4` devuelve TRUE. El guion ocupa el segundo lugar y las dos cifras llevan el total a cuatro.
