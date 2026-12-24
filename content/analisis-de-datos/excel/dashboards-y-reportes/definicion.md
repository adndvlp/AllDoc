---
titulo: Dashboards y reportes
orden: 10
busqueda: [dashboard, reporte, KPI, tablero, cuadro de mando, panel de control]
ensena: dashboard
terminos: [dashboard, dashboards, tablero, tableros, reporte, reportes]
requiere: [analisis-de-datos/excel/metricas-de-negocio/definicion, analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio, analisis-de-datos/excel/agregaciones-condicionales/sumif, analisis-de-datos/excel/agregaciones-condicionales/countif]
referencia: https://support.microsoft.com/es-es/excel/create-and-share-a-dashboard-with-excel-and-microsoft-groups
---

## Qué aprenderás

A juntar en una sola hoja los números que responden una pregunta que te hacen a menudo.

## Para qué sirve

Cada lunes te preguntan cómo van las ventas. Buscas lo vendido en una hoja, el número de pedidos en otra y el ticket promedio en una tercera. El lunes siguiente, otra vez lo mismo. Si los tres números estuvieran juntos y siempre en el mismo sitio, bastaría con abrir el libro.

## Idea intuitiva

Al manejar un auto miras el tablero un segundo: la velocidad, la gasolina y poco más. No puedes pararte a leer. En el taller te dan otra cosa: una hoja con cada pieza y su precio, para leerla con calma.

Una panadería puede tener su propio tablero:

```interfaz
app: excel-tablero
resaltar: tarjeta-1
valores:
  titulo: 'Panadería, esta semana'
  tarjeta-1: ['Vendido', '2000']
  tarjeta-2: ['Clientes', '400']
  tarjeta-3: ['Por cliente', '5']
grafica:
  tipo: columnas
  titulo: 'Vendido cada día'
  categorias: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
  series: {vendido: [250, 300, 300, 350, 400, 400]}
  descripcion: Seis columnas, de lunes a sábado. Lunes 250, martes 300, miércoles 300, jueves 350, viernes 400 y sábado 400.
descripcion: 'El tablero de una panadería. Arriba, tres cifras en grande: vendido 2000, clientes 400 y por cliente 5. Debajo, un gráfico con lo vendido cada día, que crece de 250 el lunes a 400 el viernes y el sábado.'
```

De un vistazo sabes cuánto se vendió y qué días se vende más. Los recibos de esos 400 clientes, uno por uno, están en otra parte.

## Definición precisa

- Un **dashboard**, o tablero, es una hoja que reúne a la vista las métricas y los gráficos que responden una pregunta. Se mira a menudo y en poco tiempo.
- Un **reporte** da el detalle: las filas, los casos y las explicaciones. Se lee con calma.

Excel no tiene un botón que cree dashboards. Se hacen con lo que ya conoces: celdas, fórmulas y gráficos. Por eso se empieza con cuatro decisiones:

- La pregunta que responde.
- Las métricas. Con tres o cuatro suele bastar.
- El periodo, es decir, de qué fecha a qué fecha.
- Qué datos entran y cuáles no.

## Ejemplo [1] · Resumen comercial

1. Antes de abrir Excel, decide. Para este tablero:

```datos
tablas:
  - nombre: 'las cuatro decisiones'
    columnas: ['decisión', 'respuesta']
    filas: [['pregunta', '¿cómo van las ventas?'], ['métricas', 'vendido, pedidos, ticket'], ['periodo', 'enero y febrero'], ['datos', 'pedidos completados']]
descripcion: Las cuatro decisiones. La pregunta es cómo van las ventas. Las métricas son lo vendido, los pedidos y el ticket promedio. El periodo es enero y febrero. Los datos son los pedidos completados.
```

2. Abre ventas.xlsx y pulsa Archivo > Guardar como (Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige Documentos. Escribe el nombre tablero y pulsa Guardar:

```interfaz
app: excel-guardar-como
resaltar: [nombre-de-archivo]
valores:
  carpeta: 'Documentos'
  nombre-de-archivo: 'tablero'
  tipo: 'Libro de Excel (*.xlsx)'
  botones: ['Guardar', 'Cancelar']
descripcion: El cuadro Guardar como. La carpeta es Documentos y el nombre de archivo, resaltado, es tablero. El tipo es Libro de Excel (*.xlsx).
```

La barra de título dice ahora tablero.xlsx: ya estás en la copia. En este grupo trabajarás siempre en tablero.xlsx, que es una copia. ventas.xlsx se queda como está.

Si en las pestañas ves la hoja Resumen, de la ficha «Tablas dinámicas», aquí no la necesitas. Haz clic en su pestaña con el botón derecho del ratón y elige Eliminar (Delete):

```interfaz
app: excel-menu-contextual
resaltar: menu
valores:
  elemento: 'la pestaña Resumen'
  menu: ['Insertar…', 'Eliminar', 'Cambiar nombre', 'Mover o copiar…']
elegir: {menu: 'Eliminar'}
descripcion: El menú que se abre al hacer clic derecho en la pestaña Resumen, recortado en esta figura. Está elegida la opción Eliminar.
```

Si Excel pregunta, confirma. En ventas.xlsx la hoja sigue estando.

3. Pulsa el botón + (Nueva hoja, New Sheet), a la derecha de las pestañas. Haz doble clic en la pestaña nueva, escribe Tablero y pulsa Entrar. Después arrastra esa pestaña hacia la izquierda, hasta que sea la primera.
4. En A1 escribe el título: Ventas. En la fila 4 van los nombres de las métricas: Vendido en A4, Pedidos en B4 y Ticket promedio en C4. Las filas 2 y 3 quedan vacías; las usarás más adelante.
5. Las cifras salen de la hoja de ventas (Sales), donde está la tabla tSales. Mira dos de sus columnas, el estado (status) y el importe (amount). Los pedidos completados dicen completed. Todos los pedidos de la tabla son de enero y febrero, así que las fórmulas no tienen que mirar la fecha:

```datos
tablas:
  - nombre: 'tabla tSales, hoja Sales'
    columnas: ['order_id', 'status', 'amount']
    filas: [[101, 'completed', 200], [102, 'completed', 300], [103, 'cancelled', 600], [104, 'completed', 300], [105, 'completed', 100], [106, 'completed', 200], [107, 'pending', 300], [108, 'completed', 100]]
    resaltar: {filas: [1, 2, 4, 5, 6, 8]}
descripcion: Los ocho pedidos con su número (order_id), su estado y su importe. Están resaltados los seis completados, con importes 200, 300, 300, 100, 200 y 100. El 103 está cancelado, de 600, y el 107, pendiente, de 300.
```

6. Vuelve a Tablero. Debajo de cada nombre, en la fila 5, escribe su fórmula y pulsa Entrar. SUMIF (SUMAR.SI) suma los importes completados. COUNTIF (CONTAR.SI) cuenta esos pedidos. La tercera fórmula divide lo primero entre lo segundo:

- En A5, `=SUMIF(tSales[status],"completed",tSales[amount])`
- En B5, `=COUNTIF(tSales[status],"completed")`
- En C5, `=A5/B5`

Al acabar, vuelve a hacer clic en C5 para ver su fórmula en la barra.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: tablero.xlsx - Excel
  barra-de-formulas: '=A5/B5'
  pestanas: ['Tablero', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Ventas', '', '']
    - ['', '', '']
    - ['', '', '']
    - ['Vendido', 'Pedidos', 'Ticket promedio']
    - ['1200', '6', '200']
  desde: A1
  pestana: Tablero
  mostrar: A1:C5
  seleccionar: C5
descripcion: 'La hoja Tablero, la primera del libro. A1 dice Ventas. En la fila 4 están los nombres Vendido, Pedidos y Ticket promedio. En la fila 5, sus valores: 1200, 6 y 200. C5 está seleccionada y su fórmula es =A5/B5.'
```

Se vendió 1200 en 6 pedidos: 200 por pedido, de media. Las tres cifras hablan de los mismos pedidos.

Los ocho pedidos, uno por uno, siguen en la hoja Sales. Ese es el detalle. La meta y el gráfico los añadirás más adelante, en este mismo grupo de fichas.

Guarda el libro (Archivo > Guardar). Hazlo también al acabar cada ficha de este grupo.

## Comprueba

Quien pregunta mira tu tablero un minuto cada lunes. ¿Cuáles de estas tres cosas pondrías en él y cuáles dejarías para un reporte?

- La lista de los seis pedidos, con su cliente.
- Cuánto falta para llegar a la meta del mes.
- Por qué se canceló un pedido.

### Respuesta

En el tablero, solo cuánto falta para la meta. Es un número y ayuda a responder cómo van las ventas. La lista y el motivo de la cancelación son detalle: van en un reporte, para quien quiera saber más.

## Error frecuente

Juntar cifras que cuentan cosas distintas. En B5 escribes `=COUNTA(tSales[order_id])` y sale 8. El ticket promedio baja a 150. Tu tablero dice que 8 pedidos trajeron 1200, y no es verdad: los trajeron 6.

La causa: COUNTA (CONTARA) cuenta también el pedido cancelado y el pendiente, y la suma los deja fuera. Vuelve a la decisión «datos: pedidos completados» y comprueba que todas las cifras la cumplen.

## Para recordar

¿Dudas de si una cifra hace falta? Quítala una semana. Si nadie pregunta por ella, sobraba.

## Ejercicio

Das clases de yoga tres días por semana, con 15 lugares cada día. Cada domingo, quien te alquila el local te pregunta si las clases se llenan. Esta fue la semana:

```datos
tablas:
  - nombre: 'clases de la semana'
    columnas: ['día', 'alumnos', 'lugares']
    filas: [['lunes', 12, 15], ['miércoles', 15, 15], ['viernes', 9, 15]]
descripcion: Tres clases de 15 lugares. El lunes vinieron 12 alumnos, el miércoles 15 y el viernes 9.
```

1. Escribe la pregunta, el periodo y tres métricas para tu tablero.
2. Calcula esas métricas.
3. Di una cosa que dejarías para el reporte.

### Solución

Hay varias respuestas buenas. Esta es una:

- Pregunta: ¿se llenan las clases? Periodo: esta semana.
- Métricas: 36 alumnos (12 + 15 + 9), 45 lugares (3 × 15) y 80 % de lugares ocupados (36 ÷ 45 = 0.8).
- Para el reporte: los nombres de quienes vinieron cada día.
