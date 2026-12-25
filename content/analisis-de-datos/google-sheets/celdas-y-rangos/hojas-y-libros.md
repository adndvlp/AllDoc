---
titulo: Hojas y libros
orden: 30
ensena: hoja-de-calculo
terminos: [hoja de cálculo, hojas de cálculo]
referencia: https://support.google.com/docs/answer/6000292?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Hojas y libros, leer el cliente del primer pedido, hoja de cálculo, libro, sheets.google.com, archivo nuevo]
---

## Qué aprenderás

A distinguir el archivo entero, que Google llama hoja de cálculo, de cada una de sus hojas.

## Para qué sirve

Una tienda anota ventas, clientes y productos. Todo en una cuadrícula se mezcla. En tres archivos separados, una fórmula no puede pasar de uno a otro con solo nombrar la hoja. En un archivo con tres hojas, sí.

## Idea intuitiva

Una hoja de cálculo es como un cuaderno y sus hojas son las páginas. Los nombres se parecen, pero la hoja de cálculo contiene las hojas.

```diagrama
tipo: contenedor
nodos:
  - {id: tienda, rotulo: Hoja de cálculo Tienda}
  - {id: ventas, rotulo: Hoja Ventas, dentro: tienda}
  - {id: c2, rotulo: Celda C2 · 1, dentro: ventas}
  - {id: clientes, rotulo: Hoja Clientes, dentro: tienda}
  - {id: b2, rotulo: Celda B2 · Ana, dentro: clientes}
  - {id: productos, rotulo: Hoja Productos, dentro: tienda}
  - {id: d2, rotulo: Celda D2 · 100, dentro: productos}
  - {id: practica, rotulo: Hoja Practica, dentro: tienda}
descripcion: La hoja de cálculo Tienda contiene cuatro hojas, Ventas, Clientes, Productos y Practica. Cada hoja contiene sus celdas, como C2 con 1 en Ventas o B2 con Ana en Clientes. Practica está vacía.
```

## Definición precisa

En Google Sheets, una hoja de cálculo (spreadsheet) es el archivo completo, y contiene una o más hojas (sheets). En Excel, ese archivo se llama libro. En Google Sheets se crea en sheets.google.com, con una cuenta de Google (la misma de Gmail). Los cambios se guardan solos mientras escribes.

## Ejemplo [1] · Leer el cliente del primer pedido

Estás en Practica y quieres saber quién hizo el primer pedido. Ventas guarda en C2, bajo cliente_id, el número de ese cliente.

1. En Practica, haz clic en A1, escribe esta fórmula y pulsa Entrar:

```excel probar
=Ventas!C2
```

2. A1 muestra un 1, el número del cliente. Haz clic en la pestaña Clientes.
3. En la columna A, id, busca el 1 y haz clic en él. A su derecha está el nombre.

### Resultado

```text
1
```

```interfaz
app: google-sheets
resaltar: [nombre-del-archivo, pestanas]
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:B4
  seleccionar: A2
descripcion: Google Sheets con el archivo Tienda, cuyo nombre está resaltado, abierto en la hoja Clientes. Es el último paso, después de pulsar Entrar en Practica y cambiar de hoja. A2, seleccionada, contiene 1, y a su derecha está Ana. Las pestañas, resaltadas, son Ventas, Clientes, Productos y Practica.
```

El cliente 1 es Ana. Usaste tres hojas, Practica, Ventas y Clientes, sin salir de un solo archivo: Tienda.

## Comprueba

Creas una hoja de cálculo nueva, que trae una sola hoja, y le agregas dos con el signo más. ¿Cuántos archivos tienes? ¿Cuántas hojas?

### Respuesta

Un archivo y tres hojas. El signo más de las pestañas nunca crea archivos.

## Error frecuente

Crear una hoja de cálculo cuando querías una hoja. En sheets.google.com hay un botón con otro signo más (Nueva), pero crea otro archivo. En ese archivo nuevo, `=Ventas!C2` no encuentra ninguna hoja Ventas y muestra un error. Vuelve a Tienda y usa el signo más que está junto a las pestañas.

```interfaz
app: google-sheets
resaltar: pestanas
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: A1:C3
  seleccionar: A1
descripcion: Google Sheets con el archivo Tienda abierto en la hoja Ventas. Debajo de la cuadrícula, a la izquierda de las cuatro pestañas, está el botón del signo más, que agrega una hoja a este mismo archivo.
```

## Nota

Un archivo nuevo empieza con una hoja llamada Hoja 1. Como ese nombre lleva un espacio, en una fórmula va entre comillas simples: `='Hoja 1'!B2`. Se practica más adelante (en «Referencias»).

## Para recordar

Un archivo, varias pestañas.

Hay dos signos más: el de sheets.google.com crea archivos y el de abajo, hojas.

## Ejercicio

Abres este archivo. ¿Cuántas hojas de cálculo hay y cuántas hojas contiene? Desde Horario, ¿qué fórmula lee la celda B2 de Notas?

```interfaz
app: google-sheets
resaltar: [nombre-del-archivo, pestanas]
valores:
  nombre-del-archivo: Escuela
  pestanas: [Alumnos, Notas, Horario]
hoja:
  datos:
    - ['Día', 'Clase']
    - ['Lunes', 'Música']
    - ['Martes', 'Dibujo']
  pestana: Horario
  mostrar: A1:B3
  seleccionar: A1
descripcion: Google Sheets con el archivo Escuela abierto en la hoja Horario, que anota la clase de cada día. Las pestañas, resaltadas, son Alumnos, Notas y Horario.
```

### Solución

Una hoja de cálculo, Escuela, con tres hojas: Alumnos, Notas y Horario. La fórmula es `=Notas!B2`: el nombre de la hoja, el signo de exclamación y la celda.
