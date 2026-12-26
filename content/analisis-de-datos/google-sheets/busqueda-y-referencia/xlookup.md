---
titulo: XLOOKUP
orden: 40
ensena: funcion-xlookup
terminos: [XLOOKUP]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/definicion, analisis-de-datos/google-sheets/busqueda-y-referencia/vlookup]
referencia: https://support.google.com/docs/answer/12405947?hl=es-419
busqueda: [XLOOKUP, buscar un cliente inexistente, buscar hacia la izquierda, mensaje si no se encuentra, búsqueda sin contar columnas]
---

## Qué aprenderás

A buscar en una columna, leer en cualquier otra y decidir qué se muestra si la clave no está.

## Para qué sirve

VLOOKUP te hace contar columnas. Si mañana alguien inserta una en medio de la tabla, tu 4 señala otra cosa. Tampoco puede leer hacia la izquierda. XLOOKUP no cuenta: le señalas las dos columnas.

## Idea intuitiva

En la farmacia das un encargo completo: «busca este nombre en la lista de medicinas, dime lo que diga la lista de precios y, si no está, dime que no lo tienen».

```datos
tablas:
  - nombre: el encargo
    columnas: ['le dices', 'en XLOOKUP']
    filas:
      - ['qué buscar', 'la clave']
      - ['en qué lista', 'dónde buscar']
      - ['qué leer', 'la respuesta']
      - ['si no está', 'el mensaje']
descripcion: Las cuatro partes del encargo. Qué buscar es la clave. En qué lista es dónde buscar. Qué leer es la respuesta. Si no está, el mensaje.
```

## Definición precisa

La función **XLOOKUP** recibe estos argumentos:

1. la clave;
2. la columna o la fila donde se busca;
3. la columna o la fila de la que sale la respuesta, del mismo tamaño que la anterior;
4. lo que se muestra si la clave no está. Es opcional; sin él verás un error (`#N/A`).

Acepta solo la clave exacta sin que se lo pidas. Las dos columnas pueden estar en cualquier orden.

## Ejemplo [1] · Buscar un cliente inexistente

Alguien pregunta por el cliente 99. En Clientes solo hay números del 1 al 5:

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
  seleccionar: A2
descripcion: La hoja Clientes del archivo Tienda, con el número (id), el nombre y el país de cada cliente. El 1 es Ana, de Mexico; el 2, Luis, de Mexico; el 3, Marta, de Spain; el 4, John, de USA, y el 5, Diego, sin país. No hay ningún 99.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=XLOOKUP(99,Clientes!A2:A6,Clientes!B2:B6,"No existe")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
No existe
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XLOOKUP(99,Clientes!A2:A6,Clientes!B2:B6,"No existe")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['No existe', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra No existe y la barra de fórmulas, la fórmula con XLOOKUP.
```

Recorre los números, no encuentra el 99 y muestra el cuarto argumento. Es lo que harías con IFNA, sin escribir otra función.

## Comprueba

¿Qué muestra `=XLOOKUP("Monitor",Productos!B2:B5,Productos!A2:A5)`? En Productos, la columna A guarda los códigos y la B, los nombres.

### Respuesta

Muestra P2, el código del Monitor. Busca en la B y lee en la A, que está a la izquierda. VLOOKUP no puede hacerlo.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XLOOKUP("Monitor",Productos!B2:B5,Productos!A2:A5)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['P2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con una fórmula que busca Monitor en la columna B de Productos y lee la A. A1 muestra P2.
```

## Error frecuente

Señalar dos columnas de distinto tamaño. El cliente 2 existe, y la fórmula tiene su mensaje, pero A1 muestra `#VALUE!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XLOOKUP(2,Clientes!A2:A6,Clientes!B2:B4,"No existe")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#VALUE!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con un rango de cinco celdas para buscar y otro de tres para la respuesta. A1 muestra #VALUE!.'
```

`A2:A6` tiene cinco celdas y `B2:B4`, tres. El mensaje solo sirve para una clave que no aparece, no para una fórmula mal escrita. Haz que los dos rangos empiecen y terminen en las mismas filas: `B2:B6`.

## Para recordar

Dos rangos en lugar de uno: ya no importa qué columna va primero.

## Ejercicio

En la puerta de un concierto preguntas qué asiento tiene cada persona. ¿Qué escribes en E2 para que diga el asiento de quien aparece en D2, o «sin boleto» si no compró, y copiarlo hasta E3? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Concierto
  pestanas: [Asientos]
hoja:
  datos:
    - ['asiento', 'persona', '', 'llega', 'va en']
    - [12, 'Eva', '', 'Nora', '']
    - [15, 'Raúl', '', 'Luis', '']
    - [18, 'Nora', '', '', '']
  pestana: Asientos
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Asientos del archivo Concierto. El asiento 12 es de Eva; el 15, de Raúl, y el 18, de Nora. En la columna D llegan Nora y Luis. La columna E está vacía.
```

### Solución

En E2, `=XLOOKUP(D2,$B$2:$B$4,$A$2:$A$4,"sin boleto")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Concierto
  barra-de-formulas: "=XLOOKUP(D2,$B$2:$B$4,$A$2:$A$4,\"sin boleto\")"
  pestanas: [Asientos]
hoja:
  datos:
    - ['asiento', 'persona', '', 'llega', 'va en']
    - [12, 'Eva', '', 'Nora', 18]
    - [15, 'Raúl', '', 'Luis', 'sin boleto']
    - [18, 'Nora', '', '', '']
  pestana: Asientos
  mostrar: A1:E4
  seleccionar: E2
descripcion: La hoja Asientos con la fórmula copiada hasta E3. Nora va en el 18. Luis muestra sin boleto.
```

Busca en la B y lee en la A. Los dos rangos llevan `$` porque son los mismos en cada copia.
