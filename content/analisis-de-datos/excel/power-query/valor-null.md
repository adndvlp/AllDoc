---
titulo: Valor null
orden: 48
busqueda: ['null', replace null, reemplazar los valores, replace values, celda vacía en una consulta, sin dato]
ensena: valor-null
terminos: [valor null]
requiere: [analisis-de-datos/excel/power-query/columna-personalizada-y-condicional, analisis-de-datos/excel/nulos-tipos-y-errores/definicion]
referencia: https://learn.microsoft.com/es-es/powerquery-m/m-spec-values
---

## Qué aprenderás

A reconocer un dato que falta en el editor y a decidir qué hacer con él.

## Para qué sirve

Vas a mandar la lista de clientes a quien hace los envíos. Leo no tiene país. Una celda vacía puede parecer un descuido tuyo. Prefieres que diga «sin país».

## Idea intuitiva

En un restaurante pides sopa, pan y pescado. La sopa vale 5, el pan es gratis y la carta no dice el precio del pescado. ¿Cuánto vas a pagar? No se sabe. Gratis y «no lo dice» no son lo mismo.

```datos
tablas:
  - nombre: 'la cuenta'
    columnas: ['plato', 'precio']
    filas: [['sopa', '5'], ['pan', '0'], ['pescado', 'no lo dice'], ['total', 'no se sabe']]
    resaltar: {filas: [3, 4]}
descripcion: La sopa vale 5 y el pan 0. La carta no dice el precio del pescado, así que el total no se sabe. Esas dos filas están resaltadas.
```

## Definición precisa

**null** (nulo) es la palabra con la que el editor marca un dato que falta. Se ve en cursiva. Una celda vacía de la hoja llega al editor como null, y un null que cargas llega a la hoja como una celda vacía.

No es 0 ni un espacio, y se contagia en las cuentas:

```datos
tablas:
  - nombre: '5 más un dato que falta'
    columnas: ['dónde', 'resultado']
    filas: [['hoja, celda vacía', '5'], ['editor, null', 'null']]
    resaltar: {filas: [2]}
descripcion: En la hoja, 5 más una celda vacía da 5. En el editor, 5 más null da null.
```

Para poner otra cosa en su lugar se usa Reemplazar los valores (Replace Values). Busca un valor en la columna y escribe otro.

## Ejemplo [1] · Marcar los clientes sin país

1. En consultas.xlsx, en la hoja Customers (clientes), haz clic en A2 y pulsa Datos > De una tabla o rango.
2. En Nombre, escribe clientes y pulsa Entrar.
3. Haz clic derecho en el encabezado country (país) y elige Reemplazar los valores:

```interfaz
app: excel-editor-de-power-query
resaltar: [vista-previa, menu]
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  boton: 'Cerrar y cargar'
  menu: ['Quitar', 'Cambiar tipo ▸', 'Reemplazar los valores…']
  nombre: 'clientes'
  pasos: ['Origen', 'Tipo cambiado']
elegir: {cinta: 'Inicio', menu: 'Reemplazar los valores…'}
vista:
  columnas: {customer_id: texto, name: texto, country: texto}
  filas:
    - ['C1', 'Ana', 'Mexico']
    - ['C2', 'Luis', 'Mexico']
    - ['C3', 'Marta', 'Spain']
    - ['C4', 'Leo', null]
    - ['C5', 'Eva', 'Mexico']
  elegir: 'country'
descripcion: El editor con la consulta clientes. Las columnas son customer_id, name y country. En la fila de Leo, country dice null en cursiva. Está abierto el menú de country, resaltado, con Reemplazar los valores elegido.
```

4. En Valor que buscar (Value To Find) escribe null, en minúsculas y sin comillas. En Reemplazar con (Replace With) escribe sin país. Pulsa Aceptar:

```interfaz
app: excel-reemplazar-valores
resaltar: [valor-que-buscar, reemplazar-con]
valores:
  valor-que-buscar: 'null'
  reemplazar-con: 'sin país'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Reemplazar los valores. El valor que buscar es null y se reemplaza con sin país. Los dos campos están resaltados.
```

5. En Inicio, pulsa Cerrar y cargar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: consultas.xlsx - Excel
  barra-de-formulas: 'sin país'
  pestanas: ['pedidos', 'completados', 'clientes', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['customer_id', 'name', 'country']
    - ['C1', 'Ana', 'Mexico']
    - ['C2', 'Luis', 'Mexico']
    - ['C3', 'Marta', 'Spain']
    - ['C4', 'Leo', 'sin país']
    - ['C5', 'Eva', 'Mexico']
  pestana: clientes
  mostrar: A1:C6
  seleccionar: C5
  tabla: A1:C6
descripcion: La hoja nueva clientes. Ana, Luis y Eva tienen Mexico, Marta tiene Spain y Leo, en la fila 5, sin país.
```

```interfaz
app: excel-consultas-y-conexiones
resaltar: lista
valores:
  pestanas-del-panel: ['Consultas', 'Conexiones']
  lista: ['pedidos · 8 filas cargadas.', 'completados · 6 filas cargadas.', 'clientes · 5 filas cargadas.']
elegir: {pestanas-del-panel: 'Consultas'}
descripcion: El panel con tres consultas. pedidos tiene 8 filas cargadas, completados 6 y clientes 5.
```

En Customers, la celda de Leo sigue vacía. Solo cambia la copia que hace la consulta. Para enviarla, pégala como valores en un libro nuevo, igual que la lista de completados.

## Comprueba

Una consulta tiene dos pedidos, y a uno le falta el envío:

```datos
tablas:
  - nombre: 'pedidos con envío'
    columnas: ['precio', 'envío']
    filas: [['100', '20'], ['50', 'null']]
    resaltar: {filas: [2]}
descripcion: El primer pedido tiene precio 100 y envío 20. El segundo, resaltado, tiene precio 50 y envío null.
```

Añades una columna personalizada con `=[precio]+[envío]`. ¿Qué sale en cada fila?

### Respuesta

120 y null. Si en esta tienda «sin dato» quiere decir envío gratis, reemplaza null por 0 en la columna envío antes de sumar. Entonces la segunda fila da 50.

## Error frecuente

Reemplazar null por 0 cuando el dato existe y nadie lo apuntó. Cargas las temperaturas de tres días y sacas el promedio en la hoja. El promedio de Excel se salta las celdas vacías, pero no los ceros:

```datos
tablas:
  - nombre: 'promedio de los tres días'
    columnas: ['qué haces', 'cuenta', 'promedio']
    filas: [['dejar null', '42 entre 2', '21'], ['poner 0', '42 entre 3', '14']]
    resaltar: {filas: [2]}
descripcion: Las temperaturas son 20 el lunes, sin dato el martes y 22 el miércoles. Si dejas null, el promedio es 42 entre 2, 21. Si pones 0, es 42 entre 3, 14.
```

Nadie midió 0 grados el martes. Pon 0 solo cuando la falta signifique cero.

## Para recordar

Ante un null, pregunta: ¿no hay, o no se sabe?

Si un total sale vacío, busca qué dato faltaba en la suma.

## Ejercicio

Tres personas apuntan sus horas en una hoja y tú pagas 10 por hora. Así llegan al editor:

```datos
tablas:
  - nombre: 'turnos'
    columnas: ['nombre', 'horas']
    filas: [['Ana', '4'], ['Luis', 'null'], ['Marta', '6']]
descripcion: Ana tiene 4 horas, Luis null y Marta 6.
```

En la consulta añades la columna pago con `=[horas]*10`.

1. ¿Qué sale en cada fila?
2. ¿Qué verás en la celda de pago de Luis cuando cargues?
3. Luis dice que trabajó, pero olvidó apuntarlo. ¿Reemplazas su null por 0?

### Solución

1. Ana, 40. Luis, null. Marta, 60.
2. Una celda vacía.
3. No. Con 0 su pago sería 0, y parecería que no trabajó. Deja el null y pídele el dato. Cuando escriba sus horas en la hoja y actualices, el pago saldrá solo.
