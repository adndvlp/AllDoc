---
titulo: Comprobación de errores
orden: 35
busqueda: [error checking, triángulo verde, fórmula incoherente, inconsistent formula, celdas adyacentes, omitir error]
ensena: comprobacion-de-errores
terminos: [Comprobación de errores]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/definicion, analisis-de-datos/excel/referencias/relativas, analisis-de-datos/excel/limpieza-y-transformacion-de-datos/tipos-e-identificadores]
referencia: https://support.microsoft.com/es-es/excel/detect-formula-errors-in-excel
---

## Qué aprenderás

A entender el triángulo verde que Excel dibuja en una celda y a decidir si le haces caso.

## Para qué sirve

El taller añade una lista de piezas. En dos importes aparece un triángulo verde pequeño en una esquina. No es un error de fórmula: hay un número, y parece normal. ¿Qué quiere decir Excel?

## Idea intuitiva

El corrector del celular subraya las palabras que no conoce:

```datos
tablas:
  - nombre: 'mensajes'
    columnas: ['escribiste', 'querías', '¿subraya?']
    filas: [['perrp', 'perro', 'sí'], ['Nahia', 'Nahia', 'sí'], ['caza', 'casa', 'no']]
    resaltar: {filas: [3]}
descripcion: 'Tres palabras. Escribiste perrp y querías perro: la subraya. Escribiste Nahia y querías Nahia, un nombre: también la subraya. Escribiste caza y querías casa: no la subraya. Está resaltada la última.'
```

Acierta con «perrp». Con «Nahia» se equivoca: es el nombre de tu prima y está bien. Y «caza» se le escapa, porque es una palabra que existe.

## Definición precisa

Excel compara tus celdas con unas cuantas reglas. Si una no cumple alguna, dibuja un **triángulo verde** en su esquina superior izquierda. Tres reglas frecuentes:

- **Fórmula incoherente** (Inconsistent Formula): no sigue el mismo patrón que las fórmulas de al lado.
- **Fórmula que omite celdas adyacentes** (Formula Omits Adjacent Cells): suma un rango y deja fuera un número que está pegado a él.
- **Número almacenado como texto** (Number Stored as Text): se ve como un número, pero SUM no lo cuenta.

El botón **Comprobación de errores** (Error Checking) recorre las celdas con triángulo de la hoja y explica cada una. Está en la pestaña Fórmulas (Formulas), en el bloque Auditoría de fórmulas (Formula Auditing).

El triángulo es una sospecha. La decisión es tuya: corregir la celda o dejarla como está. Si está bien, pulsa Omitir error (Ignore Error) en el cuadro que abre ese botón, y el triángulo se quita.

## Ejemplo [1] · Corregir dos fórmulas con triángulo

1. Abre taller.xlsx. Añade una hoja con el botón + (Nueva hoja), a la derecha de las pestañas, y llámala Piezas.
2. Escribe estas columnas empezando en A1.

```datos
tablas:
  - nombre: 'Piezas, columnas A, B y C'
    columnas: ['pieza', 'unidades', 'precio']
    filas: [['cámara', '2', '8'], ['timbre', '1', '6'], ['pedal', '2', '12'], ['luz', '1', '15'], ['suma', '(vacío)', '(vacío)']]
descripcion: Las tres primeras columnas de Piezas, con sus títulos en la fila 1. Cámara, 2 a 8. Timbre, 1 a 6. Pedal, 2 a 12. Luz, 1 a 15. Suma, con las otras dos celdas vacías.
```

3. Escribe la columna D tal cual. Dos fórmulas tienen un fallo. Al terminar, haz clic en D4.

```datos
tablas:
  - nombre: 'Piezas, columna D'
    columnas: ['celda', 'escribe']
    filas: [['D1', 'importe'], ['D2', '=B2*C2'], ['D3', '=B3*C3'], ['D4', '=B4*C3'], ['D5', '=B5*C5'], ['D6', '=SUM(D2:D4)']]
descripcion: Lo que va en cada celda de la columna D. D1, importe. D2, =B2*C2. D3, =B3*C3. D4, =B4*C3. D5, =B5*C5. D6, =SUM(D2:D4).
```

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '=B4*C3'
  pestanas: ['Factura', 'Piezas']
hoja:
  datos:
    - ['pieza', 'unidades', 'precio', 'importe']
    - ['cámara', '2', '8', '16']
    - ['timbre', '1', '6', '6']
    - ['pedal', '2', '12', '12']
    - ['luz', '1', '15', '15']
    - ['suma', '', '', '34']
  desde: A1
  pestana: Piezas
  mostrar: A1:D6
  seleccionar: D4
  avisos: [D4, D6]
descripcion: La hoja Piezas. Cámara, 2 a 8, importe 16. Timbre, 1 a 6, 6. Pedal, 2 a 12, 12. Luz, 1 a 15, 15. La suma es 34. D4 y D6 llevan un triángulo verde. D4 está seleccionada y su fórmula es =B4*C3.
```

4. Haz clic en A1. En la pestaña Fórmulas, pulsa Comprobación de errores. El cuadro se detiene en la primera celda con triángulo.

```interfaz
app: excel-comprobacion-de-errores
resaltar: [explicacion, acciones]
valores:
  celda: ['Error en la celda D4', '=B4*C3']
  explicacion: 'Fórmula incoherente'
  acciones: ['Copiar fórmula de arriba', '…', 'Omitir error']
descripcion: El cuadro Comprobación de errores. Está en la celda D4, con la fórmula =B4*C3, y dice que es una fórmula incoherente. Entre los botones de la derecha están Copiar fórmula de arriba y Omitir error.
```

D2, D3 y D5 multiplican las dos celdas de su propia fila. D4 multiplica las unidades del pedal por el precio del timbre, que está en C3. Aquí la sospecha es buena.

5. Pulsa Copiar fórmula de arriba (Copy Formula from Above). D4 pasa a ser `=B4*C4`.
6. El cuadro sigue con D6, que omite celdas adyacentes: suma hasta D4 y deja fuera la luz, en D5. Ciérralo con la X de su esquina, escribe `=SUM(D2:D5)` en D6, pulsa Entrar y vuelve a seleccionar D6.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '=SUM(D2:D5)'
  pestanas: ['Factura', 'Piezas']
hoja:
  datos:
    - ['pieza', 'unidades', 'precio', 'importe']
    - ['cámara', '2', '8', '16']
    - ['timbre', '1', '6', '6']
    - ['pedal', '2', '12', '24']
    - ['luz', '1', '15', '15']
    - ['suma', '', '', '61']
  desde: A1
  pestana: Piezas
  mostrar: A1:D6
  seleccionar: D6
descripcion: La hoja Piezas corregida. Cámara 16, timbre 6, pedal 24 y luz 15. La suma es 61. Ya no hay ningún triángulo. D6 está seleccionada y su fórmula es =SUM(D2:D5).
```

La suma pasa de 34 a 61. El pedal cuesta 24, no 12, y la luz ya cuenta. Los triángulos desaparecen. Guarda el libro.

## Comprueba

Una lista tiene códigos de producto como 00123. Los escribiste con el formato Texto para no perder los ceros, y todos llevan un triángulo verde. ¿Por qué los marca Excel? ¿Qué haces?

### Respuesta

Porque son números almacenados como texto. No hay nada que corregir: un código no se suma, y como número perdería los ceros. Puedes dejar los triángulos o quitarlos con Omitir error.

## Error frecuente

Pensar que, si no hay triángulos, la hoja está bien. Al principio, la factura del taller tenía un 50 escrito a mano en lugar de la fórmula de la pintura. Excel no lo marcó, y el total estaba mal.

La causa: aquí, un 50 escrito a mano no rompe ninguna regla. Excel no sabe cuántas horas trabajó el taller. Revisa también las celdas sin triángulo.

## Para recordar

Lee qué regla no se cumple antes de tocar la celda. Copiar la fórmula de arriba también puede borrar algo que estaba bien.

## Ejercicio

Una frutería calcula lo que vende. Hoy la uva tiene un 10% de descuento, y los kilos y los precios van en las columnas B y C. Hazlo en papel.

```datos
tablas:
  - nombre: 'frutería'
    columnas: ['fruta', 'kilos', 'precio', 'fórmula']
    filas: [['pera', '2', '3', '=B2*C2'], ['kiwi', '1', '40', '=B3*C3'], ['uva', '5', '4', '=B4*C4*0.9'], ['mango', '3', '5', '=B5*C5']]
descripcion: La hoja de la frutería, desde la fila 2. Pera, 2 kilos a 3, =B2*C2. Kiwi, 1 a 40, =B3*C3. Uva, 5 a 4, =B4*C4*0.9. Mango, 3 a 5, =B5*C5.
```

1. ¿Qué fórmula puede llevar un triángulo? ¿Por qué regla?
2. ¿La corriges?
3. El kiwi cuesta 4, no 40. ¿Te avisará Excel?

### Solución

1. La de la uva, en D4: no sigue el patrón de las demás. Es una fórmula incoherente.
2. No. El descuento es verdad: 5 × 4 × 0.9 = 18. Si copiaras la fórmula de arriba, cobrarías 20.
3. No. 40 es un número como cualquier otro. Ese fallo lo encuentras tú, comparando con la lista de precios.
