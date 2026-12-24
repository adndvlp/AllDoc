---
titulo: Comentarios
orden: 43
busqueda: [comments, notes, threaded comments, nuevo comentario, resolver comentario, responder un comentario, nota en una celda]
ensena: comentario-de-celda
terminos: [Nuevo comentario, Resolver subproceso, Nueva nota]
requiere: [analisis-de-datos/excel/archivos-colaboracion-y-proteccion/coautoria-comentarios-e-historial]
referencia: https://support.microsoft.com/es-es/excel/insert-comments-and-notes-in-excel
---

## Qué aprenderás

A preguntar algo sobre una celda, y a contestar, sin tocar su valor.

## Para qué sirve

Ana ve 84 en la comida y no sabe si incluye el desayuno del domingo. Si escribe su duda en la celda, borra el número y estropea la suma. Si la manda por teléfono, dentro de un mes nadie sabrá de qué celda hablaban.

## Idea intuitiva

En la receta de un pastel, Marta pega una nota adhesiva junto al azúcar: «¿No es mucha?». Luis contesta debajo: «No, es para el grande». La receta sigue igual, y la duda queda al lado de lo que pregunta.

```datos
tablas:
  - nombre: 'la receta'
    columnas: ['ingrediente', 'tazas']
    filas: [['harina', '3'], ['azúcar', '2']]
    resaltar: {filas: [2]}
  - nombre: 'nota pegada en azúcar'
    columnas: ['quién', 'dice']
    filas: [['Marta', '¿No es mucha?'], ['Luis', 'No, es para el grande']]
descripcion: La receta lleva 3 tazas de harina y 2 de azúcar. En la fila del azúcar, resaltada, hay una nota pegada. Marta pregunta si no es mucha y Luis contesta que no, que es para el pastel grande.
```

## Definición precisa

Un comentario es un mensaje pegado a una celda. Lleva el nombre de quien lo escribe y admite respuestas. No cambia el valor ni las fórmulas.

Se crea con **Nuevo comentario** (New Comment). Cuando la duda queda aclarada, **Resolver subproceso** (Resolve thread) cierra la conversación sin borrarla. Excel llama subproceso (thread) a un comentario con sus respuestas.

## Ejemplo [1] · Una pregunta sobre la comida

Vas a practicar solo, en el libro de tu computadora, y no hace falta una cuenta. En un libro compartido se hace igual, y contestan las personas que puedan editarlo.

1. Abre viaje.xlsx. En la hoja Gastos, haz clic derecho en C4 y elige Nuevo comentario.
2. Escribe «¿Incluye el desayuno del domingo?». Pulsa el botón de publicar (Publicar, Post), que tiene la figura de un avión de papel. También sirve Ctrl+Entrar.
3. Haz de Eva: en la misma tarjeta, en el cuadro de respuesta (Responder, Reply), escribe «Sí, costó 18» y publícalo. Si no encuentras ese cuadro, tu Excel es una versión vieja y solo tiene notas: sigue el ejemplo con las figuras.

```interfaz
app: excel-comentario
resaltar: conversacion
valores:
  celda: 'C4'
  conversacion: ['Ana: ¿Incluye el desayuno del domingo?', 'Eva: Sí, costó 18']
  respuesta: 'Responder'
descripcion: 'La tarjeta de un comentario de la celda C4. La conversación, resaltada, tiene dos mensajes. Ana pregunta: ¿Incluye el desayuno del domingo? Eva contesta: Sí, costó 18. Debajo está el cuadro para responder.'
```

En tu pantalla, los dos mensajes llevarán el mismo nombre, porque los escribiste tú.

4. Selecciona C5.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: viaje.xlsx - Excel
  barra-de-formulas: '=SUM(C2:C4)'
  pestanas: ['Gastos', 'Personas']
hoja:
  datos:
    - ['gasto', 'pagó', 'importe']
    - ['cabaña', 'Ana', '180']
    - ['gasolina', 'Leo', '60']
    - ['comida', 'Eva', '84']
    - ['total', '', '324']
    - ['personas', '', '3']
    - ['cada uno', '', '108']
  desde: A1
  pestana: Gastos
  mostrar: A1:C7
  seleccionar: C5
  comentarios: [C4]
descripcion: La hoja Gastos. La comida sigue en 84, el total en 324 y cada uno en 108. C4 lleva en la esquina superior derecha la marca de un comentario. C5 está seleccionada.
```

El 84 no cambió, y el total tampoco. La marca de la esquina de C4 avisa de que hay un comentario; al pasar el puntero del ratón por encima, se abre la tarjeta.

La duda ya está aclarada. Pasa el puntero por C4, pulsa los tres puntos de la tarjeta (Más acciones, More thread actions) y elige Resolver subproceso. La tarjeta queda en gris, y nadie puede responder mientras esté cerrada. Si vuelve la duda, en la misma tarjeta se abre otra vez. En el menú de los tres puntos también está la opción de eliminarla. Guarda el libro.

## Comprueba

Leo publica este comentario en C3 de viaje.xlsx: «Eran 63, no 60». ¿Cuánto vale ahora el total? ¿Qué falta por hacer?

### Respuesta

El total sigue en 324, porque un comentario no cambia la celda.

Falta que alguien escriba 63 en C3. Después se puede resolver la conversación.

## Error frecuente

Elegir **Nueva nota** (New Note), que está al lado en el mismo menú. Escribes tu pregunta, Eva quiere contestar y no encuentra dónde.

Una nota es un texto suelto, sin cuadro de respuesta. Sirve para dejar una aclaración, como «precio con impuesto incluido». Si esperas respuesta, elimina la nota y crea un comentario.

## Para recordar

Escribe el comentario en la celda de la que hablas, no en la de al lado.

## Ejercicio

En el presupuesto de una fiesta hay tres comentarios:

```datos
tablas:
  - nombre: 'los comentarios'
    columnas: ['celda', 'último mensaje']
    filas: [['B2', 'Listo, ya lo cambié a 90'], ['B3', '¿Son 20 o 25 sillas?'], ['B4', 'asdf']]
descripcion: 'Tres comentarios. En B2 el último mensaje es: Listo, ya lo cambié a 90. En B3: ¿Son 20 o 25 sillas? En B4: asdf.'
```

1. ¿Qué harías con cada uno: contestar, resolver o eliminar?
2. Antes de cerrar el de B2, ¿qué conviene mirar?
3. Imagina que lo de B3 fuera una nota y no un comentario. ¿Qué no podrías hacer?

### Solución

1. El de B2, resolver: queda guardado por si alguien pregunta por qué cambió. El de B3, contestar. El de B4, eliminar: es una prueba que no dice nada.
2. Que B2 tenga de verdad un 90. El mensaje no cambia la celda.
3. Contestar debajo de la pregunta ni resolverla al terminar: una nota no tiene conversación.
