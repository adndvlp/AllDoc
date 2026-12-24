---
titulo: Cruzar dos listas
orden: 55
busqueda: [comparar listas, comparar dos hojas, faltantes, qué falta, cruce, diferencias entre listas]
ensena: cruzar-dos-listas
terminos: [cruzar dos listas, cruce de dos listas]
requiere: [analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruces-y-conciliacion, analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial, analisis-de-datos/excel/xlookup-y-xmatch/definicion, analisis-de-datos/excel/xlookup-y-xmatch/valor-si-no-se-encuentra, analisis-de-datos/excel/matrices-dinamicas/vstack-y-hstack, analisis-de-datos/excel/matrices-dinamicas/unique, analisis-de-datos/excel/matrices-dinamicas/sort-y-sortby, analisis-de-datos/excel/funciones-logicas/or-y-not, analisis-de-datos/excel/funciones-logicas/if, analisis-de-datos/excel/referencias/absolutas, analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series]
referencia: https://support.microsoft.com/es-es/office/c%C3%B3mo-comparar-datos-en-dos-columnas-para-buscar-duplicados-en-excel-fbeab47c-dd7a-4cf2-8aaf-50fc19d85dcc
---

## Qué aprenderás

A poner dos listas lado a lado para ver en qué filas no coinciden.

## Para qué sirve

Los encargos de tu tía suman 195. En el banco entraron 199. Son 4 de diferencia, casi nada. ¿Alguien dejó propina? Para saberlo hay que mirar encargo por encargo.

## Idea intuitiva

Invitas a tres personas a cenar y vienen tres. ¿Todo bien? Pones las dos listas en una sola:

```datos
tablas:
  - nombre: 'la cena'
    columnas: ['persona', 'invitación', 'asistió']
    filas: [['Ana', 'sí', 'sí'], ['Luis', 'sí', 'no'], ['Eva', 'sí', 'sí'], ['Rui', 'no', 'sí']]
    resaltar: {filas: [2, 4]}
descripcion: Cuatro personas. Ana, con invitación, asistió. Luis, con invitación, no asistió. Eva, con invitación, asistió. Rui, sin invitación, asistió. Están resaltados Luis y Rui.
```

Luis no vino y Rui vino sin invitación. Al contar solo cuántos eran, uno tapaba al otro.

## Definición precisa

**Cruzar dos listas** es reunirlas en una tabla con una fila por cada clave que aparezca en cualquiera de las dos. Cada fila queda en uno de estos casos:

- **Coincide:** está en las dos con el mismo valor.
- **No coincide:** está en las dos con valores distintos.
- **Falta en la segunda:** solo está en la primera.
- **Falta en la primera:** solo está en la segunda.

Hace falta una clave que las dos listas compartan y que no se repita dentro de ninguna, como el número del encargo. Si sumas las diferencias de todas las filas, contando 0 donde falta, sale la diferencia de los totales.

## Ejemplo [1] · Comparar los encargos con el banco

1. Abre encargos.xlsx. Con el botón + (Nueva hoja) añade una hoja y llámala Banco. Escribe, empezando en A1, los pagos que entraron en la cuenta. Cada uno lleva el número del encargo.

```datos
tablas:
  - nombre: 'Banco'
    columnas: ['encargo', 'pagado']
    filas: [['1', '30'], ['2', '54'], ['4', '35'], ['5', '25'], ['6', '40'], ['7', '15']]
descripcion: La hoja Banco. Encargo 1, pagado 30. Encargo 2, 54. Encargo 4, 35. Encargo 5, 25. Encargo 6, 40. Encargo 7, 15.
```

2. Añade otra hoja, llámala Cruce y escribe en la fila 1 encargo, lista, banco y diferencia.
3. En A2 escribe esta fórmula y pulsa Entrar. Junta los números de las dos hojas (VSTACK, APILARV), quita los repetidos (UNIQUE, UNICOS) y los ordena (SORT, ORDENAR).

```excel
=SORT(UNIQUE(VSTACK(Encargos!A2:A7,Banco!A2:A7)))
```

4. En B2, C2 y D2 escribe estas tres, una en cada celda. Pulsa Entrar después de cada una.

```excel
=XLOOKUP(A2,Encargos!$A$2:$A$7,Encargos!$C$2:$C$7,"falta")
=XLOOKUP(A2,Banco!$A$2:$A$7,Banco!$B$2:$B$7,"falta")
=IF(OR(B2="falta",C2="falta"),"falta",B2-C2)
```

Las dos primeras buscan el encargo en cada hoja (XLOOKUP, BUSCARX) y escriben falta si no está. La tercera avisa si falta en alguna. Si no, resta.

5. Selecciona B2:D2 y arrastra el controlador de relleno hasta la fila 8.
6. En A9 escribe total. En B9 escribe `=SUM(B2:B8)`, en C9 `=SUM(C2:C8)` y en D9 `=B9-C9`. SUM se salta la palabra falta. Pulsa Entrar y vuelve a seleccionar D9.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: encargos.xlsx - Excel
  barra-de-formulas: '=B9-C9'
  pestanas: ['Clientes', 'Encargos', 'Banco', 'Cruce']
hoja:
  datos:
    - ['encargo', 'lista', 'banco', 'diferencia']
    - ['1', '30', '30', '0']
    - ['2', '45', '54', '-9']
    - ['3', '20', 'falta', 'falta']
    - ['4', '35', '35', '0']
    - ['5', '25', '25', '0']
    - ['6', '40', '40', '0']
    - ['7', 'falta', '15', 'falta']
    - ['total', '195', '199', '-4']
  desde: A1
  pestana: Cruce
  mostrar: A1:D9
  seleccionar: D9
descripcion: La hoja Cruce. Encargo 1, lista 30, banco 30, diferencia 0. Encargo 2, 45, 54, -9. Encargo 3, 20, falta, falta. Encargo 4, 35, 35, 0. Encargo 5, 25, 25, 0. Encargo 6, 40, 40, 0. Encargo 7, falta, 15, falta. Total, 195, 199, -4. D9 está seleccionada.
```

La diferencia de 4 no era una propina. Eran tres problemas que se tapaban:

- **Encargo 2:** en la libreta de tu tía también dice 45. El cliente pagó 54, 9 de más.
- **Encargo 3:** nadie ha pagado los 20.
- **Encargo 7:** entraron 15 de un encargo que no está en la lista.

En la resta lista − banco, lo que el banco tiene de más cuenta en negativo y lo que le falta, en positivo: −9 + 20 − 15 = −4. Guarda el libro.

## Comprueba

Imagina, sin tocar la hoja, que hoy te pagan los 20 del encargo 3. Los apuntas en la fila 8 de Banco y cambias las fórmulas para que los rangos de esa hoja lleguen hasta ahí. ¿Cuánto será la diferencia de los totales? ¿Queda más por resolver que antes, o menos?

### Respuesta

195 − 219 = −24. La diferencia crece y, sin embargo, queda menos por resolver: solo los encargos 2 y 7. El tamaño de la diferencia no dice cuántos problemas hay.

## Error frecuente

Poner en la columna A solo los encargos de tu lista, del 1 al 6. El cruce parece completo, pero el encargo 7 no aparece por ningún lado.

La causa: XLOOKUP solo busca lo que tú le pides, y nadie le pidió el 7. Se nota en el total: la columna banco suma 184, y en la hoja Banco hay 199. Empieza siempre por las claves de las dos listas.

## Nota

VSTACK está en Microsoft 365 y Excel 2024. Sin ella, escribe a mano en A2:A8 los números del 1 al 7.

Si un mismo encargo sale dos veces en la columna A, sus números están guardados como texto en una de las dos hojas. En esa hoja, conviértelos con VALUE (VALOR) en una columna nueva y usa esa columna en las fórmulas.

## Para recordar

Una diferencia pequeña merece la misma revisión que una grande.

## Ejercicio

Una papelería compara lo que dice su libreta con lo que contó en el estante. Hazlo en papel.

```datos
tablas:
  - nombre: 'libreta'
    columnas: ['artículo', 'cuántos']
    filas: [['lápiz', '40'], ['goma', '12'], ['regla', '7']]
  - nombre: 'estante'
    columnas: ['artículo', 'cuántos']
    filas: [['goma', '21'], ['lápiz', '40'], ['tijera', '3']]
descripcion: La libreta. Lápiz 40, goma 12 y regla 7. El estante. Goma 21, lápiz 40 y tijera 3.
```

1. ¿Cuántas filas tendrá el cruce? Escríbelo, con libreta − estante en la última columna.
2. ¿Cuál es la diferencia de los totales? ¿Cómo se explica fila por fila?
3. ¿Qué fila parece un error al escribir el número?

### Solución

Son cuatro filas, una por artículo:

```datos
tablas:
  - nombre: 'cruce'
    columnas: ['artículo', 'libreta', 'estante', 'dif.']
    filas: [['goma', '12', '21', '−9'], ['lápiz', '40', '40', '0'], ['regla', '7', 'falta', 'falta'], ['tijera', 'falta', '3', 'falta']]
descripcion: El cruce. Goma, 12, 21, −9. Lápiz, 40, 40, 0. Regla, 7, falta, falta. Tijera, falta, 3, falta.
```

La libreta suma 59 y el estante, 64: la diferencia es −5. Sale de −9 por la goma, 7 por la regla y −3 por la tijera.

La goma: 12 y 21 tienen las mismas cifras al revés. Cuéntalas otra vez para saber cuál es el bueno.
