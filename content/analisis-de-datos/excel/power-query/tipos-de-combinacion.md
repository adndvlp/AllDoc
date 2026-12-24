---
titulo: Tipos de combinación
orden: 75
busqueda: [join kind, inner join, left join, anti join, full outer, interna, anti izquierda, clientes sin pedidos]
ensena: tipos-de-combinacion
terminos: [tipos de combinación]
requiere: [analisis-de-datos/excel/power-query/merge]
referencia: https://learn.microsoft.com/es-es/power-query/merge-queries-overview
---

## Qué aprenderás

A elegir qué filas quedan al unir dos consultas: todas, las que tienen pareja o las que no.

## Para qué sirve

Quieres escribir a los clientes que todavía no han comprado. No están en la lista de pedidos, y justo por eso cuesta encontrarlos.

## Idea intuitiva

Tienes la lista de invitados y la de quienes llegaron. Según lo que quieras saber, te quedas con unas personas o con otras:

```datos
tablas:
  - nombre: 'invitados'
    columnas: ['nombre']
    filas: [['Ana'], ['Luis'], ['Eva']]
  - nombre: 'llegaron'
    columnas: ['nombre']
    filas: [['Ana'], ['Luis'], ['Leo']]
  - nombre: 'lo que quieres saber'
    columnas: ['quién', 'respuesta']
    filas: [['invitado, y vino', 'Ana, Luis'], ['invitado, y no vino', 'Eva'], ['vino sin invitación', 'Leo']]
descripcion: 'Los invitados son Ana, Luis y Eva. Llegaron Ana, Luis y Leo. Invitados que vinieron: Ana y Luis. Invitada que no vino: Eva. Vino sin invitación: Leo.'
```

## Definición precisa

Los **tipos de combinación** (join kinds) deciden qué filas quedan. «Primera» es la tabla de arriba del cuadro Combinar y «segunda», la de abajo:

```datos
tablas:
  - nombre: 'qué filas quedan'
    columnas: ['tipo', 'quedan']
    filas: [['Externa izquierda', 'toda la primera'], ['Externa derecha', 'toda la segunda'], ['Externa completa', 'las dos enteras'], ['Interna', 'solo parejas'], ['Anti izquierda', 'solo en primera'], ['Anti derecha', 'solo en segunda']]
    resaltar: {filas: [5]}
descripcion: Externa izquierda deja todas las filas de la primera. Externa derecha, todas las de la segunda. Externa completa, todas las de las dos. Interna, solo las que tienen pareja. Anti izquierda, resaltada, las que están solo en la primera. Anti derecha, las que están solo en la segunda.
```

«Solo en primera» quiere decir que esa fila no tiene pareja en la segunda.

Mientras la columna de la segunda tabla está cerrada, cada fila de la primera sale una vez. Al abrirla y sacar columnas, sale una vez por cada pareja.

Los nombres en inglés van en el mismo orden (Left Outer, Right Outer, Full Outer, Inner, Left Anti y Right Anti).

## Ejemplo [1] · Clientes sin pedidos

1. En consultas.xlsx, haz doble clic en clientes, en el panel de consultas.
2. En Inicio, abre Combinar consultas ▾ y elige Combinar consultas para crear una nueva.
3. Arriba está clientes: haz clic en customer_id. Abajo elige pedidos y haz clic en su customer_id.
4. En Tipo de combinación elige Anti izquierda (Left Anti) y pulsa Aceptar:

```interfaz
app: excel-combinar-consultas
resaltar: tipo-de-combinacion
valores:
  primera-tabla: ['clientes', 'columna elegida: customer_id']
  segunda-tabla: ['pedidos', 'columna elegida: customer_id']
  tipo-de-combinacion: 'Anti izquierda'
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Combinar. Arriba está clientes y abajo pedidos, las dos con customer_id elegida. El tipo de combinación, resaltado, es Anti izquierda.
```

### Resultado

```interfaz
app: excel-editor-de-power-query
resaltar: vista-previa
valores:
  cinta: ['Archivo', 'Inicio', 'Transformar', 'Agregar columna', 'Vista']
  nombre: 'Merge1'
  pasos: ['Origen']
  estado: '4 columnas, 1 fila'
elegir: {cinta: 'Inicio'}
vista:
  columnas: {customer_id: texto, name: texto, pedidos: tabla}
  filas:
    - ['C5', 'Eva', 'Table']
descripcion: El editor con una sola fila. C5, Eva, y una columna pedidos que dice Table.
```

Solo falta Eva. La figura deja fuera la columna country (país). La columna pedidos dice Table, pero no hay nada dentro que sacar: por eso Eva está aquí.

Cierra el editor con la X y descarta los cambios.

## Comprueba

Con las mismas dos tablas, clientes arriba y pedidos abajo, sacas order_id de la columna pedidos. ¿Cuántas filas salen con Interna? ¿Y con Externa izquierda?

### Respuesta

Con Interna, 8: una por pedido, con su cliente. Eva no sale. Con Externa izquierda, 9: los mismos 8 y Eva, con order_id null.

## Error frecuente

Poner las tablas al revés. Con pedidos arriba y clientes abajo, Anti izquierda busca pedidos sin cliente. No hay ninguno, así que el resultado queda vacío y parece que todos han comprado. Lee el cuadro de arriba abajo: «los de esta lista que no están en esta otra».

## Para recordar

Para encontrar lo que falta, busca un tipo que empiece por Anti.

Decide primero qué filas quieres ver y después abre la lista de tipos.

## Ejercicio

En un curso hay cuatro inscritos y han pagado tres personas:

```datos
tablas:
  - nombre: 'inscritos'
    columnas: ['nombre']
    filas: [['Ana'], ['Luis'], ['Marta'], ['Leo']]
  - nombre: 'pagos'
    columnas: ['nombre']
    filas: [['Ana'], ['Marta'], ['Eva']]
descripcion: Los inscritos son Ana, Luis, Marta y Leo. Han pagado Ana, Marta y Eva.
```

En el cuadro, inscritos va arriba y pagos abajo.

1. ¿Qué tipo eliges para saber quién debe el curso, y quién sale?
2. ¿Y para saber quién pagó sin estar inscrito?
3. ¿Cuántas filas salen con Interna y con Externa completa?

### Solución

1. Anti izquierda. Salen Luis y Leo, que están en inscritos y no en pagos.
2. Anti derecha. Sale Eva. Su nombre está en la columna pagos: hay que abrirla con las dos flechas para verlo.
3. Con Interna, 2: Ana y Marta. Con Externa completa, 5: las dos anteriores, Luis, Leo y Eva.
