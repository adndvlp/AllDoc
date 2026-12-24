---
titulo: Historial de versiones
orden: 46
busqueda: [version history, restore previous version, recuperar versión anterior, volver atrás en Excel, quién cambió el libro]
ensena: historial-de-versiones
terminos: [historial de versiones]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial]
referencia: https://support.microsoft.com/es-es/excel/restore-a-previous-version-of-an-excel-file
---

## Qué aprenderás

A abrir tu libro tal como estaba en otro momento y a recuperar algo que se borró.

## Para qué sirve

En viaje-compartido.xlsx, alguien borró la gasolina. El Autoguardado guardó también ese error, y quien lo hizo ya cerró el libro. Deshacer no sirve: solo deshace lo que hiciste tú desde que lo abriste.

## Idea intuitiva

Una familia construye su casa y toma una foto cada semana. Si un día alguien derriba una pared, en la foto de la semana anterior se ve cómo era.

```datos
tablas:
  - nombre: 'fotos de la obra'
    columnas: ['semana', 'paredes', 'ventanas']
    filas: [['1', '4', '0'], ['2', '5', '3'], ['3', '4', '7']]
    resaltar: {celdas: [[3, paredes]]}
descripcion: 'Tres fotos. En la semana 1 hay 4 paredes y ninguna ventana. En la 2, 5 paredes y 3 ventanas. En la 3, 7 ventanas y 4 paredes, resaltado: falta una pared.'
```

En la foto de la semana 2 está la pared que falta. Pero a esa foto también le falta algo: las 4 ventanas que se pusieron después. Con un libro puedes hacer algo más que mirar la foto: volver a ese día.

## Definición precisa

El **historial de versiones** (Version History) es la lista de versiones anteriores de un libro que OneDrive va guardando mientras se trabaja en él. De cada una dice la fecha, la hora y quién cambió el libro. Puedes abrirla para mirarla o restaurarla (Restaurar, Restore): el libro vuelve a ser como era entonces.

OneDrive no las guarda para siempre: las más viejas se van borrando.

Solo lo tienen los libros guardados en la nube. Con un libro de tu computadora, haz tú la foto: antes de un cambio grande, guarda una copia con la fecha en el nombre y no trabajes en ella.

## Ejemplo [1] · Recuperar la gasolina

Necesitas viaje-compartido.xlsx, el libro de la nube de las fichas anteriores. Si no lo tienes, sigue el ejemplo con las figuras.

1. Abre viaje-compartido.xlsx. Después de «Coautoría», tiene 186 en C2, 63 en C3 y un total de 333. Si acabas de hacer esa ficha, cierra el libro, espera unos minutos y ábrelo otra vez, para que OneDrive guarde esta versión.
2. Borra un dato a propósito: selecciona C3 y pulsa la tecla de borrar (Suprimir, Delete). El total baja a 270 y a cada uno le tocan 90. Espera otra vez unos minutos y cierra el libro.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: viaje-compartido.xlsx - Excel
  barra-de-formulas: '=SUM(C2:C4)'
  pestanas: ['Gastos', 'Personas']
hoja:
  datos:
    - ['gasto', 'pagó', 'importe']
    - ['cabaña', 'Ana', '186']
    - ['gasolina', 'Leo', '']
    - ['comida', 'Eva', '84']
    - ['total', '', '270']
    - ['personas', '', '3']
    - ['cada uno', '', '90']
  desde: A1
  pestana: Gastos
  mostrar: A1:C7
  seleccionar: C5
descripcion: viaje-compartido.xlsx después del borrado. La cabaña es 186, la gasolina está vacía y la comida es 84. El total es 270 y a cada uno le tocan 90. C5 está seleccionada.
```

3. Abre otra vez el libro. Haz clic en su nombre, arriba, en la barra de título, y elige Historial de versiones. También está en la página de información del libro (Archivo > Información; en inglés, Info). Se abre un panel a la derecha:

```interfaz
app: excel-historial-de-versiones
resaltar: versiones
valores:
  versiones: ['2/9/2026 18:40 · Leo', '2/9/2026 18:05 · Ana', '2/8/2026 21:10 · Ana']
  acciones: ['Abrir versión']
elegir: {versiones: '2/9/2026 18:05 · Ana'}
descripcion: 'El panel Historial de versiones. Tiene tres versiones, de la más nueva a la más vieja: 9 de febrero de 2026 a las 18:40, de Leo; el mismo día a las 18:05, de Ana, elegida y resaltada; y 8 de febrero a las 21:10, de Ana. Debajo está la acción Abrir versión.'
```

Las fechas y los nombres serán los tuyos. OneDrive no guarda una versión por cada cambio, sino de rato en rato.

4. Abre la versión anterior al borrado (Abrir versión, Open version). Aparece en otra ventana, solo para leer. Comprueba que C3 tiene 63. Si ninguna versión lo tiene, mira una cualquiera, ciérrala y vuelve a escribir 63 a mano.
5. En esa misma ventana, arriba de la hoja, pulsa el botón para restaurarla (Restaurar, Restore).

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: viaje-compartido.xlsx - Excel
  barra-de-formulas: '=SUM(C2:C4)'
  pestanas: ['Gastos', 'Personas']
hoja:
  datos:
    - ['gasto', 'pagó', 'importe']
    - ['cabaña', 'Ana', '186']
    - ['gasolina', 'Leo', '63']
    - ['comida', 'Eva', '84']
    - ['total', '', '333']
    - ['personas', '', '3']
    - ['cada uno', '', '111']
  desde: A1
  pestana: Gastos
  mostrar: A1:C7
  seleccionar: C5
descripcion: viaje-compartido.xlsx después de restaurar. La cabaña es 186, la gasolina vuelve a ser 63 y la comida es 84. El total es 333 y a cada uno le tocan 111. C5 está seleccionada.
```

El libro es otra vez el de antes del borrado, para todos los que lo usan.

## Comprueba

Ana restaura la versión de las 18:05. A las 18:30, Leo había cambiado la comida de 84 a 88. ¿Qué número queda en la comida? ¿Por qué?

### Respuesta

Queda 84. Restaurar trae el libro entero de esa hora, y a las 18:05 la comida todavía era 84. El cambio de Leo se va con el error.

## Error frecuente

Restaurar una versión vieja por una sola celda. El lunes alguien borra un dato. El viernes lo notas y restauras la versión del domingo. El dato vuelve, pero el libro ya no tiene lo que el equipo anotó de lunes a viernes.

Si después del error hubo cambios buenos, no restaures. Abre la versión vieja, copia solo la celda que falta y pégala en el libro de hoy.

¿Ya la restauraste? Lo del viernes no se perdió: el libro de ese día también quedó en el historial. Restaura esa versión y después copia solo la celda de la vieja.

## Para recordar

Antes de restaurar, pregunta qué se anotó después de esa hora.

## Ejercicio

En la rifa de una escuela, cada quien anota lo que vendió. Estas son las tres últimas versiones de rifa.xlsx:

```datos
tablas:
  - nombre: 'lo que dice cada versión'
    columnas: ['quién', 'lunes', 'martes', 'hoy']
    filas: [['Ana', '10', '10', '10'], ['Luis', '20', '20', 'falta'], ['Eva', '15', '15', 'falta'], ['Iván', 'aún no', '25', '25'], ['Rosa', 'aún no', 'aún no', '5']]
    resaltar: {columnas: [hoy]}
descripcion: 'Tres versiones. El lunes: Ana 10, Luis 20 y Eva 15. El martes, además, Iván 25. Hoy: Ana 10, Iván 25 y Rosa 5; faltan Luis y Eva.'
```

Donde dice «aún no», esa persona todavía no había anotado su venta. Hoy alguien borró a Luis y a Eva sin querer.

1. ¿Cuánto suma cada versión?
2. ¿Cuánto sumaría el libro si restauras la del martes? ¿Qué se pierde?
3. ¿Qué harías tú, y cuánto suma el libro al terminar?

### Solución

1. El lunes, 45. El martes, 70. Hoy, 40.
2. Sumaría 70. Se pierden los 5 de Rosa.
3. Abrir la versión del martes, copiar las filas de Luis y de Eva y pegarlas en el libro de hoy: 40 + 20 + 15 = 75.
