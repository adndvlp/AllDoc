---
titulo: Quitar otras columnas
orden: 35
busqueda: [remove other columns, choose columns, elegir columnas, seleccionar columnas, quitar columnas]
ensena: quitar-otras-columnas
terminos: [Quitar otras columnas]
requiere: [analisis-de-datos/excel/power-query/filtrar-y-seleccionar-columnas]
referencia: https://support.microsoft.com/es-es/excel/remove-columns-power-query
---

## Qué aprenderás

A quedarte con unas pocas columnas y con ninguna más, tampoco las que lleguen mañana.

## Para qué sirve

La lista de completados tiene nueve columnas y solo necesitas tres. Quitar las otras seis una por una es lento. Y si mañana alguien añade una columna con notas internas, saldrá en tu lista.

## Idea intuitiva

Vas de viaje y le dejas a alguien una nota para hacer tu maleta. Puedes escribir lo que no debe meter o lo que sí. Si en el armario aparece un abrigo nuevo, con la primera nota acaba en la maleta. Con la segunda, no.

```datos
tablas:
  - nombre: 'nota: no metas botas'
    columnas: ['en el armario', '¿va?']
    filas: [['camisa', 'sí'], ['botas', 'no'], ['abrigo nuevo', 'sí']]
    resaltar: {filas: [3]}
  - nombre: 'nota: mete solo camisa'
    columnas: ['en el armario', '¿va?']
    filas: [['camisa', 'sí'], ['botas', 'no'], ['abrigo nuevo', 'no']]
    resaltar: {filas: [3]}
descripcion: Con la nota que dice no metas botas, el abrigo nuevo va en la maleta. Con la nota que dice mete solo camisa, el abrigo nuevo se queda. Las dos filas del abrigo están resaltadas.
```

## Definición precisa

El editor tiene dos órdenes parecidas. Primero eliges columnas y después una de ellas:

- Quitar columnas (Remove Columns) quita las elegidas. El paso guarda los nombres de las que quitas.
- **Quitar otras columnas** (Remove Other Columns) quita todas menos las elegidas. El paso guarda los nombres de las que se quedan.

Hoy el resultado puede ser el mismo. La diferencia aparece cuando el origen gana una columna: con la primera entra y con la segunda no.

## Ejemplo [1] · Dejar tres columnas

1. En consultas.xlsx, haz doble clic en completados, en el panel de consultas.
2. Haz clic en el encabezado order_id (número de pedido). Mantén pulsada la tecla Ctrl (Comando en Mac) y haz clic en customer_id (código de cliente) y en amount (importe). Las tres quedan elegidas.
3. Suelta la tecla. Haz clic derecho en amount y elige Quitar otras columnas:

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, menu]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  menu: ['Copiar', 'Quitar', 'Quitar otras columnas', 'Duplicar columna']
  nombre: 'completados'
  pasos: ['Origen', 'Tipo cambiado', 'Filas filtradas']
elegir: {cinta: 'Inicio', menu: 'Quitar otras columnas'}
vista:
  columnas: {order_id: entero, customer_id: texto, amount: entero}
  filas:
    - [101, 'C1', 200]
    - [102, 'C2', 300]
    - [104, 'C3', 300]
  elegir: ['order_id', 'customer_id', 'amount']
descripcion: El editor con completados. Se ven order_id, customer_id y amount, las tres elegidas, y el menú de la columna, resaltado, con Quitar otras columnas elegido.
```

La figura muestra solo esas tres columnas y los tres primeros pedidos.

4. En Inicio, pulsa Cerrar y cargar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: '200'
  pestanas: ['pedidos', 'completados', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['order_id', 'customer_id', 'amount']
    - ['101', 'C1', '200']
    - ['102', 'C2', '300']
    - ['104', 'C3', '300']
    - ['105', 'C2', '100']
    - ['106', 'C1', '200']
    - ['108', 'C3', '100']
  pestana: completados
  mostrar: A1:C7
  seleccionar: C2
  tabla: A1:C7
descripcion: La hoja completados con tres columnas, order_id, customer_id y amount, y seis pedidos. 101 C1 200, 102 C2 300, 104 C3 300, 105 C2 100, 106 C1 200 y 108 C3 100.
```

Quedan 6 filas y 3 columnas. El filtro por status sigue funcionando aunque status ya no se vea. Los pasos van en orden: primero se filtra y después se quitan columnas.

Ya tienes la lista de pedidos completados para enviarla. No envíes consultas.xlsx, porque su hoja Sales lleva los ocho pedidos. Selecciona A1:C7 en la hoja completados, copia, abre un libro nuevo y usa Pegado especial > Valores. Ese libro solo lleva la lista.

## Comprueba

Imagina, sin tocar la hoja, que tSales gana una columna notes (notas) y pulsas Actualizar todo. ¿Aparece en la hoja completados? ¿Y en la hoja pedidos, cuya consulta no quita ninguna columna?

### Respuesta

En completados no: su último paso solo deja pasar tres nombres. En pedidos sí, y la hoja pasa a tener 10 columnas.

## Error frecuente

Quitar status antes de filtrar por status. Al llegar al filtro, esa columna ya no existe y no hay flecha que pulsar. Filtra primero y quita columnas al final. Si ya lo hiciste al revés, borra el paso que las quita y vuelve a empezar desde ahí.

## Nota

Elegir columnas (Choose Columns), en la pestaña Inicio, es más cómodo cuando hay muchas. Muestra la lista con una casilla por columna, y también guarda los nombres que se quedan.

## Para recordar

Di lo que quieres, no lo que sobra.

Menos columnas, menos cosas que revisar y menos que se escape.

## Ejercicio

Una lista de alumnos tiene cinco columnas: nombre, teléfono, correo, ciudad y edad. Para mandar un aviso necesitas nombre y correo.

1. ¿Cuántas columnas tienes que elegir si usas Quitar columnas? ¿Y si usas Quitar otras columnas?
2. En enero la lista gana la columna alergias. ¿Cuántas columnas carga cada una de las dos consultas después de actualizar?
3. ¿Cuál de las dos prefieres para el aviso?

### Solución

1. Tres con la primera: teléfono, ciudad y edad. Dos con la segunda: nombre y correo.
2. La primera carga 3: nombre, correo y alergias. La segunda sigue en 2.
3. Quitar otras columnas. Un dato privado como las alergias no debe salir en un aviso solo porque alguien lo añadió a la lista.
