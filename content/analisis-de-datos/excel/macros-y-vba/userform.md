---
titulo: Un formulario propio con UserForm
orden: 55
busqueda: [UserForm, formulario VBA, cuadro de texto, botón de comando, TextBox, CommandButton, Caption]
ensena: userform
terminos: [UserForm, UserForm1, TextBox1, CommandButton1, Caption]
requiere: [analisis-de-datos/excel/macros-y-vba/eventos-y-formularios]
referencia: https://learn.microsoft.com/es-es/office/vba/excel/concepts/controls-dialogboxes-forms/create-a-user-form
---

## Qué aprenderás

A hacer una ventana que pide un dato y lo escribe en la celda que le toca.

## Para qué sirve

Cada semana, quien revisa las ventas debe escribir su nombre en B8 de Panel. Unos lo escriben en B7, otros en A8, y alguien borró el total sin querer. Sería más fácil contestar una pregunta en una ventana, sin tocar la hoja.

## Idea intuitiva

En la recepción de un hospital no te dejan escribir en el libro de visitas. Te dan un papel con un renglón: «Nombre». Lo rellenas y lo entregas. La persona de recepción copia el dato en la línea correcta y tira el papel.

```datos
tablas:
  - nombre: 'en la recepción'
    columnas: ['en papel', 'en la ventana']
    filas: [['pregunta impresa', 'etiqueta'], ['renglón vacío', 'cuadro de texto'], ['entregar el papel', 'pulsar el botón']]
descripcion: Las piezas de la recepción y las de una ventana de Excel. La pregunta impresa es la etiqueta. El renglón vacío es el cuadro de texto. Entregar el papel es pulsar el botón.
```

## Definición precisa

Un **UserForm** es una ventana que diseñas tú y que se guarda en el libro, junto a los módulos. Encima se colocan controles (controls), las piezas con las que trabaja quien lo usa:

- Etiqueta (Label): un texto que solo se lee.
- Cuadro de texto (TextBox): un hueco para escribir.
- Botón de comando (CommandButton): se pulsa. El clic es un evento, y pone en marcha el código que le escribas.

La etiqueta y el botón tienen dos nombres, y conviene no confundirlos:

```datos
tablas:
  - nombre: 'los dos nombres del botón'
    columnas: ['propiedad', 'quién lo usa']
    filas: [['(Name)', 'el código'], ['Caption', 'las personas']]
descripcion: El botón tiene dos propiedades con nombre. (Name) es el que usa el código. Caption es el que leen las personas.
```

Al crear el botón, los dos dicen lo mismo: CommandButton1. El cuadro de texto solo tiene (Name), porque no lleva nada escrito.

## Ejemplo [1] · Pedir el nombre de quien revisa

Necesitas Excel para Windows. En Mac puedes usar un UserForm que ya esté en el libro, pero no diseñarlo: en ese caso, sigue el ejemplo con las figuras.

1. En ventas-macros, abre el editor (Alt+F11). En el menú Insertar (Insert), elige UserForm. Aparece una ventana vacía, UserForm1, y al lado un cuadro pequeño, el Cuadro de herramientas (Toolbox).
2. En el Cuadro de herramientas, haz clic en la etiqueta, el botón con una A. Después haz clic arriba, dentro de la ventana vacía. Repite con el cuadro de texto, debajo de la etiqueta, y con el botón de comando, debajo de los dos. Si dejas el mouse quieto sobre cada botón, sale su nombre.
3. Pulsa F4 para ver la ventana Propiedades (Properties). Haz clic en el botón que acabas de colocar. En Propiedades, busca Caption, borra lo que dice y escribe Guardar.

```interfaz
app: excel-disenador-de-formularios
resaltar: propiedades
valores:
  formulario: ['Label1', '(cuadro de texto)', 'Guardar']
  elegido: 'CommandButton1'
  propiedades: ['(Name): CommandButton1', 'Caption: Guardar']
elegir: {formulario: 'Guardar', propiedades: 'Caption: Guardar'}
descripcion: 'El UserForm1 en el editor. Encima tiene tres controles: una etiqueta que dice Label1, un cuadro de texto y un botón que ya dice Guardar y que está elegido. En la ventana Propiedades, (Name) dice CommandButton1 y Caption, resaltada, dice Guardar.'
```

4. Haz lo mismo con la etiqueta: su Caption será ¿Quién revisó las ventas? Si no cabe, ensancha la etiqueta arrastrando su borde.
5. Haz doble clic en el botón Guardar. El editor escribe la primera línea y la última del procedimiento de su clic. Completa las de en medio:

```vba
Private Sub CommandButton1_Click()
    ThisWorkbook.Worksheets("Panel").Range("A8").Value = "Revisado por"
    ThisWorkbook.Worksheets("Panel").Range("B8").Value = TextBox1.Value
    Unload Me
End Sub
```

`TextBox1.Value` es lo que la persona escribió. Si borraste un control y pusiste otro, su número puede ser distinto: usa el nombre que veas en (Name). `Unload Me` cierra la ventana: Me quiere decir «esta».

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  codigo: ['    Unload Me', '    UserForm1.Show']
descripcion: 'Dos líneas de código que se escriben en lugares distintos: Unload Me, que cierra la ventana, y UserForm1.Show, que la abre.'
```

6. Falta la macro que abre la ventana. Haz doble clic en Módulo2 y, debajo del último End Sub, escribe:

```vba
Sub PedirRevision()
    UserForm1.Show
End Sub
```

7. Vuelve a Excel y ejecuta la macro nueva (Vista > Macros > Ver macros > PedirRevision > Ejecutar). Escribe Ana en la ventana:

```interfaz
app: excel-formulario
resaltar: cuadro-de-texto
valores:
  barra-de-titulo: 'UserForm1'
  etiqueta: '¿Quién revisó las ventas?'
  cuadro-de-texto: 'Ana'
  boton: ['Guardar']
descripcion: 'La ventana UserForm1 abierta. Pregunta: ¿Quién revisó las ventas? En el cuadro de texto, resaltado, dice Ana. Debajo está el botón Guardar.'
```

8. Pulsa Guardar y haz clic en B8.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: 'Ana'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['Total', '2100']
    - ['Valor medio', '262.5']
    - ['Meta', 'cumplida']
    - ['Completados', '6']
    - ['Abierto', '2/16/2026 9:05']
    - ['Revisado por', 'Ana']
  pestana: Panel
  mostrar: A1:B8
  seleccionar: B8
  letra: {negrita: [A1]}
descripcion: La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. Completados, 6. Abierto, 2/16/2026 9:05. Revisado por, Ana. B8 está seleccionada.
```

La ventana se cerró y el nombre está en B8. Quien revisó no tuvo que buscar la celda ni pudo equivocarse de fila. Guarda el libro.

## Comprueba

Alguien abre la ventana y pulsa Guardar sin escribir nada. ¿Qué queda en B8? ¿Con qué pieza de VBA, que ya conoces, lo evitarías?

### Respuesta

Queda vacía, y el nombre que había se pierde: la macro escribe el contenido del cuadro, que no tiene nada.

Con un If: escribir en B8 solo si `TextBox1.Value` es distinto de un texto vacío, `""`.

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'UserForm1 (Código)'
  codigo: ['    If TextBox1.Value <> "" Then', '        ThisWorkbook.Worksheets("Panel").Range("B8").Value = TextBox1.Value', '    End If']
descripcion: Un If que comprueba que TextBox1.Value es distinto de un texto vacío antes de escribirlo en B8.
```

## Error frecuente

Escribir Guardar en (Name) y no en Caption. El botón sigue diciendo CommandButton1. Y si ya habías escrito el código de su clic, al pulsarlo no pasa nada.

```interfaz
app: excel-disenador-de-formularios
resaltar: propiedades
valores:
  formulario: ['¿Quién revisó las ventas?', '(cuadro de texto)', 'CommandButton1']
  elegido: 'Guardar'
  propiedades: ['(Name): Guardar', 'Caption: CommandButton1']
elegir: {formulario: 'CommandButton1', propiedades: '(Name): Guardar'}
descripcion: El UserForm1 en el editor. El botón todavía dice CommandButton1. En la ventana Propiedades, (Name), resaltada, dice Guardar y Caption dice CommandButton1.
```

El nombre del código del clic se forma con el nombre del botón, un guion bajo y la palabra clic en inglés (Click). Al cambiar (Name), ese procedimiento se quedó sin botón:

```datos
tablas:
  - nombre: 'el clic que no se oye'
    columnas: ['qué', 'nombre']
    filas: [['el botón', 'Guardar'], ['Excel busca', 'Guardar_Click'], ['tu código', 'CommandButton1_Click']]
descripcion: El botón se llama ahora Guardar, así que Excel busca un procedimiento llamado Guardar_Click. Tu código se llama CommandButton1_Click, y no lo encuentra.
```

En (Name) vuelve a escribir CommandButton1, y escribe Guardar en Caption.

## Para recordar

Pide en la ventana solo lo que Excel no pueda averiguar por su cuenta.

## Ejercicio

Un museo quiere anotar cada grupo que llega: el nombre de la escuela y cuántos niños vienen. Contesta en papel.

```datos
tablas:
  - nombre: 'la hoja Visitas'
    columnas: ['celda', 'dato']
    filas: [['B1', 'la escuela'], ['B2', 'los niños']]
  - nombre: 'las piezas con nombre'
    columnas: ['pieza', '(Name)', 'dirá']
    filas: [['escuela', 'TextBox1', '(vacío)'], ['niños', 'TextBox2', '(vacío)'], ['botón', 'CommandButton1', 'Anotar']]
descripcion: 'En la hoja Visitas, B1 es para la escuela y B2, para los niños. El cuadro de texto de la escuela se llama TextBox1 y el de los niños, TextBox2: los dos empiezan vacíos. El botón se llama CommandButton1 y dirá Anotar.'
```

1. En la tabla de las piezas faltan los controles que hacen las preguntas. ¿Cuáles son, y cuántos hacen falta?
2. Escribe el código del clic del botón, que también debe cerrar la ventana.
3. El botón debe decir Anotar. ¿En qué propiedad lo escribes?
4. Una maestra rellena la ventana y pulsa el botón. Después lo hace otra. ¿Qué dice la hoja al final?

```datos
tablas:
  - nombre: 'las dos maestras'
    columnas: ['orden', 'escuela', 'niños']
    filas: [['1ª', 'Escuela Sol', '24'], ['2ª', 'Escuela Luna', '30']]
descripcion: La primera maestra escribe Escuela Sol y 24. La segunda escribe Escuela Luna y 30.
```

### Solución

1. Las etiquetas. Hacen falta dos: una pregunta por la escuela y la otra, por los niños.
2. El código del clic:

```vba
Private Sub CommandButton1_Click()
    ThisWorkbook.Worksheets("Visitas").Range("B1").Value = TextBox1.Value
    ThisWorkbook.Worksheets("Visitas").Range("B2").Value = TextBox2.Value
    Unload Me
End Sub
```

3. En Caption. (Name) se queda como está, para que el código siga funcionando.
4. Escuela Luna en B1 y 30 en B2. Los datos de la primera se perdieron, porque se escribe siempre en las mismas celdas. Para guardar todas las visitas haría falta una fila nueva cada vez.
