---
titulo: VLOOKUP
orden: 20
ensena: funcion-vlookup
terminos: [VLOOKUP, BUSCARV, búsqueda vertical]
requiere: [analisis-de-datos/google-sheets/referencias/absolutas, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/ifna-e-isna]
referencia: https://support.google.com/docs/answer/3093318?hl=es-419
busqueda: [VLOOKUP, buscar precio por producto, BUSCARV, búsqueda vertical, buscar en la primera columna]
---

## Qué aprenderás

A buscar una clave en la primera columna de un rango y leer un dato que está a su derecha.

## Para qué sirve

Abres una hoja que hizo otra persona y encuentras VLOOKUP. Para saber qué busca, o para corregirla, necesitas entender sus cuatro argumentos.

## Idea intuitiva

En la cartelera del cine bajas por los títulos hasta encontrar tu película. Después lees hacia la derecha: la sala, la hora.

```datos
tablas:
  - nombre: la cartelera
    columnas: ['1 película', '2 sala', '3 hora']
    filas:
      - ['El faro', '4', '18:00']
      - ['La isla', '2', '19:30']
      - ['El tren', '1', '21:00']
    resaltar: {filas: [2]}
descripcion: La cartelera de un cine, con las columnas numeradas. La película La isla, resaltada, está en la sala 2 a las 19:30.
```

## Definición precisa

La función **VLOOKUP** (BUSCARV en español) hace una **búsqueda vertical**: baja por la primera columna de un rango hasta dar con la clave y lee otro dato de esa fila. Recibe cuatro argumentos:

1. la clave;
2. el rango, que empieza en la columna de la clave;
3. el número de la columna que quieres leer, contando desde 1 dentro del rango;
4. `FALSE`, para aceptar solo la clave exacta.

El cuarto se puede omitir, pero entonces VLOOKUP no exige la clave exacta y puede leer otra fila. Para buscar códigos, escribe siempre FALSE. Si la clave no está, muestra un error (`#N/A`).

## Ejemplo [1] · Buscar precio por producto

¿Cuánto cuesta el producto P2? En Productos, el código está en la columna A y el precio, en la D:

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
  seleccionar: A3
descripcion: La hoja Productos del archivo Tienda. Cada fila tiene el código (id), el nombre, la categoría y el precio. P1 es Mouse y cuesta 100; P2, Monitor, 300; P3, Lampara, 200, y P4, Silla, 500. A3, el código P2, está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=VLOOKUP("P2",Productos!A2:D5,4,FALSE)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
300
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VLOOKUP("P2",Productos!A2:D5,4,FALSE)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [300, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 300 y la barra de fórmulas, la fórmula con VLOOKUP.
```

Baja por la columna A hasta P2. Luego cuenta: A es la 1, B la 2, C la 3 y D la 4. Ahí está el precio.

## Comprueba

¿Qué muestra `=VLOOKUP("P4",Productos!A2:D5,2,FALSE)`?

### Respuesta

Muestra Silla. La clave es P4 y la segunda columna del rango es la del nombre.

## Error frecuente

Buscar algo que no está en la primera columna del rango. Aquí la clave es el nombre, y A1 muestra `#N/A`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VLOOKUP("Monitor",Productos!A2:D5,4,FALSE)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#N/A', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con una fórmula que busca Monitor en el rango A2:D5 de Productos. A1 muestra #N/A.'
```

VLOOKUP solo mira la primera columna, la A, y ahí hay códigos. Empieza el rango en la columna de los nombres y vuelve a contar: `=VLOOKUP("Monitor",Productos!B2:D5,3,FALSE)` muestra 300.

## Para recordar

Primero baja y después cuenta hacia la derecha; nunca lee hacia la izquierda.

## Ejercicio

Una florería apunta los pedidos en la columna A y tiene la lista de precios al lado. ¿Qué escribes en B2 para traer el precio y poder copiarlo hasta B4? ¿Qué muestran las tres celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Florería
  pestanas: [Pedidos]
hoja:
  datos:
    - ['pedido', 'precio', '', 'flor', 'precio']
    - ['F3', '', '', 'F1', 30]
    - ['F1', '', '', 'F2', 45]
    - ['F2', '', '', 'F3', 20]
  pestana: Pedidos
  mostrar: A1:E4
  seleccionar: B2
descripcion: La hoja Pedidos del archivo Florería. En la columna A se pidieron F3, F1 y F2, y la columna B está vacía. A la derecha, en D y E, está la lista de precios. F1 cuesta 30; F2, 45, y F3, 20.
```

### Solución

En B2, `=VLOOKUP(A2,$D$2:$E$4,2,FALSE)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Florería
  barra-de-formulas: "=VLOOKUP(A2,$D$2:$E$4,2,FALSE)"
  pestanas: [Pedidos]
hoja:
  datos:
    - ['pedido', 'precio', '', 'flor', 'precio']
    - ['F3', 20, '', 'F1', 30]
    - ['F1', 30, '', 'F2', 45]
    - ['F2', 45, '', 'F3', 20]
  pestana: Pedidos
  mostrar: A1:E4
  seleccionar: B2
descripcion: La hoja Pedidos con la fórmula copiada hasta B4. Las celdas B2, B3 y B4 muestran 20, 30 y 45.
```

A2 va sin `$` porque cada fila busca su propia flor. La lista va con `$` porque es la misma para todas. Sin esos `$`, bajaría una fila con cada copia, y B3 y B4 mostrarían `#N/A`.
