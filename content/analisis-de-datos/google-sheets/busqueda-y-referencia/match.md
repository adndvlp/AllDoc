---
titulo: MATCH
orden: 55
ensena: funcion-match
terminos: [MATCH, COINCIDIR]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/index]
referencia: https://support.google.com/docs/answer/3093378?hl=es-419
busqueda: [MATCH, COINCIDIR, en qué lugar de la lista está, posición de un dato, número de posición]
---

## Qué aprenderás

A averiguar en qué lugar de una lista está un dato.

## Para qué sirve

INDEX te pide un número: el lugar. Casi siempre sabes otra cosa, como un nombre o un código. MATCH te dice qué lugar ocupa.

## Idea intuitiva

Llegas a un restaurante lleno y te apuntan en la lista de espera. Al rato preguntas en qué lugar vas. Cuentan desde el primer nombre hasta llegar al tuyo:

```datos
tablas:
  - nombre: lista de espera
    columnas: ['lugar', 'nombre']
    filas:
      - ['1', 'Raúl']
      - ['2', 'Eva']
      - ['3', 'Nora']
      - ['4', 'tú']
    resaltar: {filas: [4]}
descripcion: Cuatro nombres en la lista de espera. Raúl va primero; Eva, segunda; Nora, tercera, y tú, en el lugar 4, que está resaltado.
```

## Definición precisa

La función **MATCH** (COINCIDIR en español) recibe tres argumentos:

1. el dato que buscas;
2. la lista, que es una sola columna o una sola fila;
3. `0`, para aceptar solo el dato exacto.

Devuelve su lugar, contando desde 1 al principio de la lista. Si no está, muestra un error (`#N/A`).

## Ejemplo [lugar-de-john] · Encontrar a John en la lista

Los nombres de los clientes van de B2 a B6:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: A1:C6
  seleccionar: B5
descripcion: La hoja Clientes del archivo Tienda, con el número (id), el nombre y el país de cada cliente. El 1 es Ana, de Mexico; el 2, Luis, de Mexico; el 3, Marta, de Spain; el 4, John, de USA, y el 5, Diego, sin país. B5, John, está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=MATCH("John",Clientes!B2:B6,0)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
4
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MATCH("John",Clientes!B2:B6,0)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [4, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 4 y la barra de fórmulas, la fórmula con MATCH.
```

Ana es la primera; Luis, el segundo; Marta, la tercera, y John, el cuarto. John está en la fila 5 de la hoja, pero la lista empieza en la 2.

## Comprueba

¿Qué muestra `=MATCH("precio",Productos!A1:D1,0)`? Los títulos de Productos son id, nombre, categoria y precio.

### Respuesta

Muestra 4. La lista también puede ser una fila, y se cuenta de izquierda a derecha.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MATCH("precio",Productos!A1:D1,0)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [4, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con una fórmula que busca precio en los títulos de Productos. A1 muestra 4.
```

## Error frecuente

Olvidar el 0. En Productos hay cuatro códigos, de P1 a P4. No hay ningún P9, y aun así A1 da un lugar:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MATCH("P9",Productos!A2:A5)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [4, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con una fórmula que busca P9 sin el 0 del final. A1 muestra 4.
```

Sin el 0, MATCH supone que la lista está en orden y se conforma con el último dato que no pasa del que buscas. Aquí es P4, el cuarto. Con el 0 mostraría `#N/A`, que es la verdad.

## Para recordar

Da un lugar, no un dato.

## Ejercicio

Un grupo escribió las canciones de su concierto en el orden en que las toca. ¿Qué escribes en D2 para saber en qué lugar va la canción de C2 y poder copiarlo hasta D3? ¿Qué muestran? ¿Por qué Luna no da 4, si está en la fila 4?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Banda
  pestanas: [Canciones]
hoja:
  datos:
    - ['canción', '', 'buscas', 'lugar']
    - ['Río', '', 'Luna', '']
    - ['Faro', '', 'Sol', '']
    - ['Luna', '', '', '']
    - ['Norte', '', '', '']
  pestana: Canciones
  mostrar: A1:D5
  seleccionar: D2
descripcion: La hoja Canciones del archivo Banda. Las canciones son Río, Faro, Luna y Norte, de A2 a A5. En C2 dice Luna y en C3, Sol. D2 está seleccionada y vacía.
```

### Solución

En D2, `=MATCH(C2,$A$2:$A$5,0)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Banda
  barra-de-formulas: "=MATCH(C2,$A$2:$A$5,0)"
  pestanas: [Canciones]
hoja:
  datos:
    - ['canción', '', 'buscas', 'lugar']
    - ['Río', '', 'Luna', 3]
    - ['Faro', '', 'Sol', '#N/A']
    - ['Luna', '', '', '']
    - ['Norte', '', '', '']
  pestana: Canciones
  mostrar: A1:D5
  seleccionar: D2
descripcion: 'La hoja Canciones con la fórmula copiada hasta D3. Luna va en el lugar 3. Sol muestra #N/A.'
```

Se cuenta desde A2, la primera canción, y el título de la columna no entra. Sol no está en la lista.
