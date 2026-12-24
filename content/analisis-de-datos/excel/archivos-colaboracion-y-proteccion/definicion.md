---
titulo: Archivos, colaboración y protección
orden: 10
busqueda: [xlsx, xlsm, compartir, proteger, copia de un libro, trabajar varios en un libro]
ensena: libro-en-la-nube
terminos: [en la nube, OneDrive]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/definicion, analisis-de-datos/excel/agregaciones/sum, analisis-de-datos/excel/formulas-y-operadores/definicion]
referencia: https://support.microsoft.com/es-es/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring
---

## Qué aprenderás

A distinguir una copia de un libro del libro mismo, y a saber por qué importa cuando lo usan varias personas.

## Para qué sirve

Ana, Leo y Eva vuelven de un viaje. Ana lleva los gastos en un libro de Excel y se lo manda por correo a los otros dos. Leo corrige un número y Eva, otro. Ahora hay tres libros con el mismo nombre, y ninguno tiene las dos correcciones.

## Idea intuitiva

La lista de compras está pegada en el refrigerador. Todos escriben en la misma, así que siempre está completa. Si cada quien se lleva una fotocopia, lo que uno escribe en la suya no aparece en las demás.

```datos
tablas:
  - nombre: 'una sola lista'
    columnas: ['quién', 'escribe', 'lo ven']
    filas: [['Leo', 'huevos', 'los tres'], ['Eva', 'café', 'los tres']]
  - nombre: 'una fotocopia cada uno'
    columnas: ['quién', 'escribe', 'lo ven']
    filas: [['Leo', 'huevos', 'solo Leo'], ['Eva', 'café', 'solo Eva']]
    resaltar: {columnas: [lo ven]}
descripcion: Con una sola lista, Leo escribe huevos y Eva, café, y los tres ven las dos cosas. Con una fotocopia cada uno, los huevos solo los ve Leo y el café solo lo ve Eva.
```

## Definición precisa

- Un libro guardado en una carpeta de tu computadora es un archivo tuyo. Si se lo mandas a alguien, recibe una **copia**: otro archivo. Desde ese momento, lo que cambies en uno no pasa al otro.
- Un libro guardado **en la nube** (in the cloud) está en computadoras de una empresa, conectadas a internet, y entras a él con tu cuenta, es decir, con tu correo y una contraseña. Las personas que tú elijas abren ese mismo archivo, no una copia. La nube de Microsoft, la empresa que hace Excel, se llama **OneDrive**.

El nombre del grupo junta tres asuntos: con qué formato se guarda un libro, cómo protegerlo de los descuidos y de quien no debe leerlo, y cómo trabajar varias personas en él. Al final verás qué hacer cuando se borra un dato o cuando un libro cambia de nombre.

## Ejemplo [1] · Guardar un libro y su copia

1. Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Gastos y pulsa Entrar.
2. Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige la de tus documentos (Documentos, Documents). En el nombre del archivo escribe viaje. Deja el tipo que propone Excel y pulsa el botón para guardar (Guardar, Save). Usarás viaje.xlsx en todo este grupo.
3. Escribe esta tabla empezando en A1. Donde dice (vacío), no escribas nada. Las celdas de la columna importe con un signo igual son fórmulas; si tu Excel está en español, escribe SUMA en lugar de SUM.

```datos
tablas:
  - nombre: 'Gastos, desde A1'
    columnas: ['gasto', 'pagó', 'importe']
    filas: [['cabaña', 'Ana', '180'], ['gasolina', 'Leo', '60'], ['comida', 'Eva', '84'], ['total', '(vacío)', '=SUM(C2:C4)'], ['personas', '(vacío)', '3'], ['cada uno', '(vacío)', '=C5/C6']]
descripcion: La tabla de gastos, con sus títulos en la fila 1. Cabaña, la pagó Ana, 180. Gasolina, Leo, 60. Comida, Eva, 84. Total, con la fórmula =SUM(C2:C4). Personas, 3. Cada uno, con la fórmula =C5/C6.
```

El total es 324 y a cada uno le tocan 108. Guarda el libro (Archivo > Guardar; en inglés, Save).

4. Ahora haz la copia de Leo. Pulsa otra vez Archivo > Guardar como, elige la misma carpeta y escribe el nombre viaje-leo. Si en el menú no está Guardar como, lee antes la nota del final de esta ficha.

```interfaz
app: excel-guardar-como
resaltar: [nombre-de-archivo]
valores:
  carpeta: 'Documentos'
  nombre-de-archivo: 'viaje-leo'
  tipo: 'Libro de Excel'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo, resaltado, es viaje-leo y el tipo es Libro de Excel. Abajo están los botones Guardar y Cancelar.
```

Pulsa Guardar. La barra de título dice viaje-leo: ya no estás en viaje.xlsx, sino en su copia.

5. Leo encontró el recibo de la cabaña: costó 210. En C2 escribe 210 y pulsa Entrar. Guarda y cierra el libro.
6. Abre viaje.xlsx (Archivo > Abrir; en inglés, Open) y selecciona C5.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: viaje.xlsx - Excel
  barra-de-formulas: '=SUM(C2:C4)'
  pestanas: ['Gastos']
hoja:
  datos:
    - ['gasto', 'pagó', 'importe']
    - ['cabaña', 'Ana', '180']
    - ['gasolina', 'Leo', '60']
    - ['comida', 'Eva', '84']
    - ['total', '', '324']
    - ['personas', '', '3']
    - ['cada uno', '', '108']
  desde: A1
  pestana: Gastos
  mostrar: A1:C7
  seleccionar: C5
descripcion: La hoja Gastos del libro viaje.xlsx. Cabaña, Ana, 180. Gasolina, Leo, 60. Comida, Eva, 84. El total es 324, son 3 personas y a cada uno le tocan 108. C5 está seleccionada y la barra de fórmulas muestra =SUM(C2:C4).
```

En viaje.xlsx la cabaña sigue en 180. La corrección está solo en la copia:

```datos
tablas:
  - nombre: 'los dos libros'
    columnas: ['libro', 'cabaña', 'total']
    filas: [['viaje', '180', '324'], ['viaje-leo', '210', '354']]
    resaltar: {filas: [2]}
descripcion: En viaje.xlsx la cabaña es 180 y el total, 324. En viaje-leo.xlsx, resaltado, la cabaña es 210 y el total, 354.
```

Ningún libro sabe que el otro existe. Con un solo libro en la nube, Leo habría corregido ese mismo archivo, y los tres verían 354. Más adelante, en este mismo grupo, verás cómo.

## Comprueba

Ana guarda el libro en la nube y deja entrar a Leo y a Eva. Leo corrige la gasolina, y Eva, la comida. ¿Cuántos libros hay, y qué correcciones ve Ana? Esa noche, Eva guarda una copia en su computadora. ¿Verá en ella lo que Leo corrija mañana?

### Respuesta

Hay un libro, y Ana ve las dos correcciones.

No. La copia de Eva es otro archivo, y se queda con lo que había esa noche. Para ver lo de Leo tiene que abrir el libro de la nube.

## Error frecuente

Abrir el libro original para cada cambio y guardarlo con otro nombre. Un mes después, la carpeta se ve así:

```datos
tablas:
  - nombre: 'la carpeta'
    columnas: ['archivo', 'tiene']
    filas: [['viaje-final', 'la cabaña nueva'], ['viaje-final2', 'la comida nueva'], ['viaje-ahora-si', 'la gasolina nueva']]
descripcion: Una carpeta con tres archivos. viaje-final tiene la cabaña nueva. viaje-final2 tiene la comida nueva. viaje-ahora-si tiene la gasolina nueva.
```

Cada archivo salió del original, no del anterior, y a los tres les falta algo. El nombre no lo dice.

Para arreglarlo, elijan un libro, pasen a él los otros dos cambios y aparten los demás. Desde ese día, todos usan solo ese.

## Nota

En algunas computadoras, la carpeta de documentos ya está dentro de OneDrive. Lo notas porque, después de guardar, el menú Archivo ofrece guardar una copia (Guardar una copia, Save a Copy) y no Guardar como. Para que los ejemplos te salgan igual, guarda el libro en la carpeta de descargas (Descargas, Downloads), que suele estar solo en tu computadora, y usa esa carpeta donde aquí dice Documentos.

## Para recordar

Antes de corregir un libro que usa más gente, pregunta cuál es el bueno.

## Ejercicio

Marta organiza una fiesta con el libro fiesta.xlsx. Se lo manda por correo a dos amigos, y cada uno cambia una cosa en el suyo. Hazlo en papel.

```datos
tablas:
  - nombre: 'fiesta.xlsx, el de Marta'
    columnas: ['cosa', 'cuántas', 'precio']
    filas: [['sillas', '8', '5'], ['mesas', '2', '20']]
  - nombre: 'lo que cambia cada quien'
    columnas: ['quién', 'en su libro']
    filas: [['Marta', 'nada'], ['Rosa', '10 sillas'], ['Iván', '3 mesas']]
descripcion: El libro de Marta tiene 8 sillas a 5 y 2 mesas a 20. Marta no cambia nada en el suyo. Rosa cambia en el suyo las sillas a 10. Iván cambia en el suyo las mesas a 3.
```

1. ¿Qué total calcula cada uno de los tres libros?
2. ¿Cuál es el total con los dos cambios? ¿En qué libro está?
3. Marta tiene los tres archivos en su computadora. ¿Qué debe hacer para que su libro sea el bueno?

### Solución

1. El de Marta, 8 × 5 + 2 × 20 = 80. El de Rosa, 50 + 40 = 90. El de Iván, 40 + 60 = 100.
2. 50 + 60 = 110. No está en ninguno.
3. Escribir en su libro 10 sillas y 3 mesas, y avisar a los otros dos de que ya no usen los suyos. Con un solo libro en la nube no habría hecho falta.
