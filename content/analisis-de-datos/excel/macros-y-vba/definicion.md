---
titulo: Macros y VBA
orden: 10
busqueda: [macro, VBA, automatización, grabar una macro, repetir los mismos pasos]
ensena: macro
terminos: [macro, macros, Grabar macro]
anticipa: [vba]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/definicion, analisis-de-datos/excel/archivos-colaboracion-y-proteccion/xlsx-xlsm-y-csv]
referencia: https://support.microsoft.com/es-es/excel/automate-tasks-with-the-macro-recorder
---

## Qué aprenderás

A grabar unos clics para que Excel los repita por ti.

## Para qué sirve

Cada lunes preparas la misma hoja: escribes el título, lo pones en negrita y lo pones en cursiva. Son siempre los mismos clics. Un lunes tienes prisa, te saltas uno, y la hoja sale distinta.

## Idea intuitiva

Algunos pianos eléctricos tienen un botón para grabar. Lo pulsas, tocas una canción y lo pulsas otra vez. Desde entonces el piano toca solo la canción cuando se lo pides, con las mismas teclas y en el mismo orden. Si te equivocaste en una nota, también la repite.

```diagrama
tipo: flujo
nodos:
  - {id: graba, rotulo: 'Empiezas a grabar'}
  - {id: toca, rotulo: 'Tocas la canción'}
  - {id: para, rotulo: 'Paras la grabación'}
  - {id: repite, rotulo: 'El piano la repite'}
flechas:
  - [graba, toca]
  - [toca, para]
  - [para, repite]
descripcion: 'Cuatro pasos unidos por flechas: empiezas a grabar, tocas la canción, paras la grabación y el piano la repite.'
```

## Definición precisa

Una **macro** es una lista de pasos guardada con un nombre dentro de un libro. Cuando la ejecutas (Run), es decir, cuando le pides a Excel que la haga, Excel da esos pasos uno detrás de otro.

La manera más corta de crear una es **Grabar macro** (Record Macro). Desde ese momento hasta que detienes la grabación, Excel anota lo que haces:

- Anota lo que cambia en el libro, no el tiempo. A diferencia del piano, no repite las pausas.
- Anota en qué celda haces clic. Si no cambias de hoja mientras grabas, no anota la hoja: al ejecutarla, trabaja en la que tengas delante.

Tres cuidados:

- El libro tiene que guardarse en formato XLSM. En XLSX, la macro se pierde.
- Lo que hace una macro no se puede deshacer con Ctrl+Z, y a menudo tampoco lo que hiciste a mano justo antes. Guarda el libro antes de ejecutarla. Si algo sale mal, ciérralo sin guardar y ábrelo de nuevo.
- Ese remedio falla si arriba, en la barra del título, está activado Autoguardado (AutoSave), porque Excel ya habrá guardado el cambio. Apágalo antes de ejecutar una macro.

Excel escribe esos pasos en un lenguaje llamado VBA, la otra palabra del título. Primero vas a grabar sin mirarlo. Lo verás más adelante, en este mismo grupo.

## Ejemplo [1] · Grabar formato

1. Abre ventas.xlsx. Pulsa Archivo > Guardar como (File > Save As) y busca tu carpeta de documentos. Escribe el nombre ventas-macros, elige el tipo Libro de Excel habilitado para macros (Excel Macro-Enabled Workbook) y guarda. Usarás ventas-macros en todo este grupo. Si Autoguardado está activado, apágalo.

```interfaz
app: excel-guardar-como
resaltar: [nombre-de-archivo, tipo]
valores:
  carpeta: 'Documentos'
  nombre-de-archivo: 'ventas-macros'
  tipo: 'Libro de Excel habilitado para macros'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta es Documentos, el nombre de archivo es ventas-macros y el tipo es Libro de Excel habilitado para macros. El nombre y el tipo están resaltados. Abajo están los botones Guardar y Cancelar.
```

2. Haz clic en la pestaña Sales. Con el signo más que está junto a las pestañas, añade una hoja. Haz doble clic en su pestaña, escribe Panel y pulsa Entrar. En A1 escribe Ventas y pulsa Entrar. Después haz clic en C5, para empezar lejos del título.
3. Abre la pestaña Vista (View) de la cinta. Pulsa la flecha del botón Macros y, en la lista, Grabar macro (Record Macro).

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  boton: 'Macros'
  lista: ['Ver macros', 'Grabar macro...', 'Usar referencias relativas']
elegir: {cinta: 'Vista', lista: 'Grabar macro...'}
descripcion: 'En la cinta está elegida la pestaña Vista. El botón Macros tiene su lista abierta: Ver macros, Grabar macro, que está elegida, y Usar referencias relativas.'
```

4. En el cuadro, escribe el nombre FormatearTitulo. Un nombre de macro empieza con una letra y no lleva espacios. Deja lo demás como está y pulsa Aceptar (OK).

```interfaz
app: excel-grabar-macro
resaltar: nombre
valores:
  nombre: 'FormatearTitulo'
descripcion: El cuadro Grabar macro. El nombre de la macro, resaltado, es FormatearTitulo. La tecla de método abreviado está sin escribir y la macro se guarda en Este libro. Abajo están los botones Aceptar y Cancelar.
```

5. Excel ya está anotando. Haz clic en A1. En la pestaña Inicio (Home) de la cinta, pulsa el botón de la negrita (Negrita, Bold), que tiene una N, y después el de la cursiva (Cursiva, Italic), que tiene una K. En inglés son una B y una I.
6. Vuelve a Vista, pulsa la flecha de Macros y elige Detener grabación (Stop Recording). Está donde antes decía Grabar macro.
7. Ahora comprueba que la macro sabe hacerlo sola. Con A1 seleccionada, pulsa otra vez esos dos botones: los dos formatos se quitan. Haz clic en C5 y guarda el libro (Archivo > Guardar; en inglés, Save).
8. Pulsa la flecha de Macros y elige Ver macros (View Macros). En la lista, elige FormatearTitulo y pulsa Ejecutar (Run). El mismo cuadro se abre con el teclado (Alt+F8).

```interfaz
app: excel-macro
resaltar: [lista, botones]
valores:
  nombre: 'FormatearTitulo'
  lista: ['FormatearTitulo']
elegir: {lista: 'FormatearTitulo'}
descripcion: El cuadro Macro. En la lista solo está FormatearTitulo, que está elegida. A su lado están los botones Ejecutar, Paso a paso, Modificar, Crear, Eliminar y Opciones.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: 'Ventas'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['', '']
    - ['', '']
    - ['', '']
  pestana: Panel
  mostrar: A1:B5
  seleccionar: A1
  letra: {negrita: [A1], cursiva: [A1]}
descripcion: La hoja Panel del libro ventas-macros.xlsm. En A1 dice Ventas, en negrita y cursiva. Las demás celdas están vacías. A1 está seleccionada.
```

El título vuelve a estar en negrita y cursiva. La macro hizo tres cosas: seleccionó A1, puso la negrita y puso la cursiva. Guarda el libro otra vez.

## Comprueba

Imagina, sin hacerlo, que haces clic en la pestaña Targets y ejecutas FormatearTitulo. ¿Qué celda cambia? ¿Cambia algo en Panel?

### Respuesta

Cambia A1 de Targets: su texto queda en negrita y cursiva. En Panel no cambia nada.

Mientras grababas no cambiaste de hoja, así que la macro dice «A1», pero no de qué hoja.

## Error frecuente

Hacer clic en la celda antes de empezar a grabar. Seleccionas A1, pulsas Grabar macro, pones la negrita y detienes la grabación. El lunes siguiente escribes el título en una hoja nueva, haces clic en D7 y ejecutas la macro. El título sigue sin negrita: se la llevó D7.

El clic en A1 fue antes de la grabación, así que Excel no lo anotó. La macro solo dice «negrita», y la pone en lo que esté seleccionado.

Selecciona cualquier otra celda, empieza a grabar y entonces haz clic en A1. Por eso el paso 2 terminaba en C5.

## Nota

Las macros necesitan Excel instalado en una computadora. Excel para la web abre el libro, pero no graba ni ejecuta macros.

En Mac, los botones para grabar y para detener la grabación están en la pestaña para programadores (Programador, Developer). Si no la ves, actívala en la configuración de Excel (Excel > Preferencias > Cinta de opciones y barra de herramientas; en inglés, Preferences > Ribbon & Toolbar).

## Para recordar

Ensaya los clics una vez antes de grabarlos.

## Ejercicio

Grabas una macro con los pasos de la primera tabla. Después la ejecutas en la hoja de Rosa, que es la segunda. Hazlo en papel.

```datos
tablas:
  - nombre: 'lo que haces al grabar'
    columnas: ['celda', 'qué haces']
    filas: [['B2', 'haces clic'], ['B2', 'escribes Fecha y Entrar'], ['B3', 'esperas 20 segundos'], ['B3', 'escribes Firma y Entrar']]
descripcion: Los cuatro pasos de la grabación. Haces clic en B2. En B2 escribes Fecha y pulsas Entrar. En B3 esperas 20 segundos, porque suena el teléfono. En B3 escribes Firma y pulsas Entrar.
```

```datos
tablas:
  - nombre: 'la hoja de Rosa'
    columnas: ['celda', 'contenido']
    filas: [['B1', 'Rosa'], ['B2', '45'], ['B3', '(vacío)']]
descripcion: La hoja de Rosa. B1 dice Rosa. B2 tiene el número 45. B3 está vacía.
```

1. ¿Qué dicen B1, B2 y B3 después de ejecutar la macro?
2. ¿Tarda la macro 20 segundos?
3. Rosa necesita el 45. ¿Cómo lo recupera, si Autoguardado está apagado y guardó el libro justo antes de ejecutar la macro?

### Solución

1. B1 sigue diciendo Rosa, porque la macro no la toca. B2 dice Fecha y B3 dice Firma. El 45 ya no está: la macro escribe encima sin preguntar.
2. No. La espera no cambió nada en el libro.
3. Con Ctrl+Z no puede. Cierra el libro sin guardar los cambios y lo abre otra vez: B2 vuelve a tener 45.
