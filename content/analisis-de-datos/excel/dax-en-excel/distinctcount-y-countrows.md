---
titulo: DISTINCTCOUNT
orden: 50
busqueda: [clientes únicos, count rows, contar sin repetir en DAX, distinct count, compradores]
ensena: distinctcount
terminos: [DISTINCTCOUNT]
requiere: [analisis-de-datos/excel/dax-en-excel/countrows, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto]
referencia: https://learn.microsoft.com/es-es/dax/distinctcount-function-dax
---

## Qué aprenderás

A escribir una medida que cuenta cuántos valores diferentes hay en una columna.

## Para qué sirve

En la tienda (Store) se hicieron tres pedidos. ¿De cuántas personas son? Recuento distinto lo cuenta en el resumen, pero solo sirve para verlo. Si quieres dividir los pedidos entre los compradores, necesitas ese número dentro de una fórmula.

## Idea intuitiva

DISTINCTCOUNT recorre una columna y cuenta cada valor una sola vez, por mucho que se repita.

Una cafetería apunta la tarjeta de cliente en cada café. Hay cinco cafés, pero solo tres tarjetas.

```datos
tablas:
  - nombre: 'cafés de hoy'
    columnas: ['café', 'tarjeta']
    filas: [[1, 'T7'], [2, 'T3'], [3, 'T7'], [4, 'T9'], [5, 'T7']]
  - nombre: 'dos preguntas'
    columnas: ['pregunta', 'respuesta']
    filas: [['¿cuántos cafés?', 5], ['¿cuántas tarjetas?', 3]]
    resaltar: {filas: [2]}
descripcion: Cinco cafés con las tarjetas T7, T3, T7, T9 y T7. Son 5 cafés y 3 tarjetas distintas. La segunda respuesta está resaltada.
```

## Definición precisa

**DISTINCTCOUNT** da el número de valores diferentes de una columna. Su argumento es una columna:

```dax
DISTINCTCOUNT(tabla[columna])
```

- Mira solo las filas que deja el contexto de filtro.
- Si hay celdas vacías, el vacío cuenta como un valor más.
- Hace la misma cuenta que Recuento distinto. La diferencia es que esta la escribes tú, y así puedes usarla con comodidad dentro de otras medidas.

## Ejemplo [1] · Contar pedidos y clientes

1. En modelo.xlsx, crea esta medida en la tabla tSales (ventas), como en la ficha «Medida de DAX». customer_id es el código del cliente:

```dax
Compradores := DISTINCTCOUNT(tSales[customer_id])
```

2. En la hoja Canales, haz clic en la tabla dinámica. En el panel, quita la marca de Importe total y deja marcadas channel (canal), Pedidos y Compradores:

```interfaz
app: excel-campos-de-tabla-dinamica
resaltar: [filas, valores]
valores:
  pestanas-del-panel: ['Activo', 'Todos']
  campos: ['▸ tCalendar', '▸ tCustomers', '▸ tProducts', '▾ tSales', '☑ channel', '☐ fx Importe total', '☑ fx Pedidos', '☑ fx Compradores']
  filas: 'channel'
  valores: ['Pedidos', 'Compradores']
elegir: {pestanas-del-panel: 'Todos'}
descripcion: El panel Campos de tabla dinámica. En tSales están marcados channel, Pedidos y Compradores. Importe total no está marcada. Abajo, Filas tiene channel y Valores, Pedidos y Compradores.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '2'
  pestanas: ['Canales', 'Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Pedidos', 'Compradores']
    - ['Online', '5', '2']
    - ['Store', '3', '2']
    - ['Total general', '8', '4']
  desde: A3
  pestana: Canales
  mostrar: A3:C6
  seleccionar: C4
  dinamica: A3:C6
descripcion: La hoja Canales. Online, 5 pedidos y 2 compradores. Store, 3 y 2. Total general, 8 y 4.
```

```datos
tablas:
  - nombre: 'pedidos de Online'
    columnas: ['order_id', 'customer_id']
    filas: [[101, 'C1'], [103, 'C1'], [104, 'C3'], [106, 'C1'], [108, 'C3']]
  - nombre: 'pedidos de Store'
    columnas: ['order_id', 'customer_id']
    filas: [[102, 'C2'], [105, 'C2'], [107, 'C4']]
descripcion: Pedidos de Online. 101 de C1, 103 de C1, 104 de C3, 106 de C1 y 108 de C3. Pedidos de Store. 102 de C2, 105 de C2 y 107 de C4.
```

- Los cinco pedidos de Online son de dos personas, C1 y C3.
- Los tres de Store son de otras dos, C2 y C4.

Aquí 2 y 2 suman 4 porque nadie compró en los dos canales. No siempre pasa. Con month (mes), de tCalendar, en Filas, el resumen sería este:

```datos
tablas:
  - nombre: 'por mes'
    columnas: ['mes', 'Pedidos', 'Compradores']
    filas: [[1, 3, 2], [2, 5, 4], ['total', 8, 4]]
    resaltar: {filas: [3]}
descripcion: En enero, 3 pedidos y 2 compradores. En febrero, 5 y 4. En el total, 8 pedidos y 4 compradores. La fila del total está resaltada.
```

2 y 4 no suman 4. Los dos compradores de enero volvieron en febrero, y en el total cada uno cuenta una vez.

Guarda el libro.

## Comprueba

Quieres saber cuántos pedidos hace de media cada comprador:

```datos
tablas:
  - nombre: 'la medida que quieres'
    columnas: ['nombre', 'qué da']
    filas: [['Frecuencia', 'pedidos por comprador']]
descripcion: La medida se llama Frecuencia y da los pedidos por comprador.
```

¿Con qué fórmula? ¿Qué da en cada canal y en el total?

### Respuesta

```dax
Frecuencia := [Pedidos] / [Compradores]
```

Online, 2.5: 5 entre 2. Store, 1.5: 3 entre 2. Total, 2: 8 entre 4.

## Error frecuente

Usar COUNT. En la hoja, esa función solo cuenta números. En DAX cuenta también los textos, y no quita los repetidos:

```dax
Compradores := COUNT(tSales[customer_id])
```

```datos
tablas:
  - nombre: 'COUNT no quita repetidos'
    columnas: ['canal', 'COUNT', 'DISTINCTCOUNT']
    filas: [['Online', 5, 2], ['Store', 3, 2], ['total', 8, 4]]
    resaltar: {columnas: [COUNT]}
descripcion: COUNT da 5 en Online, 3 en Store y 8 en el total. DISTINCTCOUNT da 2, 2 y 4. La columna COUNT está resaltada.
```

Los números de COUNT son los de los pedidos. Si tu cuenta de clientes sale igual que la de pedidos, desconfía.

## Para recordar

«¿Cuántas veces pasó?» se contesta contando filas. «¿A cuántas personas les pasó?», contando valores distintos.

## Ejercicio

Un museo apunta cada visita en la tabla tVisitas de su modelo:

```datos
tablas:
  - nombre: 'tVisitas'
    columnas: ['mes', 'pase']
    filas: [['mayo', 'A1'], ['mayo', 'B2'], ['mayo', 'A1'], ['junio', 'A1'], ['junio', 'C3']]
descripcion: Cinco visitas. En mayo, los pases A1, B2 y A1. En junio, A1 y C3.
```

1. Escribe dos medidas: una cuenta las visitas y la otra, los pases diferentes.
2. ¿Qué da cada una en mayo, en junio y en el total?
3. ¿Por qué los pases de mayo y junio no suman el total?

### Solución

1. Las dos medidas:

```dax
Visitas := COUNTROWS(tVisitas)
Pases := DISTINCTCOUNT(tVisitas[pase])
```

2. Visitas: mayo 3, junio 2, total 5. Pases: mayo 2, junio 2, total 3.
3. Porque el pase A1 se usó los dos meses. En el total cuenta una sola vez: A1, B2 y C3.
