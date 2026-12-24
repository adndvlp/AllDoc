---
titulo: Elegir dónde se carga una consulta
orden: 110
busqueda: [close load, only connection, refresh, cargar en, load to, solo conexión, importar datos, cerrar y cargar en]
ensena: elegir-donde-se-carga
terminos: [Crear solo conexión, Cargar en]
requiere: [analisis-de-datos/excel/power-query/append, analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones]
referencia: https://support.microsoft.com/es-es/excel/create-load-or-edit-a-query-in-excel-power-query
---

## Qué aprenderás

A decidir qué consultas llegan a una hoja y cuáles trabajan sin que se vean.

## Para qué sirve

Tu libro ya tiene una hoja por consulta. Enero y febrero solo sirven para formar meses, y nadie las abre. Quien reciba el libro puede sumar las tres sin darse cuenta de que son los mismos pedidos.

## Idea intuitiva

Para la sopa haces antes un caldo. El caldo hace falta, pero no lo llevas a la mesa. A la mesa va la sopa.

```datos
tablas:
  - nombre: 'la comida'
    columnas: ['preparas', '¿va a la mesa?']
    filas: [['caldo', 'no, es para la sopa'], ['sopa', 'sí'], ['postre', 'sí']]
    resaltar: {filas: [1]}
descripcion: Preparas tres cosas. El caldo, resaltado, no va a la mesa, porque es para la sopa. La sopa y el postre sí van.
```

## Definición precisa

Una consulta puede dar su resultado en una hoja o quedarse solo con la conexión y los pasos. Lo eliges en el cuadro Importar datos:

- Tabla (Table) lleva las filas a una hoja. Es lo que ha hecho Cerrar y cargar hasta ahora.
- **Crear solo conexión** (Only Create Connection) no lleva nada a ninguna hoja. La consulta sigue en el panel, y otras pueden usarla.

Las otras dos opciones del cuadro hacen una tabla dinámica o un gráfico dinámico con el resultado.

A ese cuadro se llega por dos caminos:

- La primera vez que cargas: en el editor, la flecha de Cerrar y cargar ▾ > Cerrar y cargar en… (Close & Load To).
- Si ya está cargada: en el panel, clic derecho en la consulta > **Cargar en**… (Load To).

```interfaz
app: excel-editor-de-power-query
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar ▾'
  lista: ['Cerrar y cargar', 'Cerrar y cargar en…']
elegir: {cinta: 'Inicio', lista: 'Cerrar y cargar en…'}
vista:
  columnas: {order_id: entero, amount: entero}
  filas:
    - [101, 200]
    - [102, 300]
descripcion: El editor con el botón Cerrar y cargar abierto por su flecha. Tiene dos opciones, y está elegida la segunda, Cerrar y cargar en, la que pregunta dónde.
```

## Ejemplo [1] · Quitar dos hojas que nadie mira

1. En consultas.xlsx, en el panel de consultas, haz clic derecho en enero y elige Cargar en…:

```interfaz
app: excel-menu-contextual
resaltar: menu
valores:
  elemento: 'enero, en el panel de consultas'
  menu: ['Editar', 'Eliminar', 'Actualizar', 'Cargar en…', 'Duplicar', 'Referencia']
elegir: {menu: 'Cargar en…'}
descripcion: El menú que se abre con clic derecho en enero. Está elegido Cargar en, entre Actualizar y Duplicar.
```

2. Elige Crear solo conexión y pulsa Aceptar:

```interfaz
app: excel-importar-datos
resaltar: como
valores:
  como: ['○ Tabla', '○ Informe de tabla dinámica', '○ Gráfico dinámico', '◉ Crear solo conexión']
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Importar datos. De las cuatro opciones para ver los datos está elegida la última, Crear solo conexión.
```

3. Excel puede avisar de que se van a quitar los datos de la hoja. Es lo que quieres: acepta.
4. Haz lo mismo con febrero.
5. Las hojas enero y febrero se quedan vacías. Bórralas: clic derecho en la pestaña de cada una > Eliminar.

### Resultado

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.', 'completados · 6 filas cargadas.', 'clientes · 5 filas cargadas.', 'entregas · 8 filas cargadas.', 'enero · Solo conexión.', 'febrero · Solo conexión.', 'meses · 8 filas cargadas.', 'metas · 4 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel con las ocho consultas. enero y febrero dicen Solo conexión. pedidos sigue con 8 filas cargadas, completados con 6, clientes con 5, entregas con 8, meses con 8 y metas con 4.
```

meses sigue con sus 8 filas. Lee la consulta enero, no la hoja enero, y la consulta no se ha ido.

Guarda el libro.

## Comprueba

Imagina, sin tocar la hoja, que el pedido 101, de enero, pasa de 200 a 250 en tSales, y pulsas Datos > Actualizar todo. ¿Se verá el cambio en la hoja meses, si enero ya no está en ninguna hoja?

### Respuesta

Sí. meses pide sus filas a enero, enero a pedidos y pedidos a tSales. Que enero no tenga hoja no corta el camino. El total de meses pasa de 2100 a 2150.

## Error frecuente

Elegir Eliminar en lugar de Cargar en…, porque están en el mismo menú. Eliminar quita la consulta con todos sus pasos. Con enero, Excel puede negarse, porque meses la usa. Una que nadie usa se borra, y tendrías que hacerla de nuevo. Si solo te sobra la hoja, usa Cargar en… y Crear solo conexión.

## Nota

Si cambias de idea, repite los pasos y elige Tabla. Te preguntará si la quieres en una hoja nueva o en una que ya existe.

## Para recordar

Una hoja para cada resultado que alguien vaya a leer. El resto, a la cocina.

Antes de mandar el libro, abre el panel y pregunta por cada consulta: ¿quién mira esta hoja?

## Ejercicio

Una escuela tiene cinco consultas, todas cargadas en hojas. todos anexa los tres cursos y resumen cuenta los alumnos de cada curso.

```datos
tablas:
  - nombre: 'consultas'
    columnas: ['consulta', 'filas', 'quién la mira']
    filas: [['primero', 30, 'nadie'], ['segundo', 28, 'nadie'], ['tercero', 25, 'nadie'], ['todos', 83, 'secretaría'], ['resumen', 3, 'dirección']]
descripcion: Primero tiene 30 filas, segundo 28 y tercero 25, y nadie las mira. todos tiene 83 filas y la mira secretaría. resumen tiene 3 y la mira dirección.
```

1. ¿Cuáles dejas en «Crear solo conexión»?
2. ¿Cuántas filas hay en las hojas antes y después?
3. Entra un alumno nuevo en segundo y actualizas todo. ¿Qué cambia en las hojas que quedan?

### Solución

1. primero, segundo y tercero. Nadie abre esas hojas, y todos puede leer las consultas igual.
2. Antes, 30 + 28 + 25 + 83 + 3 = 169. Después, 83 + 3 = 86.
3. todos pasa a 84 filas. resumen sigue con 3, pero segundo dice 29.
