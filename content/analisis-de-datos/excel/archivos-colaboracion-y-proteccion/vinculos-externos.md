---
titulo: Vínculos externos
orden: 50
busqueda: [workbook links, external links, vínculos rotos, romper vínculos, no se actualiza el otro libro, editar vínculos]
ensena: mantener-vinculos-externos
terminos: [vínculo externo, vínculos externos, libro de origen, libros de origen, Romper vínculos]
anticipa: [habilitar-contenido]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/definicion, analisis-de-datos/excel/referencias/entre-hojas-y-libros, analisis-de-datos/excel/importacion-y-conexiones/cambiar-origen]
referencia: https://support.microsoft.com/es-es/excel/manage-workbook-links
---

## Qué aprenderás

A arreglar un libro que lee números de otro cuando ese otro cambia de nombre, y a cortar esa unión cuando hace falta.

## Para qué sirve

Llevas todos tus viajes en vacaciones.xlsx, que lee el total de viaje.xlsx con una fórmula. Un día ordenas tus carpetas y le cambias el nombre a viaje.xlsx. Después corriges la cabaña, pero vacaciones.xlsx sigue mostrando el total de antes, y ninguna celda da error.

## Idea intuitiva

En tu cuaderno tienes: «La hora del autobús está en el cartel de la calle Sol». El cartel se muda a la calle Luna. Tú vas a la calle Sol, no lo encuentras y te quedas con la última hora que habías copiado.

```datos
tablas:
  - nombre: 'lo que dice tu cuaderno'
    columnas: ['dónde mirar', 'última hora copiada']
    filas: [['calle Sol', '8:15']]
    resaltar: {columnas: [dónde mirar]}
  - nombre: 'la realidad'
    columnas: ['dónde está', 'hora de hoy']
    filas: [['calle Luna', '8:40']]
descripcion: Tu cuaderno dice que mires en la calle Sol, resaltado, y la última hora copiada es 8:15. En realidad el cartel está en la calle Luna y la hora de hoy es 8:40.
```

Hay dos arreglos. Si vas a consultar el cartel más veces, corrige la dirección. Si no, copia la hora de hoy y tacha la dirección.

## Definición precisa

Un **vínculo externo** (external link) es otro nombre del vínculo de libro, la referencia a una celda de otro archivo. Ese otro archivo es el **libro de origen** (source workbook). El tuyo guarda dos cosas: dónde está el libro de origen y el último valor que leyó. Si no lo encuentra, se queda con ese valor.

En el panel Vínculos de libro (Workbook Links) están los dos arreglos:

- Cambiar origen (Change Source): le dices cuál es ahora el libro de origen.
- **Romper vínculos** (Break Links): cada fórmula que lee ese libro se convierte en el número que muestra en ese momento, aunque sea viejo. No se puede deshacer.

Para que tu libro lea otra vez los de origen, pulsa el botón para actualizar todo (Actualizar todo, Refresh All), arriba en ese mismo panel.

## Ejemplo [1] · El libro que cambió de nombre

1. Abre viaje.xlsx, el de tu computadora. Su total es 324. Crea también un libro en blanco y guárdalo en Documentos con el nombre vacaciones.
2. En vacaciones.xlsx, escribe esto en la Hoja1. Para la fórmula de B2, escribe un signo igual, pasa a la ventana de viaje.xlsx, haz clic en la celda C5 de Gastos y pulsa Entrar.

```datos
tablas:
  - nombre: 'Hoja1, desde A1'
    columnas: ['viaje', 'costó']
    filas: [['lago', '=[viaje.xlsx]Gastos!$C$5'], ['playa', '200'], ['total', '=SUM(B2:B3)']]
descripcion: La hoja de vacaciones.xlsx, con sus títulos en la fila 1. Lago, =[viaje.xlsx]Gastos!$C$5. Playa, 200. Total, =SUM(B2:B3).
```

El lago muestra 324 y el total, 524. Guarda y cierra los dos libros.

3. En tu carpeta de documentos, haz clic derecho en viaje.xlsx, elige Cambiar nombre (Rename) y llámalo viaje-lago.xlsx. Si tu computadora no muestra el .xlsx del final, escribe solo viaje-lago. Ábrelo, escribe en C2 los 210 del recibo de la cabaña y guárdalo: su total es ahora 354. Ciérralo.
4. Abre vacaciones.xlsx. Si Excel pregunta por los vínculos, pulsa el botón para actualizarlos (Actualizar, Update) o para habilitar el contenido (Habilitar contenido, Enable Content). Si después avisa de que no puede actualizar alguno, pulsa el botón para continuar (Continuar, Continue). El lago sigue en 324.
5. En la pestaña Datos (Data) de la cinta, pulsa Vínculos de libro. En algunas versiones el botón tiene otro nombre (Editar vínculos, Edit Links) y abre un cuadro con las mismas opciones. En el panel, pulsa los tres puntos de viaje.xlsx y elige Cambiar origen:

```interfaz
app: excel-vinculos-de-libro
resaltar: menu
valores:
  libros: ['viaje.xlsx']
  menu: ['Cambiar origen', 'Abrir libro', 'Romper vínculos']
elegir: {menu: 'Cambiar origen'}
descripcion: El panel Vínculos de libro. Arriba está Actualizar todo. En la lista está viaje.xlsx. El menú de sus tres puntos tiene Cambiar origen, elegido y resaltado, Abrir libro y Romper vínculos.
```

6. Busca viaje-lago.xlsx en Documentos, elígelo y acepta. Selecciona B2.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: vacaciones.xlsx - Excel
  barra-de-formulas: '=''C:\Documentos\[viaje-lago.xlsx]Gastos''!$C$5'
  pestanas: ['Hoja1']
hoja:
  datos:
    - ['viaje', 'costó']
    - ['lago', '354']
    - ['playa', '200']
    - ['total', '554']
  desde: A1
  pestana: Hoja1
  mostrar: A1:B4
  seleccionar: B2
descripcion: El libro vacaciones.xlsx después de cambiar el origen. Lago muestra 354, playa 200 y el total es 554. B2 está seleccionada y la barra de fórmulas, resaltada, muestra la carpeta C:, Documentos, el libro viaje-lago.xlsx entre corchetes, la hoja Gastos y la celda $C$5.
```

La fórmula ya nombra viaje-lago.xlsx, y el lago vale 354. Delante lleva la carpeta, porque el libro de origen está cerrado; en tu computadora será otra más larga. Guarda vacaciones.xlsx.

## Comprueba

Imagina, sin tocar los libros, que cambias la playa a 250 y, en viaje-lago.xlsx, la gasolina de 60 a 70. Guardas y actualizas los vínculos. ¿Qué muestra cada fila de vacaciones.xlsx?

### Respuesta

El lago, 364, porque lee el total del otro libro. La playa, 250. El total, 614.

## Error frecuente

Mandar por correo un libro con los vínculos puestos. Una amiga abre tu vacaciones.xlsx en su computadora, permite actualizar y Excel no encuentra viaje-lago.xlsx: está en la tuya. Ella ve los últimos números y no puede ponerlos al día.

Si solo necesita los números, comprueba que están al día, guarda una copia de vacaciones.xlsx y, en la copia, elige Romper vínculos. El lago pasa a ser un 354 escrito. Manda esa copia y conserva la tuya con su fórmula.

## Para recordar

Antes de cambiar el nombre de un libro, piensa si otro lo está leyendo.

## Ejercicio

En familia.xlsx, cada gasto de la casa lee la celda B1 de otro libro. Hazlo en papel.

```datos
tablas:
  - nombre: 'familia.xlsx'
    columnas: ['gasto', 'lee de', 'muestra']
    filas: [['luz', 'luz.xlsx', '40'], ['agua', 'agua.xlsx', '20'], ['internet', 'red.xlsx', '30']]
descripcion: Los tres gastos de familia.xlsx. Luz lee de luz.xlsx y muestra 40. Agua lee de agua.xlsx y muestra 20. Internet lee de red.xlsx y muestra 30.
```

Con familia.xlsx cerrado, pasan dos cosas. En luz.xlsx, B1 cambia a 45. Y red.xlsx pasa a llamarse internet.xlsx, y ahí B1 cambia a 35.

1. Abres familia.xlsx y actualizas. ¿Qué muestra cada gasto, y cuánto suman?
2. ¿Qué arreglas, y cuánto suman después?
3. Quieres mandarle el libro a tu hermano para que solo vea los números. ¿Qué haces, y en qué orden?

### Solución

1. La luz, 45. El agua, 20. Internet se queda en 30, porque su libro de origen ya no está con ese nombre. Suman 95.
2. Con Cambiar origen, internet pasa a leer internet.xlsx y muestra 35. Suman 100.
3. Primero, arreglar internet, para no mandar un número viejo. Después, guardar una copia. Por último, romper los vínculos en la copia y mandarla.
