---
titulo: Abrir un libro con macros
orden: 15
busqueda: [habilitar macros, las macros están deshabilitadas, advertencia de seguridad, riesgo de seguridad, xlsm de internet, barra amarilla]
ensena: habilitar-contenido
terminos: [Habilitar contenido, Advertencia de seguridad, Riesgo de seguridad]
requiere: [analisis-de-datos/excel/macros-y-vba/definicion]
referencia: https://support.microsoft.com/es-es/office/vba/enable-or-disable-macros-in-microsoft-365-files
---

## Qué aprenderás

A decidir si dejas funcionar las macros de un libro que acabas de abrir.

## Para qué sirve

Al día siguiente abres ventas-macros. Debajo de la cinta hay una barra amarilla, y la macro no funciona. No se rompió. Una macro puede hacer casi todo lo que haces tú en la computadora, incluso borrar archivos. Por eso Excel espera a que tú digas que sí.

## Idea intuitiva

Tocan a la puerta: «Vengo a revisar el gas». Si llamaste tú al técnico, abres. Si no esperabas a nadie, no abres, por mucho que insista. Primero llamas a la compañía y preguntas.

```datos
tablas:
  - nombre: '¿abres la puerta?'
    columnas: ['quién toca', '¿abres?']
    filas: [['el que llamaste', 'sí'], ['un desconocido', 'no, preguntas']]
descripcion: 'Al técnico que llamaste le abres la puerta. A un desconocido que no esperabas no le abres: antes preguntas a la compañía.'
```

## Definición precisa

Excel abre un libro con las macros apagadas. Si el libro tiene alguna, lo avisa en una barra debajo de la cinta. Hay dos barras de este tipo:

- **Advertencia de seguridad** (Security Warning), en amarillo. Tiene el botón **Habilitar contenido** (Enable Content). Al pulsarlo, las macros de ese libro funcionan. Excel recuerda tu respuesta en esa computadora y no vuelve a preguntar por ese archivo, salvo que lo cambies de carpeta.
- **Riesgo de seguridad** (Security Risk), en rojo. Sale cuando el archivo llegó de internet. No tiene ese botón: Excel no te deja decir que sí con un solo clic.

Con cualquiera de las dos, puedes leer todas las celdas y escribir en ellas. Lo único que espera son las macros.

No las confundas con otra barra amarilla, la de Vista protegida (Protected View). Sale en archivos que llegaron de internet o por correo, tengan macros o no. Su botón es Habilitar edición (Enable Editing), y permite escribir en las celdas. Para leer no hace falta pulsarlo.

Antes de habilitar, tres preguntas: ¿sé quién hizo este libro?, ¿lo estaba esperando?, ¿sé qué hacen sus macros? Si una respuesta es no, no lo habilites.

## Ejemplo [1] · Volver a abrir ventas-macros

1. Guarda ventas-macros y ciérralo. Ábrelo de nuevo (Archivo > Abrir; en inglés, File > Open).
2. Mira debajo de la cinta. Si no sale ninguna barra, Excel ya confía en este libro: lee los pasos 3 y 4 y sigue en el 5. En Mac no hay barra: un cuadro te lo pregunta al abrir el libro.

```interfaz
app: excel-barra-de-mensajes
resaltar: [mensaje, boton]
valores:
  barra-de-titulo: 'ventas-macros.xlsm - Excel'
  mensaje: 'ADVERTENCIA DE SEGURIDAD: Las macros se han deshabilitado.'
  boton: 'Habilitar contenido'
descripcion: 'La ventana de ventas-macros.xlsm. Debajo de la cinta, resaltada, hay una barra que dice: Advertencia de seguridad, las macros se han deshabilitado. A su derecha está el botón Habilitar contenido.'
```

3. Hazte las tres preguntas. El libro es tuyo, lo esperabas, porque lo acabas de guardar, y su única macro la grabaste tú.
4. Pulsa Habilitar contenido. La barra desaparece.
5. En la hoja Panel, quita la negrita y la cursiva de A1 con sus dos botones. Haz clic en otra celda, guarda el libro y ejecuta la macro (Vista > Macros > Ver macros > FormatearTitulo > Ejecutar).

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
descripcion: La hoja Panel del libro ventas-macros.xlsm. En A1 dice Ventas, en negrita y cursiva. A1 está seleccionada.
```

El título vuelve a estar en negrita y cursiva: la macro funciona. Esto es lo que cambió al pulsar el botón Habilitar contenido:

```datos
tablas:
  - nombre: 'ventas-macros'
    columnas: ['qué puedes hacer', 'antes', 'después']
    filas: [['leer las celdas', 'sí', 'sí'], ['escribir en ellas', 'sí', 'sí'], ['ejecutar macros', 'no', 'sí']]
    resaltar: {filas: [3]}
descripcion: Antes de pulsar Habilitar contenido se pueden leer las celdas y escribir en ellas, pero no ejecutar macros. Después se pueden hacer las tres cosas. La fila de ejecutar macros está resaltada.
```

Guarda el libro.

## Comprueba

Le pasas ventas-macros a una amiga en una memoria (USB). En tu computadora ya no sale la barra. ¿Le saldrá a ella? Tu amiga solo quiere leer la hoja Panel. ¿Tiene que pulsar Habilitar contenido?

### Respuesta

Sí le saldrá. Excel recordó tu respuesta en tu computadora, no en la de tu amiga.

No tiene que pulsarlo. Las celdas se leen con las macros apagadas.

## Error frecuente

Habilitar porque el propio libro lo pide. Llega un correo de alguien que no conoces, con una factura. La abres y ves esto:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: factura-pendiente.xlsm - Excel
  barra-de-formulas: 'Factura protegida'
  pestanas: ['Factura']
hoja:
  datos:
    - ['Factura protegida']
    - ['Para ver el importe,']
    - ['pulsa Habilitar edición']
    - ['y Habilitar contenido.']
  pestana: Factura
  mostrar: A1:A4
  seleccionar: A1
descripcion: 'Un libro llamado factura-pendiente.xlsm. En la hoja Factura, A1 dice: Factura protegida. Las tres celdas siguientes dicen: Para ver el importe, pulsa Habilitar edición y Habilitar contenido.'
```

Las celdas de un libro se leen sin habilitar nada, así que ese mensaje miente. Quien lo escribió necesita que pulses, porque lo que quiere poner en marcha son sus macros. Es una manera conocida de robar contraseñas o borrar archivos.

Cierra el libro sin pulsar nada. Si crees que la factura puede ser verdadera, llama a la empresa a un teléfono que ya tengas, no al que viene en el correo.

## Nota

Si la barra es roja y las tres respuestas son sí, puedes desbloquear el archivo en Windows. Cierra el libro, búscalo en su carpeta, haz clic derecho sobre él y abre sus propiedades (Propiedades, Properties). En la primera pestaña (General), marca la casilla de abajo (Desbloquear, Unblock) y acepta (Aceptar, OK).

En una computadora del trabajo, las macros pueden estar apagadas sin que salga ninguna barra. Si una macro tuya no funciona ahí, pregunta a quien administra las computadoras.

## Para recordar

Un libro que insiste en que lo habilites da un motivo más para no hacerlo.

## Ejercicio

Hoy abres cuatro libros, y en los cuatro Excel avisa de que las macros están apagadas. Decide en papel si dejarías funcionar las de cada uno, y por qué.

- Libro A: lo hiciste tú. Ayer lo habilitaste y después lo cambiaste de carpeta.
- Libro B: se llama premio.xlsm. Llegó en un correo de alguien que no conoces.
- Libro C: es de un compañero. Solo quieres leer un total.
- Libro D: es del mismo compañero. Te avisó de que lo mandaba y te contó qué hace su macro. La necesitas para tu trabajo.

En el libro A, además, di por qué vuelve a salir el aviso, si ayer lo habilitaste.

### Solución

- A: sí. Es tuyo y sabes qué hace. El aviso vuelve a salir porque el archivo cambió de carpeta.
- B: no. No conoces a quien lo manda ni lo esperabas.
- C: no hace falta. El total se lee sin habilitar nada.
- D: sí. Sabes quién lo hizo, lo esperabas y sabes qué hace. Si la barra fuera roja, antes tendrías que desbloquear el archivo.
