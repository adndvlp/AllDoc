---
titulo: INDEX
orden: 50
ensena: funcion-index
terminos: [INDEX, INDICE]
referencia: https://support.google.com/docs/answer/3098242?hl=es-419
busqueda: [INDEX, leer el segundo producto, INDICE, leer por número de fila, el dato que está en tal posición]
---

## Qué aprenderás

A leer un dato por el lugar que ocupa en un rango.

## Para qué sirve

A veces no tienes un código, sino un lugar: el segundo producto de la lista, el primer turno del día, el tercero de la clasificación.

## Idea intuitiva

Te ofrecen una caja de chocolates: «toma el de la segunda fila, el primero». Con esos dos números encuentras el de café sin saber cómo se llama.

```datos
tablas:
  - nombre: la caja
    columnas: ['fila', '1', '2', '3']
    filas:
      - ['1', 'coco', 'menta', 'fresa']
      - ['2', 'café', 'limón', 'nuez']
    resaltar: {filas: [2]}
descripcion: Una caja con dos filas de tres chocolates. En la fila 1 hay coco, menta y fresa. En la fila 2, resaltada, café, limón y nuez.
```

## Definición precisa

La función **INDEX** (INDICE en español) recibe un rango, un número de fila y un número de columna, y devuelve lo que hay en ese cruce.

Los dos números se cuentan dentro del rango, empezando en 1. No son los de la hoja. Si el rango tiene una sola columna, basta con la fila.

## Ejemplo [1] · Leer el segundo producto

El rango B2:D5 de Productos empieza en Mouse y tiene cuatro filas y tres columnas:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Productos
  mostrar: A1:D5
  seleccionar: B3
descripcion: La hoja Productos del archivo Tienda. Cada fila tiene el código (id), el nombre, la categoría y el precio. P1 es Mouse y cuesta 100; P2, Monitor, 300; P3, Lampara, 200, y P4, Silla, 500. B3, Monitor, está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=INDEX(Productos!B2:D5,2,1)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Monitor
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=INDEX(Productos!B2:D5,2,1)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Monitor', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Monitor y la barra de fórmulas, la fórmula con INDEX.
```

Segunda fila del rango, primera columna. En la hoja, esa celda es B3.

## Comprueba

¿Qué muestra `=INDEX(Productos!B2:D5,2,3)`?

### Respuesta

Muestra 300, el precio del Monitor. La fila es la misma, y la tercera columna del rango es la D.

## Error frecuente

Usar el número de fila de la hoja. Monitor está en la fila 3 de Productos, escribes un 3 y sale otro producto, sin ningún aviso:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=INDEX(Productos!B2:D5,3,1)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Lampara', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con un 3 como número de fila. A1 muestra Lampara en lugar de Monitor.
```

El rango empieza en la fila 2, así que su primera fila es Mouse; la segunda, Monitor, y la tercera, Lampara. Cuenta desde donde empieza el rango.

## Para recordar

INDEX no busca nada: va directo al lugar que le dices.

## Ejercicio

La tabla de un torneo va siempre del primer lugar al último. ¿Qué escribes en D2 para mostrar el equipo que va segundo, y en E2 para mostrar sus puntos? Si mañana Pumas pasa al segundo lugar, ¿cambias las fórmulas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Torneo
  pestanas: [Tabla]
hoja:
  datos:
    - ['equipo', 'puntos', '', 'segundo', 'puntos']
    - ['Lobos', 21, '', '', '']
    - ['Osos', 18, '', '', '']
    - ['Pumas', 15, '', '', '']
    - ['Zorros', 9, '', '', '']
  pestana: Tabla
  mostrar: A1:E5
  seleccionar: D2
descripcion: La hoja Tabla del archivo Torneo. Lobos tiene 21 puntos; Osos, 18; Pumas, 15, y Zorros, 9. D2 y E2 están vacías.
```

### Solución

En D2, `=INDEX(A2:B5,2,1)`, que muestra Osos. En E2, `=INDEX(A2:B5,2,2)`, que muestra 18.

No hay que cambiarlas. Leen la segunda fila de la tabla, esté quien esté.
