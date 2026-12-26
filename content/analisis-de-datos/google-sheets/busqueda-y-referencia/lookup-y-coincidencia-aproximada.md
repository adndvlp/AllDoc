---
titulo: LOOKUP y coincidencia aproximada
orden: 80
ensena: funcion-lookup
terminos: [LOOKUP, BUSCAR]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/coincidencia-aproximada, analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero]
referencia: https://support.google.com/docs/answer/3256570?hl=es-419
busqueda: [LOOKUP y coincidencia aproximada, clasificar monto por umbral, BUSCAR, el último dato hasta una fecha, buscar la fecha anterior más cercana]
---

## Qué aprenderás

A encontrar con LOOKUP el último dato que hay hasta una fecha o un número.

## Para qué sirve

¿Cuál fue el último pedido de agosto? Quizá nadie compró el día 31. Necesitas el más reciente hasta ese día, sea cual sea su fecha.

## Idea intuitiva

En el álbum familiar buscas de qué color era la casa en junio. No hay ninguna foto de junio. Miras la última anterior, la de abril.

```datos
tablas:
  - nombre: el álbum
    columnas: ['foto', 'casa']
    filas:
      - ['enero', 'blanca']
      - ['abril', 'azul']
      - ['octubre', 'verde']
    resaltar: {filas: [2]}
descripcion: Las fotos del álbum, en orden de fecha. En enero la casa era blanca; en abril, resaltada, azul, y en octubre, verde.
```

## Definición precisa

La función **LOOKUP** (BUSCAR en español) recibe la clave, la columna donde se busca y la columna de la respuesta.

Siempre acepta una coincidencia aproximada: si la clave no está, usa la más cercana por debajo. No tiene ningún argumento para pedir solo la exacta. La columna donde se busca tiene que ir de menor a mayor.

## Ejemplo [1] · Encontrar el último pedido de agosto

En Ventas, las fechas de la columna B van en orden. La primera de septiembre está en B6:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: A1:B9
  seleccionar: B6
descripcion: La hoja Ventas del archivo Tienda. Los pedidos 101 a 104 son del 1, el 3, el 5 y el 6 de agosto de 2026. El 105, en la fila 6, es del 1 de septiembre, y le siguen otros tres de septiembre. B6 está seleccionada.
```

Una fecha es un número, así que `Ventas!B6-1` es el día anterior: el 31 de agosto.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=LOOKUP(Ventas!B6-1,Ventas!B2:B9,Ventas!A2:A9)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
104
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LOOKUP(Ventas!B6-1,Ventas!B2:B9,Ventas!A2:A9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [104, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 104 y la barra de fórmulas, la fórmula con LOOKUP.
```

El 31 de agosto no hubo pedidos. La última fecha que no lo pasa es la del día 6, y ese pedido es el 104.

## Comprueba

¿Qué muestra si quitas el `-1` y buscas directamente `Ventas!B6`?

### Respuesta

Muestra 105. El 1 de septiembre sí está en la lista, y ese es su pedido.

## Error frecuente

Usarla para buscar un código. El pedido 110 no existe, y aun así A1 da un importe:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LOOKUP(110,Ventas!A2:A9,Ventas!J2:J9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [300, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con una fórmula que busca el pedido 110. A1 muestra 300.
```

El último pedido es el 108, y LOOKUP se conforma con él: 300 es su importe. Para códigos usa XLOOKUP, que solo acepta el exacto.

## Para recordar

LOOKUP contesta «hasta aquí, ¿qué había?», no «¿está esto?».

## Ejercicio

Una colecta clasifica cada donativo como Bajo, Medio o Alto. ¿Qué escribes en E2 para clasificar el de D2 y poder copiarlo hasta E3? ¿Qué muestran? ¿Por qué aquí no es un problema que 350 no esté en la lista?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Donativos
  pestanas: [Niveles]
hoja:
  datos:
    - ['desde', 'nivel', '', 'donativo', 'nivel']
    - [0, 'Bajo', '', 350, '']
    - [200, 'Medio', '', 90, '']
    - [500, 'Alto', '', '', '']
  pestana: Niveles
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Niveles del archivo Donativos. Desde 0, el nivel es Bajo; desde 200, Medio, y desde 500, Alto. Hay dos donativos, de 350 y de 90. La columna E está vacía.
```

### Solución

En E2, `=LOOKUP(D2,$A$2:$A$4,$B$2:$B$4)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Donativos
  barra-de-formulas: "=LOOKUP(D2,$A$2:$A$4,$B$2:$B$4)"
  pestanas: [Niveles]
hoja:
  datos:
    - ['desde', 'nivel', '', 'donativo', 'nivel']
    - [0, 'Bajo', '', 350, 'Medio']
    - [200, 'Medio', '', 90, 'Bajo']
    - [500, 'Alto', '', '', '']
  pestana: Niveles
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Niveles con la fórmula copiada hasta E3. El donativo de 350 es Medio y el de 90, Bajo.
```

La columna A no guarda códigos, sino el principio de cada nivel. 350 está entre 200 y 500, y eso es justo lo que quieres saber.
