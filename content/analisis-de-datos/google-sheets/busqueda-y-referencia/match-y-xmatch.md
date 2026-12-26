---
titulo: MATCH y XMATCH
orden: 60
ensena: funcion-xmatch
terminos: [XMATCH]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/match]
referencia: https://support.google.com/docs/answer/12406049?hl=es-419
busqueda: [MATCH y XMATCH, encontrar la posición de p3, XMATCH, buscar desde el final, última vez que aparece un dato]
---

## Qué aprenderás

A encontrar un lugar con XMATCH, que pide el dato exacto por su cuenta y puede empezar por el final.

## Para qué sirve

En MATCH, olvidar el 0 no siempre da un error. A veces da un lugar falso que parece bueno. XMATCH quita ese riesgo.

## Idea intuitiva

Pides unos zapatos de la talla 40 en dos tiendas, y ninguna la tiene. En la primera te traen una 39 sin decirte nada. En la segunda te dicen que no hay.

```datos
tablas:
  - nombre: talla 40, por favor
    columnas: ['tienda', 'te responde']
    filas:
      - ['la primera', 'una 39']
      - ['la segunda', 'no hay']
descripcion: Pides una talla 40 y no la tienen. La primera tienda te da una 39. La segunda dice que no hay.
```

MATCH sin el 0 es la primera tienda; XMATCH, la segunda.

## Definición precisa

La función **XMATCH** recibe el dato que buscas y la lista, y devuelve el lugar que ocupa. Si no escribes nada más, acepta solo el dato exacto.

Tiene dos argumentos opcionales. El tercero es el mismo `0` de MATCH, y puedes omitirlo. El cuarto dice por dónde empezar: `1`, por el principio, que es lo normal, o `-1`, por el final.

## Ejemplo [1] · Encontrar la posición de P3

Busca P3 en los códigos de Productos con las dos funciones:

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
  seleccionar: A4
descripcion: La hoja Productos del archivo Tienda. Cada fila tiene el código (id), el nombre, la categoría y el precio. P1 es Mouse y cuesta 100; P2, Monitor, 300; P3, Lampara, 200, y P4, Silla, 500. A4, el código P3, está seleccionada.
```

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=MATCH("P3",Productos!A2:A5,0)
=XMATCH("P3",Productos!A2:A5)
```

### Resultado

```text
3
3
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XMATCH("P3",Productos!A2:A5)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [3, '']
    - [3, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 y A2 muestran 3. La barra de fórmulas muestra la fórmula con XMATCH.
```

Las dos dicen que P3 es el tercer código. La segunda no necesitó el 0.

## Comprueba

Borras el `0` de la primera fórmula, con su coma, y cambias P3 por P9 en las dos. ¿Muestran lo mismo?

### Respuesta

No. MATCH muestra 4, el lugar de P4, aunque P9 no existe. XMATCH muestra `#N/A`.

## Error frecuente

Buscar la última vez que aparece un dato y recibir la primera. La columna C de Ventas dice qué cliente hizo cada pedido, y el cliente 1 aparece tres veces: en los lugares 1, 3 y 7. Quieres su último pedido:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XMATCH(1,Ventas!C2:C9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [1, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con una fórmula que busca el cliente 1 en la columna C de Ventas. A1 muestra 1, el lugar de su primer pedido.
```

XMATCH empieza por arriba y se queda con el primero que encuentra. Pídele que empiece por el final: `=XMATCH(1,Ventas!C2:C9,0,-1)` muestra 7. Busca de abajo hacia arriba, pero el lugar se sigue contando desde el principio.

## Para recordar

Con XMATCH, lo que olvidas escribir ya no te engaña.

## Ejercicio

Tres enfermeros se reparten las guardias de la semana. ¿Qué escribes en D2 para saber en qué lugar está la primera guardia de Raúl, y en D3 para la última? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Hospital
  pestanas: [Guardias]
hoja:
  datos:
    - ['guardia', '', 'Raúl', 'lugar']
    - ['Eva', '', 'primera', '']
    - ['Raúl', '', 'última', '']
    - ['Eva', '', '', '']
    - ['Nora', '', '', '']
    - ['Raúl', '', '', '']
    - ['Nora', '', '', '']
  pestana: Guardias
  mostrar: A1:D7
  seleccionar: D2
descripcion: La hoja Guardias del archivo Hospital. De A2 a A7 están Eva, Raúl, Eva, Nora, Raúl y Nora. En la columna C dice primera y última, y las celdas D2 y D3 están vacías.
```

### Solución

En D2, `=XMATCH("Raúl",A2:A7)`, que muestra 2. En D3, `=XMATCH("Raúl",A2:A7,0,-1)`, que muestra 5.

La segunda empieza en A7 y sube. El primer Raúl que encuentra es el de A6, y ese es el quinto de la lista.
