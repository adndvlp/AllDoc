---
titulo: Limpieza y transformación de datos
orden: 10
busqueda: [data cleaning, calidad, normalizar]
ensena: limpieza-de-datos
terminos: [limpieza de datos, transformar los datos]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-es/Excel/top-ten-ways-to-clean-your-data
---

## Qué aprenderás

A reconocer dos datos que parecen iguales y no lo son para Excel, y a corregirlos sin perder información.

## Para qué sirve

Recibes una lista de clientes escrita por varias personas. Tú ves tres de Mexico, pero Excel cuenta dos. A uno le escribieron espacios de más.

## Idea intuitiva

Dos llaves te parecen idénticas, pero una no abre: tiene una mota de suciedad que no habías visto. La limpias y abre. La llave es la misma; solo le quitaste lo que estorbaba. Con los datos, quien nota la mota es Excel.

```datos
tablas:
  - nombre: antes
    columnas: [cliente, país]
    filas: [[Ana, '"Mexico"'], [Luis, '"␣␣Mexico␣␣"'], [Eva, '"Mexico"']]
    resaltar: {filas: [2]}
  - nombre: después
    columnas: [cliente, país]
    filas: [[Ana, '"Mexico"'], [Luis, '"Mexico"'], [Eva, '"Mexico"']]
    resaltar: {filas: [2]}
operacion: quitar los espacios de más
descripcion: El país de tres clientes. Las comillas marcan dónde empieza y acaba cada texto, y ␣ representa un espacio. Antes, el de Luis lleva dos espacios delante y dos detrás. Después, los tres textos son iguales.
```

## Definición precisa

La **limpieza de datos** corrige lo que impide contar, comparar o calcular: espacios de más, filas repetidas, celdas vacías o números guardados como texto. **Transformar los datos** es cambiar su forma, por ejemplo separar un código en tres columnas. La ayuda de Excel aconseja guardar antes una copia de los originales.

## Ejemplo [1] · Detectar texto con espacios

1. En A1521 de Scratch, la hoja de práctica, escribe la primera fórmula. Mexico lleva dos espacios delante y dos detrás, todos dentro de las comillas. El primer `=` empieza la fórmula; el segundo pregunta si los dos textos son iguales. Pulsa Entrar.
2. En A1522 escribe la segunda. TRIM (ESPACIOS) quita esos espacios antes de comparar. Pulsa Entrar y vuelve a A1522.

```excel probar
="  Mexico  "="Mexico"
=TRIM("  Mexico  ")="Mexico"
```

### Resultado

```text
FALSE
TRUE
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TRIM("  Mexico  ")="Mexico"'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - ['FALSE', '']
    - ['TRUE', '']
  desde: A1521
  pestana: Scratch
  mostrar: A1521:B1522
  seleccionar: A1522
descripcion: En Scratch, tras pulsar Entrar, A1521 muestra FALSE y A1522 muestra TRUE. Con A1522 seleccionada, la barra de fórmulas muestra =TRIM("  Mexico  ")="Mexico".
```

El FALSE de A1521 delata el problema: para Excel, un espacio es un carácter más. Sin los espacios, los dos textos son iguales. TRIM no toca el dato original; devuelve otro ya limpio.

## Comprueba

¿Cuál de estos dos cambios limpia y cuál transforma? Uno quita los espacios de «␣␣Mexico». El otro separa C1-MX-Online en tres columnas.

### Respuesta

El primero limpia: el espacio era un error y el país sigue siendo el mismo. El segundo transforma: el código estaba bien escrito, y ahora sus tres partes están en columnas distintas.

## Error frecuente

Corregir directamente los datos originales. Si quitas algo que hacía falta y guardas el archivo, ya no tienes con qué compararlo. Copia antes la hoja, como hiciste con SalesCopy, y limpia la copia.

## Para recordar

Si dos datos se ven iguales y Excel dice que no, busca un espacio de más.

La copia es tu camino de vuelta si limpias de más.

## Ejercicio

En otra lista de productos quieres saber si el texto de B3 es igual a Mouse.

```datos
tablas:
  - nombre: lista de productos
    columnas: [celda, texto guardado]
    filas: [[B2, '"Cable"'], [B3, '"␣Mouse"']]
descripcion: B2 guarda Cable. B3 guarda Mouse con un espacio delante, representado con ␣.
```

¿Qué fórmula lo comprueba y qué devuelve? ¿Cómo la cambias para que no cuente ese espacio?

### Solución

`=B3="Mouse"` devuelve FALSE por el espacio de delante. `=TRIM(B3)="Mouse"` devuelve TRUE.
