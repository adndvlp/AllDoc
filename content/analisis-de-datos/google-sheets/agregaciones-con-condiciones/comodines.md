---
titulo: Comodines
orden: 65
ensena: comodin
terminos: [comodín, comodines]
referencia: https://support.google.com/docs/answer/3093480?hl=es-419
busqueda: [Comodines, asterisco, signo de interrogación, buscar una parte del texto, empieza por, contiene, virgulilla]
---

## Qué aprenderás

A buscar textos de los que solo conoces una parte.

## Para qué sirve

Quieres contar los productos cuyo nombre empieza por Mo. `=COUNTIF(Productos!B2:B5,"Mo")` contesta 0, porque ningún producto se llama Mo a secas.

## Idea intuitiva

En algunos juegos de cartas, el comodín vale por la carta que te falta. Aquí vale por las letras que no conoces:

```datos
tablas:
  - nombre: qué acepta cada pista
    columnas: [criterio, acepta, no acepta]
    filas:
      - ['sol*', 'sol, soldado', 'girasol']
      - ['*sol', 'sol, girasol', 'soldado']
      - ['?ol', 'sol, gol', 'girasol']
descripcion: Tres pistas. El asterisco al final acepta sol y soldado. El asterisco al principio acepta sol y girasol. El signo de interrogación al principio acepta sol y gol, pero no girasol, porque vale por una sola letra.
```

## Definición precisa

Un **comodín** es un signo que, dentro de un criterio, ocupa el lugar de otras letras, números o signos. Hay dos:

- el asterisco, `*`, vale por los que sean: varios, uno o ninguno;
- el signo de interrogación, `?`, vale justo por uno.

Puedes usarlos en SUMIF, SUMIFS, COUNTIF y COUNTIFS, y solo para buscar textos.

## Ejemplo [empieza-por] · Contar productos que empiezan por Mo

Los nombres están en la columna B de Productos:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Productos
  mostrar: A1:C5
  seleccionar: B2:B5
descripcion: La hoja Productos del archivo Tienda, con los cuatro nombres seleccionados, de B2 a B5. Son Mouse, Monitor, Lampara y Silla.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=COUNTIF(Productos!B2:B5,"Mo*")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
2
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNTIF(Productos!B2:B5,"Mo*")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2 y la barra de fórmulas, =COUNTIF(Productos!B2:B5,"Mo*").
```

Son Mouse y Monitor. El asterisco ocupa el lugar de «use» en uno y de «nitor» en el otro.

## Comprueba

En Productos, la columna A guarda los códigos P1, P2, P3 y P4. ¿Qué da `=COUNTIF(Productos!A2:A5,"P?")`? ¿Contaría un código P10?

### Respuesta

Da 4. P10 no contaría: después de la P tiene dos cifras, y el signo de interrogación vale por una.

## Error frecuente

Usar un asterisco a cada lado sin pensar qué más dejas pasar. La cafetería tiene dos panes, y B6 muestra 3:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cafetería
  barra-de-formulas: "=COUNTIF(A2:A5,\"*pan*\")"
  pestanas: [Menú]
hoja:
  datos:
    - ['plato', 'precio']
    - ['pan', 10]
    - ['pan dulce', 15]
    - ['empanada', 30]
    - ['sopa', 45]
    - ['panes', 3]
  pestana: Menú
  mostrar: A1:B6
  seleccionar: B6
descripcion: La hoja Menú del archivo Cafetería. Los platos son pan, pan dulce, empanada y sopa. B6 contiene una fórmula con COUNTIF que busca pan entre dos asteriscos, y muestra 3.
```

`"*pan*"` acepta pan en cualquier sitio, también en medio de «empanada». Quita el primer asterisco: `"pan*"` pide que el nombre empiece así, y B6 mostrará 2.

## Nota

Si buscas un asterisco o un signo de interrogación de verdad, escribe delante una virgulilla, `~`: `"~*"` busca un asterisco y `"~?"`, un signo de interrogación.

## Para recordar

Cuantas menos letras escribes, más cosas acepta.

El comodín va siempre dentro de las comillas.

## Ejercicio

Una librería pone a cada libro un código: INF para los infantiles, NOV para las novelas y POE para la poesía. ¿Qué escribes en B7 para contar los infantiles? ¿Y en B8 para sumar las copias de todas las novelas? ¿Qué cuenta `=COUNTIF(A2:A6,"*-0?")`?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Librería
  pestanas: [Estante]
hoja:
  datos:
    - ['código', 'copias']
    - ['INF-01', 3]
    - ['NOV-12', 5]
    - ['INF-07', 2]
    - ['POE-03', 1]
    - ['NOV-08', 4]
    - ['infantiles', '']
    - ['novelas', '']
  pestana: Estante
  mostrar: A1:B8
  seleccionar: B7
descripcion: La hoja Estante del archivo Librería. Los códigos y sus copias son INF-01, 3; NOV-12, 5; INF-07, 2; POE-03, 1, y NOV-08, 4. B7, la de los infantiles, y B8, la de las copias de novelas, están vacías.
```

### Solución

En B7, `=COUNTIF(A2:A6,"INF*")`, que da 2. En B8, `=SUMIF(A2:A6,"NOV*",B2:B6)`, que da 9: 5 + 4. La última cuenta los códigos cuyo número empieza por 0, y da 4: todos menos NOV-12.
