---
titulo: Columna condicional
orden: 45
busqueda: [conditional column, si entonces, clasificar filas, agregar cláusula, else if]
ensena: columna-condicional
terminos: [columna condicional, cláusula, cláusulas]
requiere: [analisis-de-datos/excel/power-query/columna-personalizada-y-condicional, analisis-de-datos/excel/funciones-logicas/if-anidado-e-ifs]
referencia: https://support.microsoft.com/es-es/excel/add-a-conditional-column-power-query
---

## Qué aprenderás

A clasificar cada fila con condiciones que eliges en un cuadro, sin escribir una fórmula.

## Para qué sirve

Los pedidos grandes se revisan a mano, los medianos salen el mismo día y los pequeños se juntan. Quieres que la consulta le ponga el tamaño a cada uno, también a los que lleguen mañana.

## Idea intuitiva

En un almacén hay tres cajas en fila: grande, mediano y pequeño. Tomas un pedido y preguntas en orden: ¿es de 300 o más? A la primera caja. Si no, ¿es de 200 o más? A la segunda. Si tampoco, a la tercera. En cuanto un pedido entra en una caja, dejas de preguntar.

```diagrama
tipo: flujo
nodos:
  - {id: a, rotulo: 'Un pedido de 200'}
  - {id: b, rotulo: '¿300 o más?'}
  - {id: c, rotulo: '¿200 o más?'}
  - {id: d, rotulo: 'mediano'}
flechas:
  - [a, b, 'llega']
  - [b, c, 'no']
  - [c, d, 'sí']
descripcion: Un pedido de 200 llega a la primera pregunta, si es de 300 o más. Como no lo es, pasa a la segunda, si es de 200 o más. Como sí lo es, queda como mediano.
```

## Definición precisa

Una **columna condicional** (conditional column) se rellena con condiciones que Excel prueba en orden, fila por fila. Cada condición con su resultado es una **cláusula** (clause):

- Una cláusula tiene una columna, una comparación, un valor y lo que se escribe si se cumple.
- Se queda con la primera cláusula que se cumple. Las siguientes ya no se miran.
- Si no se cumple ninguna, escribe lo que pongas en De lo contrario (Else).

Es lo mismo que hace IFS en la hoja, pero en una consulta.

## Ejemplo [1] · Poner tamaño a los pedidos

1. En consultas.xlsx, haz doble clic en pedidos. En el editor, pulsa Agregar columna > Columna condicional (Conditional Column).
2. Arriba, en el nombre de la columna nueva (New column name), escribe tamaño.
3. En la primera línea elige amount y la comparación «es mayor o igual que». En el valor (Value) escribe 300, y en la salida (Output), grande.
4. Pulsa Agregar cláusula (Add Clause). En la segunda línea pon lo mismo con 200 y mediano.
5. En De lo contrario, escribe pequeño y pulsa Aceptar:

```interfaz
app: excel-columna-condicional
resaltar: [clausula-1, clausula-2, de-lo-contrario]
valores:
  nombre: 'tamaño'
  clausula-1: ['amount', 'es mayor o igual que', '300', 'entonces grande']
  clausula-2: ['amount', 'es mayor o igual que', '200', 'entonces mediano']
  agregar-clausula: 'Agregar cláusula'
  de-lo-contrario: 'pequeño'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Agregar columna condicional, con el nombre tamaño. La primera cláusula dice que si amount es mayor o igual que 300, entonces grande. La segunda, que si es mayor o igual que 200, entonces mediano. De lo contrario, pequeño.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: vista-previa
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'pedidos'
  pasos: ['Origen', 'Tipo cambiado', 'Columna condicional agregada']
  estado: '10 columnas, 8 filas'
elegir: {cinta: 'Agregar columna', pasos: 'Columna condicional agregada'}
vista:
  columnas: {order_id: entero, amount: entero, 'tamaño': cualquiera}
  filas:
    - [101, 200, 'mediano']
    - [102, 300, 'grande']
    - [103, 600, 'grande']
    - [104, 300, 'grande']
    - [105, 100, 'pequeño']
    - [106, 200, 'mediano']
    - [107, 300, 'grande']
    - [108, 100, 'pequeño']
  elegir: 'tamaño'
descripcion: El editor con order_id, amount y la columna nueva tamaño. 101 con 200 es mediano, 102 con 300 grande, 103 con 600 grande, 104 con 300 grande, 105 con 100 pequeño, 106 con 200 mediano, 107 con 300 grande y 108 con 100 pequeño.
```

Hay 4 grandes, 2 medianos y 2 pequeños. El 103, de 600, cumple las dos condiciones y quedó en grande, porque esa cláusula va primero.

Si fueras a cargarla, antes cambiarías su tipo a Texto. Esta vez, cierra el editor con la X y descarta los cambios.

## Comprueba

Pones las cláusulas al revés: primero 200 y mediano, después 300 y grande. ¿Qué tamaño le toca al pedido 103, de 600? ¿Cuántos grandes hay?

### Respuesta

Mediano. 600 es mayor que 200, así que se queda en la primera cláusula. No hay ningún grande: todo lo que llega a 300 ya había entrado antes como mediano.

## Error frecuente

Elegir «es mayor que» cuando querías incluir el número. Con «es mayor que 300», los pedidos 102, 104 y 107, que son justo de 300, pasan a mediano y solo queda un grande. Prueba siempre con un valor que caiga justo en el límite.

## Para recordar

De la condición más exigente a la menos.

Cuando un resultado te extrañe, recorre las cláusulas con el dedo y párate en la primera que se cumpla.

## Ejercicio

Un museo cobra según la edad. De 65 años o más, reducida. De 18 a 64, general. Los menores de 18, gratis. Hoy llegan personas de 70, 18, 17, 65 y 40 años.

1. Escribe las dos cláusulas en orden y lo que va en De lo contrario.
2. ¿Qué tarifa le toca a cada persona?

### Solución

1. Si edad es mayor o igual que 65, reducida. Si edad es mayor o igual que 18, general. De lo contrario, gratis.
2. 70, reducida. 18, general. 17, gratis. 65, reducida. 40, general. En la segunda cláusula no hace falta decir «hasta 64»: quien tiene 65 o más ya se quedó en la primera.
