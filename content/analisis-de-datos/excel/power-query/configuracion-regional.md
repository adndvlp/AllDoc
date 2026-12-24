---
titulo: Configuración regional
orden: 25
busqueda: [locale, fecha americana, día y mes cambiados, coma decimal, using locale, formato de fecha de otro país]
ensena: configuracion-regional
terminos: [configuración regional]
requiere: [analisis-de-datos/excel/power-query/tipos-y-encabezados]
referencia: https://support.microsoft.com/es-es/excel/set-a-locale-or-region-for-data-power-query
---

## Qué aprenderás

A leer bien las fechas y los números que alguien escribió en otro país.

## Para qué sirve

Una tienda de Estados Unidos te manda sus entregas. Una dice 03/04/2026. Allí es el 4 de marzo. Tu Excel puede entender 3 de abril, y no te avisa.

## Idea intuitiva

La misma nota, leída por dos personas:

```datos
tablas:
  - nombre: 'la misma nota'
    columnas: ['escrito', 'en México', 'en EE. UU.']
    filas: [['03/04/2026', '3 abr', '4 mar'], ['12/25/2026', 'no existe', '25 dic']]
    resaltar: {columnas: [en EE. UU.]}
descripcion: 03/04/2026 es 3 de abril en México y 4 de marzo en Estados Unidos. 12/25/2026 no existe en México, porque no hay mes 25, y en Estados Unidos es 25 de diciembre.
```

Ninguna lee mal. Falta saber de dónde es quien la escribió.

## Definición precisa

La **configuración regional** (locale) dice con las costumbres de qué país está escrito un dato: si va primero el día o el mes, y si los decimales llevan coma o punto.

Excel usa la de tu computadora. En el editor puedes elegir otra para una sola columna, al cambiar su tipo.

Importa sobre todo cuando la columna es texto y pasa a ser fecha o número. Una vez leída, la fecha es un día concreto, y en tu hoja se verá con tu orden de siempre.

## Ejemplo [1] · Leer fechas de Estados Unidos

1. En consultas.xlsx, en la hoja Scratch, selecciona A2450:A2452 y ponles el formato Texto (en Inicio, en la lista de formatos de número). Así Excel no toca lo que escribas.
2. Escribe esta lista:

```datos
tablas:
  - nombre: 'lista para Scratch'
    columnas: ['celda', 'escribe']
    filas: [['A2450', 'entrega'], ['A2451', '03/04/2026'], ['A2452', '12/25/2026']]
descripcion: En A2450 escribe entrega, en A2451 03/04/2026 y en A2452 12/25/2026.
```

3. Haz clic en A2450 y pulsa Datos > De una tabla o rango. Mira que La tabla tiene encabezados esté marcada; si no, márcala. Pulsa Aceptar.
4. Mira el icono de entrega. Tiene que ser el de texto. Si es otro, Excel ya ha leído las fechas a su manera: pasa el ratón por el paso Tipo cambiado y pulsa su X. Verás ABC 123. También sirve: el dato vuelve a ser el texto que escribiste.
5. Haz clic derecho en el encabezado entrega. Elige Cambiar tipo y después Usar configuración regional (Using Locale):

```interfaz
app: excel-editor-de-power-query
resaltar: menu
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  menu: ['Quitar', 'Cambiar tipo ▸', 'ABC Texto', 'Usar configuración regional…']
  pasos: ['Origen', 'Tipo cambiado']
elegir: {cinta: 'Inicio', menu: 'Usar configuración regional…'}
vista:
  columnas: {entrega: texto}
  filas:
    - ['03/04/2026']
    - ['12/25/2026']
  elegir: 'entrega'
descripcion: El editor con la columna entrega, de texto, con 03/04/2026 y 12/25/2026. Está abierto el menú de la columna, resaltado, con Cambiar tipo y, dentro, Usar configuración regional, elegido.
```

6. Elige el tipo Fecha y la configuración Inglés (Estados Unidos). Pulsa Aceptar:

```interfaz
app: excel-tipo-con-configuracion-regional
resaltar: [tipo-de-datos, configuracion-regional]
valores:
  tipo-de-datos: 'Fecha'
  configuracion-regional: 'Inglés (Estados Unidos)'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Cambiar tipo con configuración regional. El tipo de datos es Fecha y la configuración regional es Inglés (Estados Unidos), los dos resaltados.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: vista-previa
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  pasos: ['Origen', 'Tipo cambiado', 'Tipo cambiado con configuración regional']
  estado: '1 columna, 2 filas'
elegir: {cinta: 'Inicio'}
vista:
  columnas: {entrega: fecha}
  filas:
    - ['04/03/2026']
    - ['25/12/2026']
descripcion: El editor con la columna entrega, que ahora lleva el icono de fecha. Las dos filas dicen 04/03/2026 y 25/12/2026.
```

Son el 4 de marzo y el 25 de diciembre, las fechas que quiso decir la tienda. Se ven con el día primero porque la figura es de una computadora que las escribe así. En una de Estados Unidos dirían 3/4/2026 y 12/25/2026.

Compara con lo que habría pasado al elegir Fecha en el icono, sin decir el país, en esa misma computadora:

```datos
tablas:
  - nombre: 'entrega como Fecha'
    columnas: ['escrito', 'sin país', 'EE. UU.']
    filas: [['03/04/2026', '3 abr', '4 mar'], ['12/25/2026', 'Error', '25 dic']]
    resaltar: {columnas: [sin país]}
descripcion: Sin decir el país, 03/04/2026 queda como 3 de abril y 12/25/2026 da Error. Con Estados Unidos, quedan como 4 de marzo y 25 de diciembre.
```

Cierra el editor con la X y descarta los cambios. La lista de Scratch puede quedarse.

## Comprueba

La tienda te manda otras tres fechas: 01/02/2026, 05/06/2026 y 07/08/2026. Tu computadora pone primero el día. Eliges Fecha en el icono, sin decir el país. ¿Cuántas dan Error? ¿Cuántas quedan bien?

### Respuesta

Ninguna da Error y ninguna queda bien. Las tres existen con el día primero: 1 de febrero, 5 de junio y 7 de agosto. La tienda quería decir 2 de enero, 6 de mayo y 8 de julio.

## Error frecuente

Elegir tu país en el cuadro. Es lo que Excel ya hacía sin preguntarte. Hay que elegir el de quien escribió los datos.

## Nota

- Si todos los datos de una consulta vienen del mismo país, puedes fijarlo para todo el libro: Datos > Obtener datos > Opciones de consulta (Query Options) > Configuración regional, en la parte del libro actual. Lo que elijas en una columna manda sobre eso.
- Un número escrito 1,250 puede ser mil doscientos cincuenta o uno y cuarto. Es el mismo problema, y se arregla en el mismo cuadro con el tipo Número decimal.

## Para recordar

Que no haya errores no significa que las fechas estén bien.

Pregunta de qué país viene el archivo antes de tocar el tipo.

Busca un día mayor que 12: es el que delata el orden.

## Ejercicio

Un proveedor de España te manda dos precios como texto: 1,50 y 2,25. En España la coma separa los decimales. Tu Excel usa el punto para los decimales y la coma para los miles.

1. ¿Qué tipo y qué configuración regional eliges en el cuadro?
2. ¿Cuánto deben sumar los dos precios?
3. Sin decir el país, Excel puede pasar por alto la coma y leer 150 y 225. ¿Cuánto sumarían?

### Solución

1. Número decimal y español de España.
2. 1.50 + 2.25 = 3.75.
3. 150 + 225 = 375, cien veces más. Los precios parecen números normales, así que conviene comparar uno con el original.
