---
titulo: Auditoría y rendimiento
orden: 10
busqueda: [formula auditing, performance, auditar, revisar una hoja, número escrito a mano]
ensena: auditoria
terminos: [auditar, auditoría, auditorías]
requiere: [analisis-de-datos/excel/formulas-y-operadores/definicion, analisis-de-datos/excel/agregaciones/sum, analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-es/excel/how-to-avoid-broken-formulas-in-excel
---

## Qué aprenderás

A revisar una hoja número por número: cuáles están escritos a mano y cuáles se calculan.

## Para qué sirve

El taller de bicicletas te manda su factura en un libro de Excel. El total dice 143. Antes de pagar quieres saber de dónde sale ese número.

## Idea intuitiva

En la cafetería te traen la cuenta. Dice que el total es 31, y repasas cada línea:

```datos
tablas:
  - nombre: 'la cuenta'
    columnas: ['línea', 'dice', 'es']
    filas: [['2 cafés a 3', '6', '6'], ['4 jugos a 4', '20', '16'], ['1 pastel a 5', '5', '5'], ['total', '31', '27']]
    resaltar: {filas: [2]}
descripcion: La cuenta de la cafetería. 2 cafés a 3, dice 6 y es 6. 4 jugos a 4, dice 20 y es 16. 1 pastel a 5, dice 5 y es 5. Total, dice 31 y es 27. Está resaltada la línea de los jugos.
```

El total está bien sumado: 6 + 20 + 5 = 31. El error está antes, en los jugos. Si solo miras el total, no lo encuentras.

## Definición precisa

**Auditar** (audit) una hoja es comprobar de dónde sale cada resultado. Se hacen dos preguntas a cada número:

- **¿Está escrito a mano o lo calcula una fórmula?** La celda no lo dice. Lo dice la barra de fórmulas.
- **¿Es lo que debería?** Un número escrito se compara con el papel del que se copió. En una fórmula se mira si usa las celdas correctas.

El nombre de este grupo tiene otra palabra, rendimiento (performance): lo que tarda Excel en hacer las cuentas. Va al final del grupo, porque una hoja rápida con un total equivocado no sirve.

## Ejemplo [1] · Revisar una factura

Primero escribe la factura tal como llegó.

1. Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Factura y pulsa Entrar.
2. Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige la de tus documentos (Documentos, Documents). En el nombre del archivo escribe taller y pulsa el botón para guardar (Guardar, Save). Usarás taller.xlsx en casi todas las fichas de este grupo.
3. Escribe esta tabla empezando en A1. En B7 va 10%, con su signo.

```datos
tablas:
  - nombre: 'Factura, columnas A, B y C'
    columnas: ['trabajo', 'horas', 'precio']
    filas: [['frenos', '2', '20'], ['ruedas', '1', '20'], ['pintura', '3', '20'], ['cadena', '1', '20'], ['suma', '(vacío)', '(vacío)'], ['impuesto', '10%', '(vacío)'], ['total', '(vacío)', '(vacío)']]
descripcion: Las tres primeras columnas de la factura, con sus títulos en la fila 1. Frenos, 2 horas a 20. Ruedas, 1 hora a 20. Pintura, 3 horas a 20. Cadena, 1 hora a 20. Después, suma, con las otras dos celdas vacías. Impuesto, 10% en la columna de horas. Total, sin nada más.
```

4. Escribe la columna D. En D4 va un 50, sin fórmula, porque así llegó.

```datos
tablas:
  - nombre: 'Factura, columna D'
    columnas: ['celda', 'escribe']
    filas: [['D1', 'importe'], ['D2', '=B2*C2'], ['D3', '=B3*C3'], ['D4', '50'], ['D5', '=B5*C5'], ['D6', '=SUM(D2:D5)'], ['D7', '=D6*B7'], ['D8', '=D6+D7']]
descripcion: Lo que va en cada celda de la columna D. D1, importe. D2, =B2*C2. D3, =B3*C3. D4, 50. D5, =B5*C5. D6, =SUM(D2:D5). D7, =D6*B7. D8, =D6+D7.
```

Ahora revísala. Haz clic en D2 y mira la barra de fórmulas. Después haz lo mismo con D3, D4 y las demás, hasta D8. Al terminar, vuelve a D4.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '50'
  pestanas: ['Factura']
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe']
    - ['frenos', '2', '20', '40']
    - ['ruedas', '1', '20', '20']
    - ['pintura', '3', '20', '50']
    - ['cadena', '1', '20', '20']
    - ['suma', '', '', '130']
    - ['impuesto', '10%', '', '13']
    - ['total', '', '', '143']
  desde: A1
  pestana: Factura
  mostrar: A1:D8
  seleccionar: D4
descripcion: La hoja Factura del libro taller.xlsx. Frenos, 2 horas a 20, importe 40. Ruedas, 1 a 20, 20. Pintura, 3 a 20, 50. Cadena, 1 a 20, 20. La suma es 130, el impuesto del 10% es 13 y el total es 143. D4 está seleccionada y la barra de fórmulas muestra 50, sin fórmula.
```

Todas las celdas de la columna tienen una fórmula, menos D4. Ahí hay un 50 escrito a mano. Son 3 horas a 20, o sea, 60.

Corrígelo: en D4 escribe `=B4*C4` y pulsa Entrar. La suma pasa a 140, el impuesto a 14 y el total a 154. Guarda el libro (Archivo > Guardar; en inglés, Save).

## Comprueba

El taller dice que los frenos llevaron 1 hora, no 2. Imagina, sin tocar la hoja, que cambias B2. ¿Qué mostrarían D2 y D8? Y si el importe de los frenos fuera un 40 escrito a mano, ¿qué mostrarían después de ese cambio?

### Respuesta

D2 mostraría 20, y el total, 132: la suma es 120 y el impuesto, 12. Con un 40 escrito a mano mostrarían 40 y 154, como antes. Las horas dirían 1 y el importe seguiría cobrando 2.

## Error frecuente

Mirar solo que la suma cuadre. Con la factura tal como llegó, sumas 40 + 20 + 50 + 20 con una calculadora, te da 130, igual que D6, y das la factura por buena.

La suma está bien, pero uno de los números que suma está mal. Empieza por las líneas y deja el total para el final.

## Para recordar

Dos celdas pueden verse iguales y guardar cosas distintas.

## Ejercicio

Una amiga te pasa el presupuesto de su cumpleaños. Hiciste clic en cada importe y anotaste lo que decía la barra de fórmulas. Hazlo en papel.

```datos
tablas:
  - nombre: 'cumpleaños, desde A1'
    columnas: ['cosa', 'cuántos', 'precio']
    filas: [['pizza', '4', '9'], ['jugo', '6', '2'], ['globos', '10', '1'], ['total', '…', '…']]
  - nombre: 'importes, columna D'
    columnas: ['celda', 'barra de fórmulas']
    filas: [['D2', '=B2*C2'], ['D3', '12'], ['D4', '=B4*C3'], ['D5', '=SUM(D2:D4)']]
descripcion: 'El presupuesto, con los títulos en la fila 1. Pizza, en la fila 2: 4 a 9. Jugo, en la fila 3: 6 a 2. Globos, en la fila 4: 10 a 1. Total, en la fila 5. Lo que dice la barra en la columna D: D2 es =B2*C2, D3 es 12, D4 es =B4*C3 y D5 es =SUM(D2:D4).'
```

1. ¿Qué importe está escrito a mano? ¿Hoy está bien?
2. ¿Qué fórmula usa una celda que no debe? ¿Cuánto muestra y cuánto debería mostrar?
3. ¿Qué total muestra la hoja y cuál es el correcto?

### Solución

1. El del jugo. Hoy está bien, porque 6 × 2 = 12. El día que cambien los jugos o su precio, seguirá diciendo 12.
2. La de los globos: usa C3, el precio del jugo. Muestra 10 × 2 = 20 y debería mostrar 10 × 1 = 10.
3. Muestra 36 + 12 + 20 = 68. El correcto es 36 + 12 + 10 = 58.
