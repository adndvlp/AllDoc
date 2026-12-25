---
titulo: XLSX, XLSM y CSV
orden: 20
busqueda: [formatos Excel, exportar CSV, formato de archivo, guardar como CSV, se borraron mis fórmulas al guardar]
ensena: formato-de-archivo
terminos: [formato de archivo, formatos de archivo, XLSX, XLSM]
anticipa: [macro]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion, analisis-de-datos/excel/importacion-y-conexiones/csv-txt-y-delimitadores]
referencia: https://support.microsoft.com/es-es/excel/excel-formatting-and-features-that-are-not-transferred-to-other-file-formats
---

## Qué aprenderás

A elegir con qué formato guardar un libro sin perder hojas ni fórmulas.

## Para qué sirve

Leo quiere pasar los gastos a la aplicación donde lleva sus cuentas. Esa aplicación no abre libros de Excel: solo acepta CSV. Ana guarda viaje.xlsx como CSV, se lo manda y sigue trabajando en lo que quedó abierto. Al día siguiente, las fórmulas ya no están.

## Idea intuitiva

Una amiga te pide tu receta de pan. Puedes prestarle el cuaderno entero o mandarle una foto de esa página. En la foto se lee la receta, pero no están las demás páginas, ni el reverso, donde hiciste las cuentas.

```datos
tablas:
  - nombre: 'lo que recibe tu amiga'
    columnas: ['qué', 'cuaderno', 'foto']
    filas: [['la receta', 'sí', 'sí'], ['otras páginas', 'sí', 'no'], ['el reverso', 'sí', 'no']]
    resaltar: {columnas: [foto]}
descripcion: Con el cuaderno, tu amiga recibe la receta, las otras páginas y el reverso con las cuentas. Con la foto, resaltada, solo recibe la receta.
```

El cuaderno es tu libro. Un CSV es la foto: sirve para que otro lea esos datos. Las fórmulas son las cuentas del reverso: en el CSV va el resultado, no cómo salió.

## Definición precisa

El **formato de archivo** (file format) es la manera de guardar lo que hay en un archivo. La extensión lo anuncia. De los que ofrece Excel, estos son los tres que más verás:

- **XLSX**, Libro de Excel (Excel Workbook). Es el normal: guarda las hojas, las fórmulas, los colores y los gráficos.
- **XLSM**, Libro de Excel habilitado para macros (Excel Macro-Enabled Workbook). Guarda lo mismo y, además, las macros: programas escritos dentro del libro, que hacen pasos por ti. Son el tema del grupo siguiente.
- **CSV**. Guarda texto. De todo el libro conserva una sola hoja, la que está a la vista, con los valores tal como se ven.

```datos
tablas:
  - nombre: 'qué conserva cada uno'
    columnas: ['qué', 'XLSX', 'XLSM', 'CSV']
    filas: [['varias hojas', 'sí', 'sí', 'no'], ['fórmulas', 'sí', 'sí', 'no'], ['colores', 'sí', 'sí', 'no'], ['macros', 'no', 'sí', 'no']]
descripcion: XLSX conserva varias hojas, fórmulas y colores, pero no macros. XLSM conserva las cuatro cosas. CSV no conserva ninguna de las cuatro.
```

## Ejemplo [1] · Exportar los gastos

Exportar es guardar unos datos en otro formato para que los use otra aplicación.

1. Abre viaje.xlsx. Con el signo más que está junto a las pestañas, añade una hoja y llámala Personas. Escribe esta tabla empezando en A1. La diferencia es lo que cada quien pagó menos lo que le toca.

```datos
tablas:
  - nombre: 'Personas'
    columnas: ['persona', 'pagó', 'diferencia']
    filas: [['Ana', '=Gastos!C2', '=B2-Gastos!C7'], ['Leo', '=Gastos!C3', '=B3-Gastos!C7'], ['Eva', '=Gastos!C4', '=B4-Gastos!C7']]
descripcion: La tabla de la hoja Personas, con sus títulos en la fila 1. Ana, =Gastos!C2 y =B2-Gastos!C7. Leo, =Gastos!C3 y =B3-Gastos!C7. Eva, =Gastos!C4 y =B4-Gastos!C7.
```

La columna diferencia muestra 72, -48 y -24. Ana pagó 72 de más, y los otros dos se los deben. Guarda el libro.

2. Vuelve a la hoja Gastos. El CSV guarda la hoja que tienes a la vista.
3. Pulsa Archivo > Guardar como y busca Documentos. Escribe el nombre gastos, elige el tipo CSV UTF-8 (delimitado por comas) y guarda:

```interfaz
app: excel-guardar-como
resaltar: [nombre-de-archivo, tipo]
valores:
  carpeta: 'Documentos'
  nombre-de-archivo: 'gastos'
  tipo: 'CSV UTF-8 (delimitado por comas)'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo es gastos y el tipo es CSV UTF-8 (delimitado por comas). El nombre y el tipo están resaltados.
```

4. Si Excel avisa de que solo se guarda la hoja que tienes a la vista, acepta. Si sale una barra que avisa de que se pueden perder datos, déjala ahí: es justo lo que quieres ver.
5. En la pantalla todavía ves las dos hojas y las fórmulas, pero en el archivo no están. Cierra el libro. Si pregunta si quieres guardar los cambios, pulsa el botón para no guardarlos (No guardar, Don't Save). El CSV ya está guardado.
6. Abre tu carpeta de documentos en la computadora y haz doble clic en gastos.csv. En Excel, selecciona C5.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, pestanas]
valores:
  barra-de-titulo: gastos.csv - Excel
  barra-de-formulas: '324'
  pestanas: ['gastos']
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
  pestana: gastos
  mostrar: A1:C7
  seleccionar: C5
descripcion: El archivo gastos.csv abierto en Excel. Tiene una sola hoja, llamada gastos. Se ven los tres gastos, el total 324, las 3 personas y 108 para cada uno. C5 está seleccionada y la barra de fórmulas, resaltada, muestra 324, sin fórmula.
```

Los números son los mismos, pero la hoja Personas no está, y en C5 hay un 324 escrito, sin fórmula. Esto es lo que recibe la aplicación de Leo:

```text
gasto,pagó,importe
cabaña,Ana,180
gasolina,Leo,60
comida,Eva,84
total,,324
personas,,3
cada uno,,108
```

En los países que escriben los decimales con coma verás punto y coma entre los datos, como en «Archivos CSV y delimitadores».

Cierra gastos.csv sin guardar y abre viaje.xlsx. Ahí siguen las dos hojas, con sus fórmulas.

## Comprueba

La aplicación de Leo también quiere la hoja Personas. ¿Cuántos archivos CSV hacen falta en total? Si después cambias la cabaña en viaje.xlsx, ¿qué pasa con ellos?

### Respuesta

Dos, uno por hoja. Para el segundo hay que tener a la vista Personas al guardar.

No cambian: tienen los números del momento en que los guardaste. Hay que volver a exportarlos.

## Error frecuente

Seguir trabajando después de guardar como CSV. Guardas el libro como CSV, escribes una fórmula nueva, guardas otra vez y cierras. Al día siguiente lo abres, y donde estaba la fórmula hay un número escrito.

Después de guardar como CSV, el archivo que queda abierto es el CSV. La barra de título lo dice: gastos, y no viaje. Y en ese formato no cabe una fórmula, solo su resultado.

Después de exportar, cierra el CSV y vuelve a abrir el libro. El CSV se manda; no se trabaja en él.

## Para recordar

Antes de guardar, mira en la barra de título en qué archivo estás escribiendo.

## Ejercicio

La dueña de una tienda lleva tienda.xlsx, con tres hojas: enero, febrero y marzo. Cada hoja tiene una fila de títulos, 10 ventas y una fila de total con una fórmula. Tiene a la vista la hoja febrero y la guarda como CSV. Contesta en papel.

1. ¿De qué mes es el CSV, y cuántas filas tiene?
2. El total de febrero era 200. La dueña abre el CSV y cambia una venta de 30 a 50. ¿Qué dice ahora la fila de total? ¿Qué debería decir?
3. El contador pide los tres meses en CSV. ¿Qué debe hacer la dueña?

### Solución

1. De febrero, la hoja que estaba a la vista. Tiene 12 filas: los títulos, las 10 ventas y el total.
2. Sigue diciendo 200, porque es un número escrito. Debería decir 220.
3. Abrir tienda.xlsx, el libro con las tres hojas y las fórmulas, y guardar un CSV por cada mes, cada uno con otro nombre.
