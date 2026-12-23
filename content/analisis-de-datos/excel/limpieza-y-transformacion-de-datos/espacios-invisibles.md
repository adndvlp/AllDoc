---
titulo: Espacios invisibles
orden: 50
busqueda: [espacio no separable, CHAR(160)]
ensena: espacio-de-no-separacion
terminos: [espacio de no separación, UNICHAR]
referencia: https://support.microsoft.com/es-es/excel/functions/trim-function
---

## Qué aprenderás

A encontrar y quitar un espacio que TRIM no elimina.

## Para qué sirve

Copias una lista de nombres de una página web. Le aplicas TRIM y, aun así, Ana no aparece al buscarla. Ves tres letras, pero LEN cuenta cuatro caracteres.

## Idea intuitiva

La sal y el azúcar se ven iguales en la cuchara; la etiqueta del bote dice cuál es cuál. En Excel, la etiqueta de cada carácter es un número.

```datos
tablas:
  - nombre: dos espacios que se ven igual
    columnas: [espacio, número, TRIM]
    filas: [[del teclado, '32', lo quita], [de una web, '160', lo deja]]
    resaltar: {filas: [2]}
descripcion: El espacio que escribes con el teclado tiene el número 32 y TRIM lo quita de los extremos. El que llega de muchas páginas web, resaltado, tiene el 160 y TRIM lo deja.
```

## Definición precisa

El **espacio de no separación** (nonbreaking space) es el carácter número 160. Las páginas web lo usan para que dos palabras no queden en líneas distintas. Según la ayuda de Excel, TRIM no lo quita. En una fórmula se obtiene con `CHAR(160)`. CHAR (CARACTER) devuelve el carácter que tiene ese número.

## Ejemplo [1] · Quitar un espacio de una página web

1. En A1561 de Scratch escribe la primera fórmula. `"Ana"&CHAR(160)` imita el nombre copiado: une Ana con el espacio 160. TRIM intenta limpiarlo y LEN (LARGO) cuenta los caracteres que quedan. Pulsa Entrar.
2. En A1562 escribe la segunda. SUBSTITUTE (SUSTITUIR) recibe el texto, lo que busca, `CHAR(160)`, y lo que pone en su lugar, `" "`, un espacio del teclado. Después TRIM quita ese espacio. Pulsa Entrar y vuelve a A1562.

```excel probar
=LEN(TRIM("Ana"&CHAR(160)))
=TRIM(SUBSTITUTE("Ana"&CHAR(160),CHAR(160)," "))
```

### Resultado

```text
4
Ana
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TRIM(SUBSTITUTE("Ana"&CHAR(160),CHAR(160)," "))'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['4', '']
    - [Ana, '']
  desde: A1561
  pestana: Scratch
  mostrar: A1561:B1562
  seleccionar: A1562
descripcion: En Scratch, tras pulsar Entrar, A1561 muestra 4 y A1562 muestra Ana. Con A1562 seleccionada, la barra de fórmulas muestra =TRIM(SUBSTITUTE("Ana"&CHAR(160),CHAR(160)," ")).
```

El 4 delata al intruso: Ana tiene tres letras y TRIM no bastó. La segunda fórmula cambia primero el espacio 160 por uno normal, que TRIM sí quita. Con `=LEN(A1562)` obtienes 3. Si el nombre copiado está en una celda, escribe su dirección en lugar de `"Ana"&CHAR(160)`.

## Comprueba

Un texto dice «zapato azul», con un espacio 160 en medio. ¿Qué queda si cambias ese espacio por nada, `""`? ¿Y si lo cambias por un espacio normal, `" "`, y aplicas TRIM?

### Respuesta

Con `""` queda «zapatoazul», todo junto. Con `" "` queda «zapato azul», porque TRIM conserva un espacio entre palabras.

## Error frecuente

Escribir el espacio que buscas con la barra espaciadora: `=SUBSTITUTE("Ana"&CHAR(160)," ","")`. Esa fórmula busca el 32, no lo encuentra y devuelve el texto igual, con sus cuatro caracteres. Escribe `CHAR(160)` como segundo argumento.

## Nota

En Excel para Mac, CHAR puede numerar los caracteres de otra manera. Si la fórmula no limpia el texto, cambia `CHAR(160)` por `UNICHAR(160)`. UNICHAR (UNICAR) usa la misma numeración en todos los equipos.

## Para recordar

Si LEN cuenta más de lo que ves, hay algo invisible.

El orden importa: primero sustituir, después recortar.

## Ejercicio

A2 guarda el código P1 con un espacio 160 delante y otro detrás. Escribe en B2 la fórmula que lo limpia y di cuánto da LEN antes y después.

### Solución

`=TRIM(SUBSTITUTE(A2,CHAR(160)," "))` devuelve P1. `=LEN(A2)` da 4 y `=LEN(B2)` da 2: se fueron los dos espacios.
