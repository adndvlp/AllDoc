---
titulo: Quitar duplicados en una consulta
orden: 50
busqueda: [trim, clean, replace null, remove duplicates, lista única, valores únicos, duplicados quitados]
ensena: quitar-duplicados-en-una-consulta
terminos: [quitar duplicados en una consulta]
requiere: [analisis-de-datos/excel/power-query/recortar-y-limpiar-texto, analisis-de-datos/excel/power-query/elegir-columnas, analisis-de-datos/excel/limpieza-y-transformacion-de-datos/quitar-duplicados]
referencia: https://learn.microsoft.com/en-us/power-query/working-with-duplicates
---

## Qué aprenderás

A sacar una lista sin repetidos que se rehace cada vez que actualizas.

## Para qué sirve

Quieres mandar un aviso a quienes dejaron su correo. Ana lo dejó tres veces. En la hoja podrías borrar las filas repetidas, pero perderías por dónde llegó cada una. Y la semana que viene habría que repetirlo.

## Idea intuitiva

En la puerta de una fiesta apuntas a cada persona que entra. Si alguien sale y vuelve, ya está en tu lista y no lo apuntas otra vez. La gente puede pasar cinco veces y tu lista tener tres nombres.

```datos
tablas:
  - nombre: 'la puerta'
    columnas: ['pasa', '¿lo apuntas?']
    filas: [['Ana', 'sí'], ['Luis', 'sí'], ['Ana', 'ya está'], ['Eva', 'sí'], ['Ana', 'ya está']]
    resaltar: {filas: [3, 5]}
descripcion: 'Pasan cinco veces por la puerta, en este orden: Ana, Luis, Ana, Eva y Ana. Apuntas a Ana, a Luis y a Eva la primera vez. Las otras dos veces de Ana, resaltadas, ya está en la lista.'
```

## Definición precisa

**Quitar duplicados en una consulta** (Remove Duplicates) deja una sola fila por cada valor distinto de las columnas que elijas.

- Solo mira las columnas elegidas. Con una, basta que se repita en esa. Con varias, tiene que repetirse la combinación.
- Las mayúsculas cuentan: Ana y ana son dos.
- A diferencia del botón de la hoja, no promete que se quede la primera de las repetidas. Si solo dejas la columna que comparas, da igual cuál sea.

La tabla de la hoja conserva todas sus filas.

## Ejemplo [1] · Crear lista única

La hoja Leads (contactos) tiene cinco contactos, con su número, su correo y por dónde llegaron:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: '1'
  pestanas: ['pedidos', 'completados', 'clientes', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['lead_id', 'email', 'source']
    - ['1', 'ana@example.com', 'Ads']
    - ['2', 'luis@example.com', 'Organic']
    - ['3', 'ana@example.com', 'Referral']
    - ['4', 'eva@example.com', 'Ads']
    - ['5', 'ana@example.com', 'Ads']
  pestana: Leads
  mostrar: A1:B6
  seleccionar: A2
  tabla: A1:C6
descripcion: La hoja Leads con cinco contactos. Se ven su número y su correo. El correo de ana está en las filas 2, 4 y 6, el de luis en la 3 y el de eva en la 5.
```

1. En consultas.xlsx, en la hoja Leads, haz clic en A2 y pulsa Datos > De una tabla o rango.
2. Haz clic derecho en el encabezado email (correo) y elige Quitar otras columnas. Quedan cinco correos.
3. Haz clic derecho otra vez en email y elige Quitar duplicados (Remove Duplicates):

```interfaz
app: excel-editor-de-power-query
resaltar: menu
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  menu: ['Quitar otras columnas', 'Quitar duplicados', 'Quitar errores']
  nombre: 'tLeads'
  pasos: ['Origen', 'Tipo cambiado', 'Otras columnas quitadas']
elegir: {cinta: 'Inicio', menu: 'Quitar duplicados'}
vista:
  columnas: {email: texto}
  filas:
    - ['ana@example.com']
    - ['luis@example.com']
    - ['ana@example.com']
    - ['eva@example.com']
    - ['ana@example.com']
  elegir: 'email'
descripcion: El editor con la columna email y cinco filas. ana aparece en la primera, la tercera y la quinta. Está abierto el menú de la columna, resaltado, con Quitar duplicados elegido.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, pasos]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'tLeads'
  pasos: ['Origen', 'Tipo cambiado', 'Otras columnas quitadas', 'Duplicados quitados']
  estado: '1 columna, 3 filas'
elegir: {cinta: 'Inicio', pasos: 'Duplicados quitados'}
vista:
  columnas: {email: texto}
  filas:
    - ['ana@example.com']
    - ['luis@example.com']
    - ['eva@example.com']
  elegir: 'email'
descripcion: El editor con tres filas, ana@example.com, luis@example.com y eva@example.com, y un paso nuevo, Duplicados quitados.
```

Tres correos para el aviso. En Leads siguen los cinco contactos.

Si quisieras tener la lista en una hoja, le pondrías un nombre y la cargarías desde la pestaña Inicio, como las otras. Esta vez, cierra el editor con la X y descarta los cambios.

## Comprueba

Imagina que el contacto 3 hubiera escrito su correo así: Ana@example.com, con mayúscula. ¿Cuántas filas quedarían? ¿Qué paso añadirías, y dónde?

### Respuesta

Cuatro, porque Ana y ana se escriben distinto. Añadirías Formato > minúsculas antes de quitar los duplicados. Después ya no serviría: el repetido habría pasado.

## Error frecuente

Quitar duplicados con todas las columnas elegidas. Aquí ninguna fila se repite entera, porque cada contacto tiene su número:

```datos
tablas:
  - nombre: 'los tres contactos de ana'
    columnas: ['lead_id', 'email', 'source']
    filas: [[1, 'ana@…', 'Ads'], [3, 'ana@…', 'Referral'], [5, 'ana@…', 'Ads']]
    resaltar: {columnas: [lead_id]}
descripcion: Los tres contactos con el correo de ana tienen los números 1, 3 y 5, resaltados. source, por dónde llegaron, dice Ads, Referral y Ads. No hay dos filas iguales.
```

Seguirían las cinco filas. Elige solo las columnas que dicen qué es repetido para ti.

## Para recordar

Primero Recortar y minúsculas; después, Quitar duplicados.

Antes de pulsar, termina esta frase: «dos filas son la misma cosa si coinciden en…».

## Ejercicio

Un club de lectura apunta cada préstamo:

```datos
tablas:
  - nombre: 'préstamos'
    columnas: ['socio', 'libro']
    filas: [['Ana', 'mapas'], ['Luis', 'plantas'], ['Ana', 'mapas'], ['Ana', 'plantas'], ['Luis', 'plantas']]
descripcion: Cinco préstamos. Ana se llevó mapas, Luis plantas, Ana mapas otra vez, Ana plantas y Luis plantas otra vez.
```

1. ¿Cuántas filas quedan si eliges solo socio?
2. ¿Y si eliges socio y libro?
3. Quieres saber qué libros distintos ha leído cada socio. ¿Cuál de las dos te sirve?

### Solución

1. Dos, una de Ana y otra de Luis.
2. Tres: Ana y mapas, Luis y plantas, Ana y plantas.
3. La segunda. Con solo socio perderías uno de los dos libros de Ana, y no puedes estar seguro de cuál.
