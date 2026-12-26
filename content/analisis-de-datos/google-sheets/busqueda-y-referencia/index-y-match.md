---
titulo: INDEX y MATCH
orden: 70
ensena: buscar-por-posicion
terminos: [INDEX y MATCH]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/index, analisis-de-datos/google-sheets/busqueda-y-referencia/match]
referencia: https://support.google.com/docs/answer/3098242?hl=es-419
busqueda: [INDEX y MATCH, buscar país por id, INDICE y COINCIDIR, búsqueda con dos funciones, buscar a la izquierda]
---

## Qué aprenderás

A buscar con una clave juntando dos funciones: una averigua el lugar y la otra lee lo que hay ahí.

## Para qué sirve

XLOOKUP hace esto mismo en un solo paso. Pero hay muchas hojas que se escribieron antes de que existiera, y buscan así. Para leerlas o corregirlas necesitas saber qué hace cada mitad.

## Idea intuitiva

En la pared hay dos listas de una rifa, en el mismo orden: los ganadores y los premios. Te buscas en la primera y eres el segundo. Vas a la otra y miras el segundo premio.

```datos
tablas:
  - nombre: la rifa
    columnas: ['lugar', 'ganador', 'premio']
    filas:
      - ['1', 'Eva', 'radio']
      - ['2', 'tú', 'bicicleta']
      - ['3', 'Nora', 'libro']
    resaltar: {filas: [2]}
descripcion: Las dos listas de la rifa. Eva, la primera, gana una radio. Tú, en el lugar 2, que está resaltado, una bicicleta. Nora, la tercera, un libro.
```

## Definición precisa

En una búsqueda con **INDEX y MATCH**, MATCH va dentro de INDEX, donde INDEX espera el número de fila. Primero se calcula la función de dentro, y su resultado lo usa la de fuera.

- MATCH busca la clave y da su lugar.
- INDEX lee el dato que está en ese lugar de otra columna.

Las dos columnas tienen que empezar y terminar en las mismas filas.

## Ejemplo [1] · Buscar país por ID

¿De qué país es el cliente 3?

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
  seleccionar: A4
descripcion: La hoja Clientes del archivo Tienda, con el número (id), el nombre y el país de cada cliente. El 1 es Ana, de Mexico; el 2, Luis, de Mexico; el 3, Marta, de Spain; el 4, John, de USA, y el 5, Diego, sin país. A4, el cliente 3, está seleccionada.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=INDEX(Clientes!C2:C6,MATCH(3,Clientes!A2:A6,0))
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Spain
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=INDEX(Clientes!C2:C6,MATCH(3,Clientes!A2:A6,0))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Spain', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Spain, que es España, y la barra de fórmulas, la fórmula con INDEX y MATCH.
```

Léela desde dentro. `MATCH(3,Clientes!A2:A6,0)` da 3, porque ese cliente está en el tercer lugar. Entonces INDEX lee el tercer dato de C2:C6, que es Spain (España).

En esta lista, el número del cliente y su lugar coinciden por casualidad. Si los clientes empezaran en el 10, los lugares seguirían empezando en el 1.

## Comprueba

En `=INDEX(Productos!A2:A5,MATCH("Silla",Productos!B2:B5,0))`, ¿qué da MATCH y qué muestra la fórmula entera?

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
  seleccionar: B5
descripcion: La hoja Productos del archivo Tienda. Cada fila tiene el código (id), el nombre, la categoría y el precio. P1 es Mouse y cuesta 100; P2, Monitor, 300; P3, Lampara, 200, y P4, Silla, 500. B5, Silla, está seleccionada.
```

### Respuesta

MATCH da 4, y la fórmula muestra P4. Lee la columna A, que está a la izquierda de la clave.

## Error frecuente

Empezar una columna en el título y la otra en los datos. Aquí la primera es `C1:C6`, y el cliente 3 aparece en otro país, sin ningún aviso:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=INDEX(Clientes!C1:C6,MATCH(3,Clientes!A2:A6,0))'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Mexico', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con una fórmula cuyo primer rango empieza en C1. A1 muestra Mexico en lugar de Spain.
```

MATCH da 3, pero contado desde C1 el tercero es el país de Luis. Haz que las dos empiecen en la fila 2.

## Para recordar

MATCH dice dónde; INDEX dice qué.

## Ejercicio

En una ferretería, cada pieza está en un cajón. ¿Qué escribes en E2 para saber en qué cajón está la pieza que se escribe en D2? ¿Qué da cada función con «tuerca»? ¿Serviría VLOOKUP con el rango A2:B5?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Ferretería
  pestanas: [Cajones]
hoja:
  datos:
    - ['cajón', 'pieza', '', 'buscas', 'cajón']
    - [12, 'tornillo', '', 'tuerca', '']
    - [7, 'clavo', '', '', '']
    - [9, 'tuerca', '', '', '']
    - [4, 'gancho', '', '', '']
  pestana: Cajones
  mostrar: A1:E5
  seleccionar: E2
descripcion: La hoja Cajones del archivo Ferretería. En el cajón 12 hay tornillos; en el 7, clavos; en el 9, tuercas, y en el 4, ganchos. En la columna B, cada pieza está escrita en singular. D2 dice tuerca y E2 está vacía.
```

### Solución

En E2, `=INDEX(A2:A5,MATCH(D2,B2:B5,0))`. MATCH da 3, el lugar de la tuerca, e INDEX muestra 9, su cajón.

VLOOKUP no serviría: busca en la primera columna, la de los cajones, y solo lee hacia la derecha.
