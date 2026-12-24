---
titulo: Recortar y limpiar el texto de una columna
orden: 47
busqueda: [trim, clean, minúsculas, mayúsculas, formato de texto, espacios al final, text.trim]
ensena: recortar-en-una-consulta
terminos: [recortar el texto]
requiere: [analisis-de-datos/excel/power-query/pasos-aplicados, analisis-de-datos/excel/funciones-de-texto/trim-y-clean]
referencia: https://learn.microsoft.com/en-us/powerquery-m/text-trim
---

## Qué aprenderás

A igualar, en toda una columna, textos que solo parecen iguales.

## Para qué sirve

El mismo correo te llega dos veces: una con un espacio delante y otra en mayúsculas. Para una consulta son dos correos distintos. Si cuentas clientes, te sale uno de más.

## Idea intuitiva

Para saber si dos llaves son iguales, las pones una sobre otra. Si una lleva cinta pegada, no encajan, aunque abran la misma puerta. Primero la limpias y después comparas.

```datos
tablas:
  - nombre: 'antes: dos distintos'
    columnas: ['correo']
    filas: [['␣ana@example.com'], ['ANA@example.com␣']]
    resaltar: {filas: [1, 2]}
  - nombre: 'después: iguales'
    columnas: ['correo']
    filas: [['ana@example.com'], ['ana@example.com']]
descripcion: El signo ␣ marca un espacio. Antes hay un correo con un espacio delante y otro en mayúsculas con un espacio detrás. Después, los dos dicen ana@example.com, sin espacios.
```

## Definición precisa

En la pestaña Transformar (Transform) del editor, el botón Formato (Format) cambia el texto de la columna elegida, en todas sus filas:

- **Recortar el texto** (Trim) es quitarle los espacios del principio y del final.
- Las órdenes minúsculas (lowercase) y MAYÚSCULAS (UPPERCASE) cambian las letras.
- Limpiar (Clean) quita señales que no se ven, como un salto de línea.

Recortar no hace lo mismo que TRIM en la hoja. No toca los espacios de en medio:

```datos
tablas:
  - nombre: '␣Ana␣␣Ruiz␣'
    columnas: ['con', 'queda']
    filas: [['TRIM, en la hoja', 'Ana␣Ruiz'], ['Recortar, en el editor', 'Ana␣␣Ruiz']]
    resaltar: {filas: [2]}
descripcion: El texto tiene un espacio delante, dos en medio y uno detrás. TRIM deja un solo espacio en medio. Recortar, resaltado, quita los de los extremos y deja los dos de en medio.
```

## Ejemplo [1] · Igualar una lista de correos

1. En consultas.xlsx, en la hoja Scratch, escribe esta lista. Donde veas ␣, pulsa la barra espaciadora:

```datos
tablas:
  - nombre: 'lista para Scratch'
    columnas: ['celda', 'escribe']
    filas: [['A2460', 'correo'], ['A2461', '␣ana@example.com'], ['A2462', 'ANA@example.com␣'], ['A2463', 'luis@example.com']]
descripcion: En A2460 escribe correo. En A2461, un espacio y ana@example.com. En A2462, ANA@example.com con ANA en mayúsculas y un espacio detrás. En A2463, luis@example.com.
```

2. Haz clic en A2460 y pulsa Datos > De una tabla o rango. Mira que La tabla tiene encabezados esté marcada; si no, márcala. Después acepta el cuadro.
3. En la pestaña Transformar (Transform) del editor, pulsa Formato (Format) y elige Recortar:

```interfaz
app: excel-editor-de-power-query
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Formato ▾'
  lista: ['minúsculas', 'MAYÚSCULAS', 'Recortar', 'Limpiar']
  pasos: ['Origen', 'Tipo cambiado']
elegir: {cinta: 'Transformar', lista: 'Recortar'}
vista:
  columnas: {correo: texto}
  filas:
    - [' ana@example.com']
    - ['ANA@example.com ']
    - ['luis@example.com']
  elegir: 'correo'
descripcion: El editor con la pestaña Transformar. El botón Formato está abierto y su lista, resaltada, tiene Recortar elegido. La columna correo tiene tres filas. Los espacios de las dos primeras apenas se notan.
```

4. Vuelve a Formato y elige minúsculas.

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  pasos: ['Origen', 'Tipo cambiado', 'Texto recortado', 'Texto en minúsculas']
  estado: '1 columna, 3 filas'
elegir: {cinta: 'Transformar', pasos: 'Texto en minúsculas'}
vista:
  columnas: {correo: texto}
  filas:
    - ['ana@example.com']
    - ['ana@example.com']
    - ['luis@example.com']
  elegir: 'correo'
descripcion: El editor con tres filas, ana@example.com, ana@example.com y luis@example.com, todas en minúsculas y sin espacios. Hay dos pasos nuevos, Texto recortado y Texto en minúsculas.
```

Las dos primeras filas ya son idénticas. Siguen siendo tres: igualar los textos no quita repetidos, los deja listos para que otro paso los encuentre.

Cierra el editor con la X y descarta los cambios.

## Comprueba

Una columna tiene «␣Ana␣Ruiz» y «Ana␣␣Ruiz». Le aplicas Recortar. ¿Quedan iguales las dos filas?

### Respuesta

No. La primera pierde el espacio de delante y queda «Ana␣Ruiz». La segunda no cambia, porque sus dos espacios están en medio. En la hoja, TRIM las habría dejado iguales.

## Error frecuente

Usar Limpiar en un texto escrito en dos líneas dentro de la misma celda. Quita el salto y no pone nada en su lugar, así que las palabras se juntan:

```datos
tablas:
  - nombre: 'dirección'
    columnas: ['antes', 'después']
    filas: [['Calle 5⏎Centro', 'Calle 5Centro']]
    resaltar: {columnas: [después]}
descripcion: El signo ⏎ marca el salto de línea entre Calle 5 y Centro, sin ningún espacio. Después de Limpiar queda Calle 5Centro, sin separación.
```

Antes de cargar, mira en la vista previa alguna fila de las que tenían dos líneas. Si las palabras se han juntado, borra ese paso con su X.

## Para recordar

Un espacio al final no se ve, pero cuenta.

Lo que llegue mal escrito mañana pasará por los mismos pasos.

## Ejercicio

Una columna de ciudades tiene estas cinco filas:

```datos
tablas:
  - nombre: 'ciudades'
    columnas: ['ciudad']
    filas: [['Lima'], ['␣Lima'], ['LIMA'], ['Cusco'], ['Cusco␣']]
descripcion: Cinco filas. Lima, Lima con un espacio delante, LIMA en mayúsculas, Cusco y Cusco con un espacio detrás.
```

1. ¿Cuántos textos distintos hay al principio?
2. ¿Cuántos quedan después de Recortar?
3. ¿Y si además eliges minúsculas?

### Solución

1. Cinco. No hay dos filas escritas exactamente igual.
2. Tres: Lima, LIMA y Cusco. Desaparecen los espacios, pero las mayúsculas siguen contando.
3. Dos: lima y cusco.
