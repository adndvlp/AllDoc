---
titulo: Recorrer filas con For y Cells
orden: 45
busqueda: [For Next, Cells, recorrer filas, número de fila, colorear celdas con una macro, Interior.Color]
ensena: for-next
terminos: [For fila, Next fila, Cells(fila]
requiere: [analisis-de-datos/excel/macros-y-vba/condiciones-y-bucles]
referencia: https://learn.microsoft.com/es-es/office/vba/excel/concepts/cells-and-ranges/refer-to-cells-by-using-index-numbers
---

## Qué aprenderás

A recorrer una tabla fila por fila, mirando una columna y cambiando otra.

## Para qué sirve

Quieres que en Sales se vea de lejos qué pedidos están pendientes (pending). El estado está en la columna G, pero lo que quieres pintar es el número de pedido, en la A. For Each te da la celda de G, pero no te dice en qué fila estás. Con el número de la fila llegarías a las dos.

## Idea intuitiva

El vigilante de un hotel recorre las habitaciones de la 2 a la 9. En cada una mira la cama y, si no hay nadie, apaga la lámpara. No le basta con «la siguiente cama». Con el número de la habitación encuentra las dos cosas: la cama de la 4 y la lámpara de la 4.

```datos
tablas:
  - nombre: 'la ronda'
    columnas: ['habitación', 'cama', 'lámpara']
    filas: [['2', 'ocupada', 'encendida'], ['3', 'ocupada', 'encendida'], ['4', 'vacía', 'se apaga']]
    resaltar: {filas: [3]}
descripcion: La ronda del vigilante. En la habitación 2 la cama está ocupada y la lámpara sigue encendida. En la 3, igual. En la 4, resaltada, la cama está vacía y la lámpara se apaga.
```

## Definición precisa

For repite unas líneas con un número que va subiendo. `For fila = 2 To 9` se lee «para fila, desde 2 hasta 9»: la variable fila vale 2 en la primera vuelta, 3 en la segunda, y así hasta 9. **Next fila** pasa al número siguiente.

**Cells** nombra una celda con dos números: primero la fila y después la columna. La columna A es la 1, la B es la 2, y la G es la 7.

```datos
tablas:
  - nombre: 'una celda, dos maneras'
    columnas: ['con Cells', 'con Range']
    filas: [['Cells(2, 7)', 'Range("G2")'], ['Cells(9, 7)', 'Range("G9")'], ['Cells(9, 1)', 'Range("A9")']]
descripcion: Cells(2, 7) es la misma celda que Range("G2"). Cells(9, 7) es Range("G9"). Cells(9, 1) es Range("A9").
```

Como fila es un número, puede ir dentro de Cells. En la vuelta en que fila vale 4, `Cells(fila, 7)` es G4 y `Cells(fila, 1)` es A4.

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['    For fila = 2 To 9', '        If Cells(fila, 7).Value = "pending" Then', '            Cells(fila, 1).Interior.Color = vbYellow']
descripcion: 'Tres líneas de código: For fila = 2 To 9; If Cells(fila, 7).Value = "pending" Then; y Cells(fila, 1).Interior.Color = vbYellow.'
```

Para pintar, `Interior.Color` es el color del fondo de una celda, y `vbYellow` es el amarillo.

## Ejemplo [1] · Marcar los pedidos pendientes

1. En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Debajo del último End Sub, escribe:

```vba
Sub MarcarPendientes()
    Dim fila As Long
    For fila = 2 To 9
        If ThisWorkbook.Worksheets("Sales").Cells(fila, 7).Value = "pending" Then
            ThisWorkbook.Worksheets("Sales").Cells(fila, 1).Interior.Color = vbYellow
        End If
    Next fila
End Sub
```

El recorrido empieza en 2 porque la fila 1 tiene los títulos. Acaba en 9 porque ahí está el último pedido.

2. Con el cursor dentro, pulsa F5. Vuelve a Excel, haz clic en la pestaña Sales y después en A8.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  barra-de-formulas: '107'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['order_id', 'order_date', 'customer_id']
    - ['101', '2026-01-05', 'C1']
    - ['102', '2026-01-10', 'C2']
    - ['103', '2026-01-20', 'C1']
    - ['104', '2026-02-02', 'C3']
    - ['105', '2026-02-05', 'C2']
    - ['106', '2026-02-05', 'C1']
    - ['107', '2026-02-10', 'C4']
    - ['108', '2026-02-15', 'C3']
  pestana: Sales
  mostrar: A1:C9
  seleccionar: A8
  formato: {amarillo: [A8]}
descripcion: Las tres primeras columnas de la hoja Sales. A8, con el pedido 107, tiene el fondo amarillo. Los otros siete pedidos no están en amarillo. A8 está seleccionada.
```

El único pedido pendiente es el 107, en la fila 8. Esto hizo la macro en cada vuelta:

```datos
tablas:
  - nombre: 'las ocho vueltas'
    columnas: ['fila', 'mira G', 'deja A']
    filas: [['2', 'completed', 'igual'], ['3', 'completed', 'igual'], ['4', 'cancelled', 'igual'], ['5', 'completed', 'igual'], ['6', 'completed', 'igual'], ['7', 'completed', 'igual'], ['8', 'pending', 'amarilla'], ['9', 'completed', 'igual']]
    resaltar: {filas: [7]}
descripcion: Las ocho vueltas del bucle. En las filas 2, 3, 5, 6, 7 y 9, la columna G dice completed y la celda de A se queda igual. En la fila 4 dice cancelled, y tampoco cambia. En la fila 8, resaltada, dice pending y la celda de A queda amarilla.
```

En la vuelta en que fila valía 8, la macro miró G8 y pintó A8. Guarda el libro.

## Comprueba

¿Qué celda es `Cells(3, 5)`? ¿Cuántas vueltas da `For fila = 2 To 9`? El mes que viene habrá 20 pedidos, en las filas 2 a 21. ¿Qué cambias en el código?

### Respuesta

E3: fila 3, columna 5.

Da 8 vueltas, porque el 2 y el 9 también cuentan.

El 9, que pasa a ser 21. Si no, los pedidos nuevos se quedan sin revisar.

## Error frecuente

Escribir la columna antes que la fila, como en A1. Escribes `Cells(7, fila)` en lugar de `Cells(fila, 7)`:

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['        If ThisWorkbook.Worksheets("Sales").Cells(7, fila).Value = "pending" Then']
descripcion: 'La línea del If con los números cambiados: dice Cells(7, fila) en lugar de Cells(fila, 7).'
```

La macro termina sin avisos y no pinta nada. Con los números al revés recorre la fila 7, de la columna 2 a la 9: B7, C7, D7… hasta I7. Esas celdas existen, así que VBA no ve ningún error, pero ninguna dice pending.

Pon primero la fila. En `Range("G8")` va antes la letra, y en Cells, al contrario.

## Nota

La macro pinta, pero no despinta. Si el pedido 107 se completa, ejecutarla de nuevo no quita el amarillo. Para quitarlo a mano, selecciona A8 y elige que no tenga relleno (Inicio > Color de relleno > Sin relleno; en inglés, Home > Fill Color > No Fill). Un formato condicional sí se quita solo. La macro conviene cuando, además de pintar, hay que hacer otra cosa con cada fila.

## Para recordar

Antes de escribir el código, anota el número de cada columna que vas a usar.

## Ejercicio

En una papelería, esta tabla dice cuánto queda de cada producto y el mínimo que debe haber. Los títulos están en la fila 1 y «lápiz» está en A2. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo.

```datos
tablas:
  - nombre: 'existencias, desde A1'
    columnas: ['producto', 'quedan', 'mínimo', 'aviso']
    filas: [['lápiz', '12', '10', '(vacío)'], ['goma', '3', '8', '(vacío)'], ['regla', '6', '6', '(vacío)'], ['tijera', '1', '4', '(vacío)']]
descripcion: La tabla de existencias. Lápiz, quedan 12 y el mínimo es 10. Goma, quedan 3, mínimo 8. Regla, quedan 6, mínimo 6. Tijera, quedan 1, mínimo 4. La columna aviso está vacía.
```

1. Escribe un procedimiento que ponga la palabra pedir en la columna aviso cuando quede menos del mínimo.
2. ¿En qué celdas aparece?
3. ¿Por qué aquí no basta con For Each sobre la columna B?

### Solución

1. Quedan está en la columna 2, el mínimo en la 3 y el aviso en la 4:

```vba
Sub AvisarFaltas()
    Dim fila As Long
    For fila = 2 To 5
        If Cells(fila, 2).Value < Cells(fila, 3).Value Then
            Cells(fila, 4).Value = "pedir"
        End If
    Next fila
End Sub
```

2. En D3, la goma, y en D5, la tijera. La regla no lleva aviso: 6 no es menor que 6.
3. Porque en cada vuelta hay que comparar con la columna C y escribir en la D de la misma fila. Con el número de fila se llega a las tres.
