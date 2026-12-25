---
titulo: El código de un script
orden: 15
busqueda: [editar un script de Excel, Code Editor, function main, ExcelScript, getWorksheet, getRange, setValue, TypeScript en Excel, hoja activa]
ensena: codigo-de-un-script
terminos: [TypeScript, código del script, código de un script, 'function main(workbook', ExcelScript, getWorksheet, getActiveWorksheet, getRange, setValue]
requiere: [analisis-de-datos/excel/office-scripts-y-automatizacion-de-flujos/definicion, analisis-de-datos/excel/macros-y-vba/codigo-de-una-macro, analisis-de-datos/excel/macros-y-vba/variables]
referencia: https://learn.microsoft.com/es-es/office/dev/scripts/develop/scripting-fundamentals
---

## Qué aprenderás

A leer lo que Excel escribió al grabar un script y a decirle en qué hoja debe trabajar.

## Para qué sirve

Preparar informe escribe en la hoja que tengas delante, y ya viste qué pasa cuando no es la correcta. Quieres que escriba siempre en Informe, mires la hoja que mires. Se arregla cambiando una sola línea.

## Idea intuitiva

Le pides a alguien que deje un sobre. Si le dices «en la oficina donde yo esté», el sobre puede acabar en cualquier sitio. Si le das la dirección completa, en orden y sin saltarte nada, siempre llega al mismo cajón.

```diagrama
tipo: flujo
nodos:
  - {id: edificio, rotulo: 'Este edificio'}
  - {id: oficina, rotulo: 'La oficina 12'}
  - {id: cajon, rotulo: 'El cajón A'}
  - {id: sobre, rotulo: 'Deja el sobre'}
flechas:
  - [edificio, oficina]
  - [oficina, cajon]
  - [cajon, sobre]
descripcion: 'Cuatro pasos unidos por flechas: este edificio, la oficina 12, el cajón A y deja el sobre.'
```

## Definición precisa

El **código de un script** son sus instrucciones, escritas en **TypeScript**. Es un lenguaje para programar, distinto de VBA. Se lee y se cambia en el Editor de código (Code Editor), un panel a la derecha de la hoja.

Una instrucción es una dirección completa. Se lee de izquierda a derecha, y un punto separa cada parte:

```typescript
workbook.getWorksheet("Informe").getRange("A1").setValue("Ventas");
```

```datos
tablas:
  - nombre: 'las partes, en orden'
    columnas: ['código', 'qué hace']
    filas: [['workbook', 'el libro abierto'], ['getWorksheet( )', 'toma una hoja'], ['getRange( )', 'toma celdas'], ['setValue( )', 'escribe un valor']]
descripcion: Cuatro partes de la instrucción, en orden. workbook es el libro abierto. getWorksheet toma una hoja. getRange toma celdas. setValue escribe un valor.
```

Es decir: en este libro, en la hoja Informe, en la celda A1, escribe Ventas.

Para escribirlo bien:

- Lo que cada parte necesita va entre paréntesis; si no necesita nada, quedan vacíos. Los textos llevan comillas; los números, no.
- Cada instrucción termina en punto y coma.
- Las mayúsculas cuentan. `getRange` funciona; todo en minúsculas (`getrange`), no.
- Lo que sigue a `//` es una nota para las personas. Excel se la salta.
- `let hoja = …` le pone el nombre hoja a algo, para usarlo en las líneas siguientes. Es la variable que ya conoces de VBA, y aquí el nombre lo eliges tú.
- Un texto sin comillas se toma como uno de esos nombres. Si el editor no lo conoce, lo subraya en rojo, y no podrás ejecutar el script hasta que lo corrijas.

Todo va dentro de `function main(workbook: ExcelScript.Workbook) { }`. Excel busca esa primera línea para saber dónde empezar, y con ella te entrega el libro abierto. Ya viene escrita: no la cambies. Las llaves, `{ }`, marcan dónde empiezan y dónde terminan tus instrucciones, como Sub y End Sub.

## Ejemplo [1] · Escribir siempre en Informe

1. Abre ventas-nube y el panel de tus scripts (Automatizar > Ver scripts). Haz clic en Preparar informe. En su menú de los tres puntos puedes hacer antes una copia, por si algo sale mal (Hacer una copia, Make a copy). Después pulsa el botón de editar (Editar, Edit). Se abre el Editor de código:

```interfaz
app: excel-editor-de-codigo
resaltar: codigo
valores:
  nombre: 'Preparar informe'
  codigo: ['function main(workbook: ExcelScript.Workbook) {', '  let selectedSheet = workbook.getActiveWorksheet();', '  // Set range A1 on selectedSheet', '  selectedSheet.getRange("A1").setValue("Ventas");', '  // Set font bold to true for range A1 on selectedSheet', '  selectedSheet.getRange("A1").getFormat().getFont().setBold(true);', '}']
elegir: {codigo: '  let selectedSheet = workbook.getActiveWorksheet();'}
descripcion: El Editor de código con el script Preparar informe. Arriba están los botones Ejecutar y Guardar script. El código, resaltado, tiene siete líneas. La segunda, elegida, dice let selectedSheet = workbook.getActiveWorksheet(). Las líneas 3 y 5 son notas en inglés. La 4 escribe Ventas en A1 y la 6 pone la negrita. La última es una llave de cierre.
```

2. Léelo. La línea 2 toma la hoja activa, la que tienes delante, y la llama selectedSheet (hoja elegida). Las líneas 3 y 5 son notas que añadió Excel; las tuyas pueden decir otra cosa. La 4 escribe Ventas en A1 de esa hoja. La 6 pone la negrita: toma el formato de A1, de él su tipo de letra, y en la negrita dice true, sí.
3. En la línea 2, borra `getActiveWorksheet()` y escribe `getWorksheet("Informe")`, con el nombre igual que en la pestaña. El punto y coma del final se queda. El código completo es este:

```typescript
function main(workbook: ExcelScript.Workbook) {
  let selectedSheet = workbook.getWorksheet("Informe");
  // Set range A1 on selectedSheet
  selectedSheet.getRange("A1").setValue("Ventas");
  // Set font bold to true for range A1 on selectedSheet
  selectedSheet.getRange("A1").getFormat().getFont().setBold(true);
}
```

4. Pulsa Guardar script (Save script).
5. Ahora ponlo a prueba. En Informe, quita la negrita de A1 y borra el texto. Haz clic en la pestaña Sales y, sin salir de ahí, pulsa Ejecutar.

### Resultado

En Sales no cambió nada: A1 sigue diciendo order_id. Haz clic en la pestaña Informe:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas-nube.xlsx - Excel
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Automatizar']
  barra-de-formulas: 'Ventas'
  pestanas: ['Sales', 'Informe', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '']
    - ['', '']
    - ['', '']
  pestana: Informe
  mostrar: A1:B3
  seleccionar: A1
  letra: {negrita: [A1]}
descripcion: La hoja Informe de ventas-nube.xlsx. En A1 dice Ventas, en negrita. Las demás celdas están vacías. A1 está seleccionada.
```

Con una línea distinta, el script dejó de depender de la hoja que estabas mirando.

## Comprueba

Imagina, sin tocar el script, que añades esta línea antes de la llave final:

```typescript
workbook.getWorksheet("Targets").getRange("D1").setValue("revisado");
```

Lo ejecutas con Sales delante. ¿Qué cambia? ¿Y qué pasaría si olvidas las comillas de D1?

### Respuesta

Aparece la palabra revisado en D1 de Targets, además de lo que ya hacía en Informe. Sales no cambia.

Sin comillas, D1 se toma como un nombre. Ninguna línea con let lo creó, así que el editor lo subraya en rojo y el script no se ejecuta.

## Error frecuente

Escribir mal el nombre de la hoja. En la línea 2 pones `getWorksheet("Informes")`, con una s de más. El editor no subraya nada, porque está bien escrito: no sabe qué hojas tiene tu libro. Pulsas Ejecutar, el script se detiene y abajo, en la pestaña Salida (Output), aparece un mensaje como este:

```interfaz
app: excel-editor-de-codigo
resaltar: mensaje
valores:
  nombre: 'Preparar informe'
  codigo: ['function main(workbook: ExcelScript.Workbook) {', '  let selectedSheet = workbook.getWorksheet("Informes");', '  // Set range A1 on selectedSheet', '  selectedSheet.getRange("A1").setValue("Ventas");', '  // Set font bold to true for range A1 on selectedSheet', '  selectedSheet.getRange("A1").getFormat().getFont().setBold(true);', '}']
  pestanas-del-editor: ['Problemas', 'Salida']
  mensaje: 'Line 4: Cannot read properties of undefined (reading ''getRange'')'
elegir: {pestanas-del-editor: 'Salida'}
descripcion: 'El Editor de código. En la segunda línea dice getWorksheet("Informes"), con una s de más. Debajo del código está elegida la pestaña Salida, y el mensaje, resaltado, dice en inglés: Line 4: Cannot read properties of undefined (reading getRange).'
```

Dice que en la línea 4 no puede usar getRange, porque lo que hay delante está sin definir (undefined). El fallo se nota en la 4, pero empezó en la 2: no hay ninguna hoja que se llame Informes, así que selectedSheet se quedó sin hoja.

Cuando el mensaje señala una línea que está bien, mira en las anteriores de dónde salió lo que usa. Aquí, corrige el nombre en la línea 2 y ejecuta otra vez.

## Para recordar

Añade arriba una nota que diga para quién es el script y quién lo hizo. Dentro de un año, eso no se deduce del código.

## Ejercicio

Un club de lectura anota sus préstamos con este script. Contesta en papel.

```typescript
function main(workbook: ExcelScript.Workbook) {
  let lista = workbook.getWorksheet("Préstamos");
  lista.getRange("A1").setValue("Libro");
  lista.getRange("B1").setValue("Días");
  // lista.getRange("C1").setValue("Multa");
  lista.getRange("B2").setValue(15);
}
```

1. ¿Qué escribe el script en A1, B1, C1 y B2?
2. Escribe la línea que pone la palabra devuelto en D1 de la misma hoja.
3. Alguien le cambia el nombre a la pestaña (ahora dice Libros prestados). ¿En qué línea se detiene el script? ¿Cuál hay que corregir?

### Solución

1. Libro en A1, Días en B1 y 15 en B2. En C1 no escribe nada: esa línea empieza por `//` y es una nota.
2. Es como las otras, con la celda D1 y el texto entre comillas:

```typescript
lista.getRange("D1").setValue("devuelto");
```

3. Se detiene en la 3, la primera que usa lista. Pero hay que corregir la 2: ahí va el nombre nuevo de la pestaña (Libros prestados), entre las comillas de `getWorksheet( )`.
