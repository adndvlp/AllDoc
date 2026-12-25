---
titulo: Escribir un procedimiento Sub
orden: 20
busqueda: [VBE, Sub, módulo, editor VBA, escribir una macro a mano, insertar módulo, F5]
ensena: procedimiento-sub
terminos: [procedimiento, procedimientos]
anticipa: [userform]
requiere: [analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro]
referencia: https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/writing-a-sub-procedure
---

## Qué aprenderás

A escribir una macro a mano, sin grabarla.

## Para qué sirve

Grabar macro solo repite clics que ya hiciste. Pronto querrás pedir cosas que no se pueden grabar, como «si el total llega a la meta, escribe cumplida». Eso se escribe. Para empezar, vas a escribir dos líneas que ponen un rótulo y un número.

## Idea intuitiva

En un cuaderno de cocina, cada receta tiene un título, sus pasos y un final. Si alguien pide «sopa», abres el cuaderno, buscas ese título y sigues sus pasos hasta el final. No cocinas el cuaderno entero.

```datos
tablas:
  - nombre: 'el cuaderno'
    columnas: ['título', 'pasos']
    filas: [['Sopa', 'hervir, salar, servir'], ['Ensalada', 'lavar, cortar, mezclar']]
    resaltar: {filas: [1]}
descripcion: 'Un cuaderno con dos recetas. Sopa, resaltada, tiene tres pasos: hervir, salar y servir. Ensalada tiene otros tres: lavar, cortar y mezclar.'
```

## Definición precisa

Un **procedimiento** (procedure) es un grupo de instrucciones con nombre. Empieza en la línea **Sub** y termina en la línea **End Sub**. Al ejecutarlo, Excel sigue sus líneas en orden, de la primera a la última. La macro que grabaste es un procedimiento que escribió Excel.

Los procedimientos se escriben en un módulo (module), una página para escribir código que se guarda dentro del libro. En un módulo caben varios, uno debajo de otro, cada uno con su nombre.

La línea que escribe en una celda tiene tres piezas: la celda, su contenido y lo que le das, que puede ser un texto o un número:

```datos
tablas:
  - nombre: 'las piezas de una línea'
    columnas: ['pieza', 'qué es']
    filas: [['Range("A3")', 'la celda'], ['.Value', 'su contenido'], ['= "Total"', 'texto, con comillas'], ['= 2100', 'número, sin comillas']]
descripcion: Las piezas de la línea. Range("A3") es la celda. .Value es su contenido. = "Total" le da un texto, que va entre comillas. = 2100 le da un número, que va sin comillas.
```

## Ejemplo [1] · Escribir indicador

1. Abre ventas-macros, haz clic en la pestaña Panel y guarda el libro. La pestaña es importante: el código no dice en qué hoja escribe, así que usará la que esté delante.
2. Abre el editor (Alt+F11). En el menú Insertar (Insert), elige Módulo (Module). A la izquierda aparece Módulo2 (Module2). Si el tuyo lleva otro número, usa ese en todo el grupo. A la derecha se abre su página, en blanco.

```interfaz
app: excel-editor-de-vba
resaltar: lista
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  lista: ['Procedimiento...', 'UserForm', 'Módulo', 'Módulo de clase', 'Archivo...']
  proyecto: ['VBAProject (ventas-macros.xlsm)', '  Microsoft Excel Objetos', '  Módulos', '    Módulo1', '    Módulo2']
  menu: ['Archivo', 'Edición', 'Ver', 'Insertar', 'Depuración', 'Ejecutar']
elegir: {menu: 'Insertar', lista: 'Módulo'}
descripcion: El Editor de Visual Basic. En la barra de menús está abierto Insertar, con la lista Procedimiento, UserForm, Módulo, que está elegido, Módulo de clase y Archivo. A la izquierda, dentro de Módulos, están Módulo1 y Módulo2.
```

3. En esa página escribe la primera línea, `Sub EscribirIndicador()`, y pulsa Entrar. El editor añade por su cuenta la línea End Sub. Si la página ya traía alguna línea, déjala y escribe debajo.
4. Entre las dos escribe las otras dos líneas. Al principio de la primera pulsa la tecla del tabulador (Tab); el editor repite esos espacios en la siguiente. No cambian nada para Excel, pero dejan ver qué hay dentro de cada procedimiento.

```vba
Sub EscribirIndicador()
    Range("A3").Value = "Total"
    Range("B3").Value = 2100
End Sub
```

5. Haz clic en cualquier línea del procedimiento. El cursor, la raya que parpadea donde escribes, tiene que quedar entre Sub y End Sub. Pulsa F5. También puedes elegir Ejecutar > Ejecutar Sub/UserForm (Run > Run Sub/UserForm). Si en lugar de ejecutarse se abre la lista de macros, el cursor estaba fuera.
6. Vuelve a la ventana de Excel.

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
    - ['Total', '2100']
    - ['', '']
    - ['', '']
  pestana: Panel
  mostrar: A1:B5
  seleccionar: A1
  letra: {negrita: [A1]}
descripcion: La hoja Panel. A1 dice Ventas, en negrita. A3 dice Total y B3 tiene el número 2100. A1 sigue seleccionada.
```

La segunda línea escribió la palabra Total en A3, y la tercera, el número 2100 en B3. A1 sigue seleccionada, porque el código escribe en una celda sin hacer clic en ella.

Por ahora 2100 es un número que escribiste tú en el código. En la ficha siguiente, la macro lo calculará.

En la lista de macros (Vista > Macros > Ver macros) hay ahora dos nombres: el de la que grabaste y el de la que acabas de escribir. Guarda el libro.

## Comprueba

En un módulo hay dos procedimientos, y el cursor está dentro del segundo. Pulsas F5. ¿Cuáles se ejecutan? El segundo tiene estas dos líneas seguidas. ¿Qué queda en B3?

```vba
    Range("B3").Value = 5
    Range("B3").Value = 8
```

### Respuesta

Solo el segundo, el que tiene el cursor.

En B3 queda 8. Las líneas se siguen en orden: la primera escribe 5, y la segunda escribe 8 encima.

## Error frecuente

Escribir una instrucción debajo de End Sub. Quieres añadir otro rótulo y lo escribes al final del módulo:

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['Sub EscribirIndicador()', '    Range("A3").Value = "Total"', '    Range("B3").Value = 2100', 'End Sub', '    Range("A4").Value = "Pedidos"']
elegir: {codigo: '    Range("A4").Value = "Pedidos"'}
descripcion: 'El módulo Módulo2. Después de End Sub hay una línea más, resaltada: Range("A4").Value = "Pedidos".'
```

Al ejecutar EscribirIndicador sale un aviso, y en la hoja no cambia nada:

```interfaz
app: excel-aviso
resaltar: mensaje
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones'
  mensaje: 'Error de compilación: No válido fuera de procedimiento'
  botones: ['Aceptar', 'Ayuda']
descripcion: 'Un aviso de Microsoft Visual Basic para Aplicaciones. Dice: Error de compilación, no válido fuera de procedimiento. Abajo están los botones Aceptar y Ayuda.'
```

Esa línea no pertenece a ninguna receta. Excel no sabe cuándo tendría que hacerla.

Pulsa Aceptar, corta la línea y pégala encima de End Sub.

## Nota

A veces, después de un error, el editor deja una línea marcada en amarillo y no permite seguir. Sal de esa pausa (Ejecutar > Restablecer; en inglés, Run > Reset), corrige el código y ejecútalo otra vez.

## Para recordar

¿Quieres que una palabra aparezca tal cual en la celda? Entonces lleva comillas.

## Ejercicio

Un cine guarda en un módulo estos dos procedimientos. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo.

```vba
Sub AbrirTaquilla()
    Range("A1").Value = "Sala"
    Range("B1").Value = 3
    Range("B1").Value = 4
End Sub

Sub CerrarTaquilla()
    Range("A2").Value = "Cerrado"
End Sub
```

1. Con el cursor en el primero, pulsan F5. ¿Qué dicen A1, B1 y A2?
2. Escribe un tercer procedimiento con lo que dice esta tabla.
3. Alguien empieza ese tercer procedimiento justo encima del End Sub del segundo. ¿Qué regla se rompe?

```datos
tablas:
  - nombre: 'el tercer procedimiento'
    columnas: ['qué', 'valor']
    filas: [['nombre', 'PonerPrecio'], ['en A3', 'Precio, un texto'], ['en B3', '12, un número']]
descripcion: El tercer procedimiento se llama PonerPrecio. En A3 escribe Precio, que es un texto. En B3 escribe 12, que es un número.
```

### Solución

1. A1 dice la palabra que va entre comillas (Sala). B1 dice 4, porque la última línea escribe encima del 3. A2 queda vacía: el segundo procedimiento no se ejecutó.
2. El procedimiento es:

```vba
Sub PonerPrecio()
    Range("A3").Value = "Precio"
    Range("B3").Value = 12
End Sub
```

3. Cada procedimiento va de su Sub a su End Sub. No se puede empezar uno dentro de otro: hay que cerrar el primero y escribir el nuevo debajo.
