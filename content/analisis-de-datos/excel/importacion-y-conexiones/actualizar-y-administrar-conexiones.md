---
titulo: Actualizar una conexión
orden: 50
busqueda: [refresh all, consultas y conexiones, actualizar todo, actualizar datos, Ctrl+Alt+F5]
ensena: actualizar-conexion
terminos: [Actualizar todo, actualizar una conexión]
anticipa: [habilitar-contenido]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/definicion]
referencia: https://support.microsoft.com/es-es/office/actualizar-una-conexi%C3%B3n-de-datos-externa-en-excel-1524175f-777a-48fc-8fc7-c8514b984440
---

## Qué aprenderás

A traer los cambios del archivo original sin volver a importarlo.

## Para qué sirve

Añaden un producto al archivo de precios. Tu tabla importada sigue con los de antes, y nada en ella te avisa.

## Idea intuitiva

Copiaste en un papel el menú que cuelga en la pared del comedor. Cuando lo cambian, tu papel no se entera. Vuelves a la pared, lo copias entero y tiras el papel viejo, con las líneas que hubieras añadido en él.

```datos
tablas:
  - nombre: la pared, hoy
    columnas: [día, plato]
    filas: [[lunes, sopa], [martes, arroz]]
    resaltar: {filas: [2]}
  - nombre: tu papel viejo
    columnas: [día, plato]
    filas: [[lunes, sopa], [martes, pollo]]
  - nombre: tu papel nuevo
    columnas: [día, plato]
    filas: [[lunes, sopa], [martes, arroz]]
    resaltar: {filas: [2]}
descripcion: En la pared, el plato del martes cambió a arroz, resaltado. En tu papel viejo el martes dice pollo. En el nuevo, copiado otra vez de la pared, dice arroz.
```

## Definición precisa

**Actualizar una conexión** (refresh) hace que Excel vuelva al original, lo lea entero y cambie la tabla importada por lo que encuentre.

- **Actualizar todo** (Refresh All), en la pestaña Datos, lo hace con todas las conexiones del libro (en Windows, también Ctrl+Alt+F5).
- Para una sola, haz clic derecho sobre su nombre en el panel Consultas y conexiones y elige Actualizar (Refresh).

Excel lee el archivo tal como se guardó por última vez.

No es lo mismo que recalcular. Una fórmula cambia sola cuando cambia una celda. Una tabla importada espera a que tú lo pidas.

## Ejemplo [1] · Traer un producto nuevo

1. Ahora sí quieres tocar el original. Abre la ventana de carpetas de tu computadora (Explorador de archivos en Windows, Finder en Mac). Entra en la carpeta donde guardaste products.csv y haz doble clic en él.
2. En la fila 5, debajo del último producto, escribe un soporte (stand):

```datos
tablas:
  - nombre: producto nuevo
    columnas: [celda, encabezado, escribe]
    filas: [[A5, product_id, P4], [B5, product_name, Stand], [C5, category, Accessories], [D5, price, 80]]
descripcion: En A5, product_id, escribe P4. En B5, product_name, Stand. En C5, category, Accessories. En D5, price, 80.
```

3. Guarda el archivo (Archivo > Guardar) y cierra ese libro. Si Excel pregunta por el formato, sigue con CSV.
4. Vuelve a importaciones.xlsx, a la hoja con la tabla products. Aún tiene tres productos. Si no ves el panel, pulsa Datos > Consultas y conexiones.

Quizá habías cerrado importaciones.xlsx y al abrirlo sale una barra amarilla que dice que las conexiones están deshabilitadas. Pulsa su botón (Habilitar contenido, Enable Content): el libro es tuyo y sabes de dónde vienen los datos.

5. En la pestaña Datos, pulsa Actualizar todo:

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Actualizar todo ▾
  lista: ['Actualizar todo', 'Actualizar', 'Estado de actualización', 'Propiedades de conexión…']
elegir: {cinta: Datos, lista: 'Actualizar todo'}
descripcion: La pestaña Datos elegida en la cinta. Debajo, la lista del botón Actualizar todo, resaltada, con la primera opción, Actualizar todo, elegida.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: importaciones.xlsx - Excel
  barra-de-formulas: 'P4'
  pestanas: ['products', 'Hoja1']
hoja:
  datos:
    - ['product_id', 'product_name', 'category', 'price']
    - ['P1', 'Mouse', 'Electronics', '100']
    - ['P2', 'Monitor', 'Electronics', '300']
    - ['P3', 'Cable', 'Accessories', '50']
    - ['P4', 'Stand', 'Accessories', '80']
  pestana: products
  mostrar: A1:B5
  seleccionar: A5
  tabla: A1:D5
descripcion: La tabla products después de actualizar. Debajo de P1 Mouse, P2 Monitor y P3 Cable hay una fila nueva, P4 Stand, en la fila 5, seleccionada.
```

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: [Consultas, Conexiones]
  lista:
    - 'products · 4 filas cargadas.'
    - 'tProducts · 3 filas cargadas.'
elegir: {pestanas-del-panel: Consultas}
descripcion: El panel Consultas y conexiones. En la lista, resaltada, products tiene ahora 4 filas cargadas y tProducts sigue con 3.
```

La figura muestra solo dos de tus consultas. products pasó de 3 a 4 filas. tProducts sigue con 3: su original es catalog.xlsx, y ese no lo has tocado.

## Comprueba

Imagina, sin tocar nada, que además quitas P1 de products.csv, guardas y actualizas. ¿Cuántos productos quedan en la tabla, y cuáles?

### Respuesta

Tres: P2, P3 y P4. Excel no se limita a añadir lo nuevo. Vuelve a leer el archivo entero, y P1 ya no está.

## Error frecuente

Escribir un producto más dentro de la tabla importada. Parece guardado, pero no está en el original, y la próxima actualización lo borra. Añádelo en products.csv, o en una tabla tuya aparte.

## Nota

- Si importaste una carpeta, actualizar trae también los archivos nuevos que guardaste en ella.
- Puedes pedir que se haga solo al abrir el libro. En el panel, haz clic derecho sobre la consulta, elige Propiedades (Properties) y marca Actualizar al abrir el archivo (Refresh data when opening the file).

## Para recordar

El original manda: lo que no está en él desaparece.

Guarda el original antes de actualizar.

Las fórmulas se ponen al día solas; las importaciones, cuando lo pides.

## Ejercicio

Importas la lista de un club, con 20 socios. El lunes, el club añade 3 socios, borra 1 y guarda el archivo. El martes escribes a mano un invitado debajo del último socio de tu tabla.

1. ¿Cuántas filas de datos tiene tu tabla el martes, antes de actualizar?
2. ¿Y después de pulsar Actualizar todo? ¿Dónde está el invitado?

Antes de seguir, deja products.csv como estaba: ábrelo, borra la fila 5, guárdalo y ciérralo. Pulsa Actualizar todo en importaciones.xlsx, y la tabla vuelve a tener tres productos.

### Solución

1. 21: los 20 del principio más el invitado. Los cambios del club aún no han llegado.
2. 20 + 3 − 1 = 22. El invitado ha desaparecido, porque no está en el archivo del club.
