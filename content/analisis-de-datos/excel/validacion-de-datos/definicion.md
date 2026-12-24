---
titulo: Validación de datos
orden: 10
busqueda: [data validation, dropdown]
ensena: validacion-de-datos
terminos: [validación de datos, Validación de datos]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas]
referencia: https://support.microsoft.com/es-es/excel/more-on-data-validation
---

## Qué aprenderás

A poner una regla en unas celdas para que solo acepten los valores que tú decides.

## Para qué sirve

Varias personas apuntan pedidos en la misma hoja. Una escribe completed, completado en inglés, y otra escribe complete, sin la d final. Para Excel son dos estados distintos, y al contar los completados faltan pedidos. Es más fácil impedir el error que buscarlo después.

## Idea intuitiva

En la puerta de un cine miran cada entrada: si es válida, pasas; si no, te quedas fuera. La regla hace lo mismo con cada valor, justo cuando lo escribes.

```datos
tablas:
  - nombre: ¿es uno de los tres estados?
    columnas: [escribes, ¿en la lista?, entra]
    filas:
      - [completed, sí, sí]
      - [complete, 'no', 'no']
      - [pending, sí, sí]
    resaltar: {filas: [2]}
descripcion: La regla solo admite completed, cancelled y pending. Entran completed y pending, que están en la lista. No entra complete, resaltado, porque no está.
```

Los tres estados son completado, cancelado y pendiente.

## Definición precisa

La **validación de datos** (Data Validation) es una regla que pones a unas celdas y que decide qué se puede escribir en ellas. Según la ayuda de Excel, puede pedir un valor de una lista, un número o una fecha dentro de unos límites, o un texto de cierta longitud. Actúa cuando alguien escribe directamente en la celda.

## Ejemplo [1] · Restringir estado

1. Abre SalesCopy, la copia de Sales. Si no la tienes, duplica la hoja Sales y ponle ese nombre. Selecciona G2:G9, los ocho estados (status).
2. En la pestaña Datos (Data) de la cinta, pulsa Validación de datos: el botón, no la flecha que lleva al lado. Se abre un cuadro. Quédate en su primera pestaña, Configuración (Settings).
3. Abre la lista de Permitir (Allow) y elige Lista (List).
4. En Origen (Source) escribe `completed,cancelled,pending`: los tres estados, separados con comas y sin espacios. Si en tus fórmulas separas con punto y coma, úsalo también aquí:

```interfaz
app: excel-validacion-de-datos
resaltar: [permitir, origen]
valores:
  pestanas: [Configuración, Mensaje de entrada, Mensaje de error]
  permitir: Lista
  casillas: [☑ Omitir blancos, ☑ Celda con lista desplegable]
  origen: completed,cancelled,pending
  botones: [Borrar todos, Aceptar, Cancelar]
elegir: {pestanas: Configuración, botones: Aceptar}
descripcion: El cuadro Validación de datos en la pestaña Configuración. Permitir, resaltado, dice Lista. Origen, también resaltado, dice completed, cancelled y pending, separados con comas. Las casillas Omitir blancos y Celda con lista desplegable están marcadas y el botón Aceptar, elegido.
```

5. A la derecha hay dos cuadritos con una marca, ☑. Deja los dos así: Celda con lista desplegable (In-cell dropdown) hace que cada celda muestre sus opciones, y Omitir blancos (Ignore blank) deja que quede vacía. Pulsa Aceptar (OK).
6. Haz clic en G8, el estado del pedido 107. A su derecha aparece un botón ▾. Los que están en los encabezados son otros, los de filtrar:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: pending
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel]
    - [completed, Online]
    - [completed, Store]
    - [cancelled, Online]
    - [completed, Online]
    - [completed, Store]
    - [completed, Online]
    - [pending, Store]
    - [completed, Online]
  desde: G1
  pestana: SalesCopy
  mostrar: G1:H9
  seleccionar: G8
  tabla: A1:I9
  lista: G8
descripcion: Las columnas status, el estado, y channel, el canal de venta, de la hoja SalesCopy. G8, seleccionada, dice pending y lleva a su derecha el botón de su lista.
```

7. Pulsa ▾.

### Resultado

```interfaz
app: excel-lista-en-celda
resaltar: lista
valores:
  celda: pending ▾
  lista: [completed, cancelled, pending]
descripcion: La celda G8 dice pending. Debajo está abierta su lista, resaltada, con tres opciones, completed, cancelled y pending.
```

La lista ofrece los tres estados, en el orden en que los escribiste. Un clic en uno lo escribe en la celda. Con Esc, la cierras sin cambiar nada. El mismo botón sale en cualquiera de las ocho celdas cuando haces clic en ella.

También puedes teclear el estado. Si no es uno de los tres, Excel muestra un aviso y no lo acepta. Pulsa Cancelar (Cancel) y la celda vuelve a decir lo que decía.

Déjalo así para la pregunta siguiente. Cuando acabes, comprueba que G8 dice pending y quita la regla: selecciona G2:G9, abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar. Los estados se quedan como están.

## Comprueba

No usas la lista: escribes a mano pendiente en G8 y pulsas Entrar. ¿Qué pasa? ¿Y si escribes cancelled?

### Respuesta

La palabra pendiente significa lo mismo que pending, pero no está en la lista. Excel muestra el aviso y no la acepta. La palabra cancelled sí está, así que entra igual que si la eligieras con un clic.

## Error frecuente

Dar la hoja por limpia porque tiene la regla. Según la ayuda de Excel, no hay aviso para los valores que ya estaban, ni para los que se copian o se arrastran desde otra celda. Si alguien copia complete y lo pega en G8, entra. Además, al pegar llega también la regla de la celda copiada; si no tenía ninguna, G8 se queda sin la suya.

Para encontrar los que ya estaban mal, abre la flecha que está al lado del botón Validación de datos y elige la opción de rodear con un círculo los datos no válidos (Circle Invalid Data).

## Para recordar

Pon la regla antes de que otras personas empiecen a escribir en la hoja.

Si los valores posibles son pocos, ofrece una lista: elegir es más rápido que teclear.

## Ejercicio

En SalesCopy quieres que la columna channel, el canal de venta, solo acepte los dos que ya usa: Online, por internet, y Store, en la tienda. ¿Qué seleccionas, qué eliges en Permitir y qué escribes en Origen? Después alguien escribe tienda. ¿Entra?

### Solución

Seleccionas H2:H9. En Permitir eliges Lista y en Origen escribes `Online,Store`. La palabra tienda no entra: significa lo mismo que Store, pero la regla compara lo escrito, no lo que quiere decir.
