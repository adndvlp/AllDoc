---
titulo: Power Query
orden: 10
busqueda: [get and transform, ETL, Power Query, editor de Power Query, limpiar datos cada mes]
ensena: power-query
terminos: [ETL]
anticipa: [pasos-aplicados]
requiere: [analisis-de-datos/excel/tablas-de-excel/definicion, analisis-de-datos/excel/importacion-y-conexiones/definicion]
referencia: https://support.microsoft.com/es-es/Excel/about-power-query-in-excel
---

## Qué aprenderás

A preparar una tabla con pasos que Excel guarda y puede repetir por ti.

## Para qué sirve

Cada mes te llega la misma lista de pedidos. Cada mes borras la misma columna, corriges las mismas fechas y copias el resultado a otra hoja. Si un día olvidas un cambio, nadie lo nota hasta que el informe sale mal.

## Idea intuitiva

La primera vez que usas una cafetera le dices qué hacer: moler, calentar y servir. Desde entonces solo cambias los granos y pulsas un botón. Los granos son nuevos y los pasos son los mismos.

```diagrama
tipo: flujo
nodos:
  - {id: t, rotulo: 'Tu tabla, hoy'}
  - {id: p, rotulo: 'Los pasos guardados'}
  - {id: r, rotulo: 'Una tabla preparada'}
  - {id: n, rotulo: 'Tu tabla, el mes que viene'}
flechas:
  - [t, p]
  - [n, p, 'otros datos']
  - [p, r, 'mismos cambios']
descripcion: Tu tabla de hoy pasa por los pasos guardados y sale una tabla preparada. El mes que viene entran otros datos, y los pasos hacen los mismos cambios.
```

## Definición precisa

**Power Query** es la parte de Excel que trae datos, los prepara y deja el resultado en una tabla nueva. Trabaja en tres partes:

1. **Extraer** (extract): lee los datos de su origen. Puede ser un archivo o una tabla de tu libro.
2. **Transformar** (transform): les hace cambios, como quitar una columna. Los eliges en una ventana aparte, el Editor de Power Query.
3. **Cargar** (load): deja el resultado en una hoja.

A ese camino se lo llama **ETL**, por las iniciales en inglés. Los pasos se guardan en una consulta, como las que ya creaste al importar. Power Query nunca modifica el origen.

## Ejemplo [1] · Crear consulta

La hoja Sales (ventas) tiene la tabla tSales, con 8 pedidos y 9 columnas. Quieres una copia sin el precio por unidad.

1. Abre ventas.xlsx y pulsa Archivo > Guardar como (Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige Documentos. Escribe el nombre consultas y pulsa Guardar:

```interfaz
app: excel-guardar-como
resaltar: [nombre-de-archivo]
valores:
  carpeta: 'Documentos'
  nombre-de-archivo: 'consultas'
  tipo: 'Libro de Excel (*.xlsx)'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta es Documentos y el nombre de archivo, resaltado, es consultas. El tipo es Libro de Excel (*.xlsx).
```

En este grupo trabajarás siempre en consultas.xlsx, que es una copia. ventas.xlsx se queda como está.

2. En la hoja Sales, haz clic en A2 o en cualquier otra celda de la tabla.
3. En la pestaña Datos (Data) de la cinta, pulsa De una tabla o rango (From Table…). Se abre el Editor de Power Query:

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, nombre, estado]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'tSales'
  pasos: ['Origen', 'Tipo cambiado']
  estado: '9 columnas, 8 filas'
elegir: {cinta: 'Inicio'}
vista:
  columnas: {order_id: entero, unit_price: entero, channel: texto}
  filas:
    - [101, 100, 'Online']
    - [102, 300, 'Store']
    - [103, 300, 'Online']
    - [104, 100, 'Online']
    - [105, 50, 'Store']
    - [106, 50, 'Online']
    - [107, 300, 'Store']
    - [108, 50, 'Online']
descripcion: 'El Editor de Power Query recién abierto. En el centro, resaltada, la vista previa muestra tres columnas, order_id, unit_price y channel, con los ocho pedidos. A la derecha están el nombre de la consulta, tSales, y dos pasos: Origen y Tipo cambiado. Abajo dice 9 columnas, 8 filas.'
```

- En el centro están tus datos. La figura muestra 3 de las 9 columnas. El icono de cada encabezado dice su tipo, como viste al importar códigos.
- A la derecha, en Configuración de la consulta (Query Settings), están el nombre de la consulta y sus pasos. Excel ya ha dado dos: Origen (Source) lee la tabla, y Tipo cambiado (Changed Type) elige los tipos.
- Abajo a la izquierda se cuentan las columnas y las filas.

4. En Nombre (Name), borra tSales, escribe pedidos y pulsa Entrar.
5. Haz clic derecho en el encabezado unit_price (precio por unidad) y elige Quitar (Remove). La columna desaparece y a la derecha hay un paso más:

```interfaz
app: excel-editor-de-power-query
resaltar: [boton, pasos, estado]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado', 'Columnas quitadas']
  estado: '8 columnas, 8 filas'
elegir: {cinta: 'Inicio', pasos: 'Columnas quitadas'}
vista:
  columnas: {order_id: entero, status: texto, channel: texto}
  filas:
    - [101, 'completed', 'Online']
    - [102, 'completed', 'Store']
    - [103, 'cancelled', 'Online']
descripcion: El Editor de Power Query después de quitar unit_price. La vista previa muestra order_id, status y channel. El nombre es pedidos. Los pasos son Origen, Tipo cambiado y Columnas quitadas. Abajo dice 8 columnas, 8 filas. Arriba, en la pestaña Inicio, está el botón Cerrar y cargar.
```

La figura muestra solo los tres primeros pedidos.

6. En la pestaña Inicio (Home) del editor, pulsa Cerrar y cargar (Close & Load).

### Resultado

Aparece una hoja nueva, pedidos, con una tabla de 8 filas y 8 columnas. Aquí se ven las tres últimas:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: 'completed'
  pestanas: ['pedidos', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['order_id', 'order_date', 'customer_id', 'product_id', 'quantity', 'status', 'channel', 'amount']
    - ['101', '05/01/2026', 'C1', 'P1', '2', 'completed', 'Online', '200']
    - ['102', '10/01/2026', 'C2', 'P2', '1', 'completed', 'Store', '300']
    - ['103', '20/01/2026', 'C1', 'P2', '2', 'cancelled', 'Online', '600']
    - ['104', '02/02/2026', 'C3', 'P1', '3', 'completed', 'Online', '300']
    - ['105', '05/02/2026', 'C2', 'P3', '2', 'completed', 'Store', '100']
    - ['106', '05/02/2026', 'C1', 'P3', '4', 'completed', 'Online', '200']
    - ['107', '10/02/2026', 'C4', 'P2', '1', 'pending', 'Store', '300']
    - ['108', '15/02/2026', 'C3', 'P3', '2', 'completed', 'Online', '100']
  pestana: pedidos
  mostrar: F1:H9
  seleccionar: F2
  tabla: A1:H9
descripcion: El libro consultas.xlsx con la hoja nueva pedidos. En las columnas F, G y H están status, channel y amount de los ocho pedidos.
```

A la derecha, el panel Consultas y conexiones tiene la consulta nueva:

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel Consultas y conexiones con la pestaña Consultas elegida. En la lista está pedidos, con 8 filas cargadas.
```

Vuelve a Sales: tSales sigue con sus 9 columnas.

Lo que hiciste tiene las tres partes. Extraer fue leer tSales. Transformar fue quitar unit_price. Cargar fue dejar el resultado en la hoja pedidos.

Guarda el libro (Archivo > Guardar). Hazlo cada vez que cargues algo en este grupo.

## Comprueba

Imagina, sin tocar la hoja, que añades el pedido 109 al final de tSales y pulsas Datos > Actualizar todo. ¿Cuántas filas y columnas tendrá la tabla de la hoja pedidos?

### Respuesta

9 filas y 8 columnas. Excel vuelve a leer tSales, encuentra un pedido más y repite los pasos. También quita otra vez unit_price, sin que tú hagas nada.

## Error frecuente

Hacer clic en la hoja con el editor abierto y creer que Excel se ha bloqueado. No responde porque espera a que termines en la otra ventana. Pulsa Cerrar y cargar, o cierra el editor, y la hoja vuelve a funcionar.

## Nota

- Los nombres cambian un poco con la versión: Desde una tabla o rango, De tabla o rango. También los de los pasos.
- En Mac, el editor se abre en Datos > Obtener datos (Power Query) (Get Data). En Excel para la web, parte de Power Query solo está en algunos planes. Si no encuentras un botón, puedes seguir el grupo con las figuras.

## Para recordar

Un trabajo que repites cada mes merece una consulta.

¿Un dato está mal? Corrígelo en el origen, no en la tabla cargada.

## Ejercicio

Un club te manda cada lunes la lista de socios, siempre con las mismas 6 columnas. Tú quitas dos, teléfono y notas, y dejas el resultado en una hoja. Lo haces con una consulta.

1. Di qué es aquí extraer, qué es transformar y qué es cargar.
2. El primer lunes la lista tiene 40 socios. El segundo te mandan otra con 45. La guardas en el mismo sitio y con el mismo nombre que la anterior, y actualizas. ¿Cuántas filas y columnas tiene ahora tu tabla?

### Solución

1. Extraer es leer la lista del club. Transformar es quitar teléfono y notas. Cargar es dejar la tabla en tu hoja.
2. 45 filas y 4 columnas. Las filas son las de la lista nueva, y los pasos quitan otra vez las dos columnas: 6 − 2 = 4.
