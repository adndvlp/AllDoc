---
titulo: Repetir con For Each
orden: 40
busqueda: [VBA If, For Each, loop, bucle, recorrer celdas, contar con una macro]
ensena: for-each
terminos: [For Each, bucle, bucles]
requiere: [analisis-de-datos/excel/macros-y-vba/if-then-else, analisis-de-datos/excel/agregaciones-condicionales/countif]
referencia: https://learn.microsoft.com/es-es/office/vba/language/concepts/getting-started/using-for-eachnext-statements
---

## Qué aprenderás

A repetir las mismas líneas con cada celda de un rango.

## Para qué sirve

Quieres saber cuántos pedidos de Sales están completados (completed). Un If revisa una celda. Hay ocho pedidos: harían falta ocho If, y el mes que viene, veinte. En lugar de copiar las líneas, le pides a la macro que las repita.

## Idea intuitiva

Tienes un montón de cartas y quieres saber cuántas son facturas. Tomas la primera, la miras y, si es una factura, haces una raya en un papel. Tomas la siguiente y repites. Cuando se acaba el montón, cuentas las rayas.

```datos
tablas:
  - nombre: 'el montón de cartas'
    columnas: ['carta', 'es', 'rayas']
    filas: [['1ª', 'factura', '1'], ['2ª', 'postal', '1'], ['3ª', 'factura', '2']]
descripcion: 'Tres cartas. La primera es una factura: hay 1 raya. La segunda es una postal: sigue habiendo 1. La tercera es una factura: hay 2 rayas.'
```

## Definición precisa

Un **bucle** (loop) es un grupo de líneas que se repite. **For Each** repite las suyas una vez por cada celda de un rango. En cada vuelta, una variable guarda la celda que toca.

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['    Dim celda As Range', '    For Each celda In Range("A1:A3")', '        (las líneas que se repiten)', '    Next celda']
descripcion: El esqueleto de un bucle, en cuatro líneas. Dim celda As Range. For Each celda In Range("A1:A3"). Más adentro, las líneas que se repiten. Next celda.
```

- `Dim celda As Range` crea una variable llamada celda, que guardará una celda en lugar de un número.
- `For Each celda In`, seguido de un rango, empieza el bucle. Se lee «por cada celda de este rango».
- `celda.Value`, en las líneas que se repiten, es el contenido de la celda que toca.
- `Next celda` pasa a la siguiente.

Cuando ya no quedan celdas, la macro sigue debajo de Next.

Para contar hace falta otra variable, el papel de las rayas. La línea `n = n + 1` se lee de derecha a izquierda: toma lo que vale n, súmale 1 y guárdalo otra vez en n. Si n valía 4, pasa a valer 5.

## Ejemplo [1] · Contar completados

El estado de cada pedido está en la columna G de Sales, en G2:G9.

1. En ventas-macros, abre el editor (Alt+F11) y haz doble clic en Módulo2. Debajo del último End Sub, escribe:

```vba
Sub ContarCompletados()
    Dim celda As Range
    Dim n As Long
    n = 0
    For Each celda In ThisWorkbook.Worksheets("Sales").Range("G2:G9")
        If celda.Value = "completed" Then
            n = n + 1
        End If
    Next celda
    ThisWorkbook.Worksheets("Panel").Range("A6").Value = "Completados"
    ThisWorkbook.Worksheets("Panel").Range("B6").Value = n
End Sub
```

2. Con el cursor dentro, pulsa F5. En la hoja Panel, haz clic en B6.

Esto pasa en cada vuelta. En la columna n está lo que vale al terminar la vuelta:

```datos
tablas:
  - nombre: 'las ocho vueltas'
    columnas: ['celda', 'contenido', 'n']
    filas: [['G2', 'completed', '1'], ['G3', 'completed', '2'], ['G4', 'cancelled', '2'], ['G5', 'completed', '3'], ['G6', 'completed', '4'], ['G7', 'completed', '5'], ['G8', 'pending', '5'], ['G9', 'completed', '6']]
    resaltar: {filas: [3, 7]}
descripcion: Las ocho vueltas del bucle. G2, completed, n vale 1. G3, completed, 2. G4, cancelled, sigue en 2. G5, completed, 3. G6, completed, 4. G7, completed, 5. G8, pending, sigue en 5. G9, completed, 6. Las dos vueltas en que n no cambia están resaltadas.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-macros.xlsm - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Vista']
  barra-de-formulas: '6'
  pestanas: ['Sales', 'Panel', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['Total', '2100']
    - ['Valor medio', '262.5']
    - ['Meta', 'cumplida']
    - ['Completados', '6']
  pestana: Panel
  mostrar: A1:B6
  seleccionar: B6
  letra: {negrita: [A1]}
descripcion: La hoja Panel. Total, 2100. Valor medio, 262.5. Meta, cumplida. Completados, 6. B6 está seleccionada.
```

Hay 6 pedidos completados. Las líneas que escriben en Panel están debajo de Next, así que se hacen una sola vez, al final. Guarda el libro.

El rango está escrito en el código y no crece solo. Si añades un pedido en la fila 10, la macro no lo cuenta hasta que cambies G9 por G10.

Para contar así ya tenías COUNTIF, y es más corta. Un bucle hace falta cuando, con cada celda, quieres hacer algo que una fórmula no puede: cambiar un color, escribir en otra hoja o crear un archivo. Contar es la manera más sencilla de ver cómo funciona.

## Comprueba

Cambia tres cosas, en papel: el rango pasa a ser E2:E9, las cantidades; se borran las líneas If y End If; y dentro del bucle queda `n = n + celda.Value`. ¿Qué número escribe la macro? Las cantidades son 2, 1, 2, 3, 2, 4, 1 y 2.

### Respuesta

17, la suma de las cantidades. En cada vuelta se añade a n el contenido de la celda, no 1. Sin el If, todas las celdas cuentan.

## Error frecuente

Escribir `n = 1` dentro del If, en lugar de `n = n + 1`. La macro termina sin avisos, y Completados dice 1.

```datos
tablas:
  - nombre: 'con n = 1'
    columnas: ['celda', 'contenido', 'n']
    filas: [['G2', 'completed', '1'], ['G3', 'completed', '1'], ['G5', 'completed', '1']]
descripcion: Con n = 1, después de G2 n vale 1; después de G3 sigue en 1; después de G5 sigue en 1.
```

La línea no suma: guarda un 1 encima del que ya había, vuelta tras vuelta. Es como borrar la raya anterior antes de hacer la nueva. Escribe n a los dos lados del signo igual.

## Nota

En VBA, las mayúsculas cuentan al comparar textos. `"Completed"` no es igual a `"completed"`, y con la C mayúscula el resultado sería 0. En las fórmulas de Excel no pasa: `=G2="Completed"` da TRUE.

```interfaz
app: excel-editor-de-vba
resaltar: codigo
valores:
  barra-de-titulo: 'Microsoft Visual Basic para Aplicaciones - ventas-macros.xlsm'
  ventana: 'Módulo2 (Código)'
  codigo: ['        If celda.Value = "Completed" Then']
descripcion: Una línea de código en que Completed está escrito con mayúscula.
```

## Para recordar

Antes de ejecutar un bucle, sigue en papel las dos primeras vueltas.

## Ejercicio

Un maestro tiene cinco calificaciones en A1:A5. Se aprueba con 6. Contesta en papel. Si prefieres probarlo, cierra antes ventas-macros y hazlo en un libro nuevo, con su propio módulo.

```datos
tablas:
  - nombre: 'calificaciones'
    columnas: ['celda', 'contenido']
    filas: [['A1', '4'], ['A2', '9'], ['A3', '6'], ['A4', '8'], ['A5', '5']]
descripcion: A1 tiene 4; A2, 9; A3, 6; A4, 8 y A5, 5.
```

```vba
Sub ContarAprobados()
    Dim celda As Range
    Dim n As Long
    n = 0
    For Each celda In Range("A1:A5")
        If celda.Value >= 6 Then
            n = n + 1
        End If
    Next celda
    Range("C1").Value = n
End Sub
```

1. ¿Cuánto vale n al terminar cada vuelta? ¿Qué queda en C1?
2. Alguien mueve la línea `n = 0` dentro del bucle, justo debajo de For Each. ¿Qué queda en C1?
3. Escribe un procedimiento que sume 1 punto a cada calificación, en su misma celda.

### Solución

1. Vale 0, 1, 2, 3 y 3. En C1 queda 3.
2. Queda 0. En cada vuelta n vuelve a empezar, así que solo cuenta la última celda, y 5 no llega a 6.
3. La celda está a los dos lados del signo igual, como n. Quedan 5, 10, 7, 9 y 6:

```vba
Sub SumarPunto()
    Dim celda As Range
    For Each celda In Range("A1:A5")
        celda.Value = celda.Value + 1
    Next celda
End Sub
```
