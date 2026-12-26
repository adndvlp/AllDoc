---
titulo: HLOOKUP
orden: 30
ensena: funcion-hlookup
terminos: [HLOOKUP, BUSCARH, búsqueda horizontal]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/vlookup]
referencia: https://support.google.com/docs/answer/3093375?hl=es-419
busqueda: [HLOOKUP, recuperar objetivo de febrero, BUSCARH, búsqueda horizontal, buscar en la primera fila]
---

## Qué aprenderás

A buscar una clave en la primera fila de un rango y leer un dato que está debajo.

## Para qué sirve

La meta de ventas de cada mes está en una tabla apaisada: los meses van uno al lado del otro. VLOOKUP baja por una columna, y aquí no hay ninguna columna de meses.

## Idea intuitiva

En el horario de un autobús, las paradas están arriba. Las recorres de izquierda a derecha hasta la tuya y luego bajas hasta el autobús que quieres.

```datos
tablas:
  - nombre: el horario
    columnas: ['parada', 'Centro', 'Museo', 'Puerto']
    filas:
      - ['bus 1', '8:00', '8:10', '8:25']
      - ['bus 2', '9:00', '9:10', '9:25']
descripcion: 'El horario de dos autobuses. Las paradas están en la fila de arriba: Centro, Museo y Puerto. El primero pasa por Museo a las 8:10 y el segundo, a las 9:10.'
```

## Definición precisa

La función **HLOOKUP** (BUSCARH en español) hace una **búsqueda horizontal**: recorre la primera fila de un rango hasta dar con la clave y baja por esa columna.

Sus argumentos son los de VLOOKUP, con un cambio. El tercero ya no es una columna, sino la fila que quieres leer, contando desde 1 dentro del rango. El cuarto, `FALSE`, pide la clave exacta.

## Ejemplo [metas] · Recuperar objetivo de febrero

Hazlo en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Metas. Escribe esta tabla empezando en A1:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Metas]
hoja:
  datos:
    - ['mes', 'Ene', 'Feb', 'Mar']
    - ['meta', 100, 120, 150]
    - ['vendido', 90, 140, 130]
  pestana: Metas
  mostrar: A1:D3
  seleccionar: A1
descripcion: La hoja Metas del archivo Papelería. La fila 1 tiene los meses Ene, Feb y Mar. La fila 2, las metas, que son 100, 120 y 150. La fila 3, lo vendido, que son 90, 140 y 130.
```

2. En B5 escribe esta fórmula y pulsa Entrar:

```excel
=HLOOKUP("Feb",B1:D3,2,FALSE)
```

3. Vuelve a hacer clic en B5.

### Resultado

```text
120
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=HLOOKUP(\"Feb\",B1:D3,2,FALSE)"
  pestanas: [Metas]
hoja:
  datos:
    - ['mes', 'Ene', 'Feb', 'Mar']
    - ['meta', 100, 120, 150]
    - ['vendido', 90, 140, 130]
    - ['', '', '', '']
    - ['', 120, '', '']
  pestana: Metas
  mostrar: A1:D5
  seleccionar: B5
descripcion: La hoja Metas después de pulsar Entrar y volver a B5. B5 muestra 120, la meta de Feb, y la barra de fórmulas, la fórmula con HLOOKUP.
```

Encuentra Feb en la primera fila del rango. Baja a la segunda, la de las metas, y ahí está 120.

## Ejemplo [1] · Elegir la columna por su nombre

Los títulos de una tabla también son una primera fila. ¿Qué dice la columna precio en la fila del Monitor?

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
  seleccionar: D3
descripcion: La hoja Productos del archivo Tienda. Cada fila tiene el código (id), el nombre, la categoría y el precio. P1 es Mouse y cuesta 100; P2, Monitor, 300; P3, Lampara, 200, y P4, Silla, 500. D3, el precio del Monitor, está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=HLOOKUP("precio",Productos!A1:D5,3,FALSE)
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
  barra-de-formulas: '=HLOOKUP("precio",Productos!A1:D5,3,FALSE)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [300, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 300 y la barra de fórmulas, la fórmula con HLOOKUP.
```

El rango empieza en la fila 1, donde están los títulos. La clave `"precio"` encuentra la columna D, y el 3 baja hasta la fila del Monitor.

## Comprueba

En la hoja Metas, ¿qué cambias en la fórmula para saber cuánto se vendió en marzo, y qué muestra?

### Respuesta

La clave, que pasa a ser `"Mar"`, y la fila, que pasa a ser `3`. Muestra 130.

## Error frecuente

Pedir la fila 1 porque las metas son la primera fila con números. `=HLOOKUP("Feb",B1:D3,1,FALSE)` no da la meta:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=HLOOKUP(\"Feb\",B1:D3,1,FALSE)"
  pestanas: [Metas]
hoja:
  datos:
    - ['mes', 'Ene', 'Feb', 'Mar']
    - ['meta', 100, 120, 150]
    - ['vendido', 90, 140, 130]
    - ['', '', '', '']
    - ['', 'Feb', '', '']
  pestana: Metas
  mostrar: A1:D5
  seleccionar: B5
descripcion: La hoja Metas con un 1 como tercer argumento. B5 muestra Feb en lugar de la meta.
```

La fila 1 del rango es la de los meses, donde se busca, y por eso devuelve la misma clave. La primera fila de datos es la 2.

## Para recordar

La V de VLOOKUP es de vertical y la H de HLOOKUP, de horizontal.

## Ejercicio

En una heladería escriben el tamaño en B5. ¿Qué pones en B6 para ver su precio y en B7 para ver cuántas bolas lleva? ¿Qué muestran con «grande»?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Heladería
  pestanas: [Tamaños]
hoja:
  datos:
    - ['tamaño', 'chico', 'mediano', 'grande']
    - ['precio', 20, 35, 45]
    - ['bolas', 1, 2, 3]
    - ['', '', '', '']
    - ['piden', 'grande', '', '']
    - ['precio', '', '', '']
    - ['bolas', '', '', '']
  pestana: Tamaños
  mostrar: A1:D7
  seleccionar: B6
descripcion: La hoja Tamaños del archivo Heladería. El tamaño chico cuesta 20 y lleva 1 bola; el mediano, 35 y 2; el grande, 45 y 3. B5 dice grande. B6 y B7 están vacías.
```

### Solución

En B6, `=HLOOKUP(B5,B1:D3,2,FALSE)`, que muestra 45. En B7, `=HLOOKUP(B5,B1:D3,3,FALSE)`, que muestra 3.

La clave y el rango son los mismos; solo cambia la fila. Si alguien escribe «chico» en B5, las dos se actualizan.
