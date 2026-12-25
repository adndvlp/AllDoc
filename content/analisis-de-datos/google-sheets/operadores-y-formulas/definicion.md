---
titulo: Operadores y fórmulas
orden: 10
ensena: operador
terminos: [operador, operadores]
referencia: https://support.google.com/docs/answer/46977?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Operadores y fórmulas, calcular importe, operador, partes de una fórmula, cantidad por precio]
---

## Qué aprenderás

A separar una fórmula en sus piezas: los valores que toma y el signo que dice qué hacer con ellos.

## Para qué sirve

Alguien te comparte una hoja con `=Ventas!E2*Ventas!F2` y te pregunta qué calcula. De corrido parece una clave secreta. Pieza por pieza se entiende, y así también escribirás las tuyas.

## Idea intuitiva

Una fórmula es una frase corta: «cantidad por precio». Tiene dos cosas, la cantidad y el precio, y una palabra que dice qué hacer con ellas, «por». En la fórmula, esa palabra es un signo.

```datos
tablas:
  - nombre: la fórmula, por piezas
    columnas: [pieza, se lee]
    filas:
      - ['=', calcula]
      - [Ventas!E2, 'la cantidad, 2']
      - ['*', por]
      - [Ventas!F2, 'el precio, 100']
    resaltar: {filas: [3]}
descripcion: La fórmula =Ventas!E2*Ventas!F2 tiene cuatro piezas. El signo igual se lee calcula; Ventas!E2 es la cantidad, 2; el asterisco, resaltado, se lee por; Ventas!F2 es el precio, 100.
```

## Definición precisa

Un **operador** es un signo que dice qué hacer con los valores que tiene a los lados. El asterisco (`*`), por ejemplo, los multiplica. Cada valor puede ser una referencia, como `Ventas!E2`, o una constante, como 100. El signo igual del principio no es un operador: avisa a Google Sheets de que lo que sigue es una fórmula.

Hay operadores para hacer cuentas, para comparar y para unir textos. Los verás en las fichas que siguen.

## Ejemplo [1] · Calcular el importe de un pedido

El pedido 101 está en la fila 2 de Ventas. Su cantidad es E2 y su precio, F2:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: D1:F3
  seleccionar: E2
descripcion: La hoja Ventas del archivo Tienda. En la fila 2, la del pedido 101, la cantidad E2 es 2 y el precio F2 es 100.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Ventas!E2*Ventas!F2
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
200
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!E2*Ventas!F2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['200', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 200 y la barra de fórmulas, =Ventas!E2*Ventas!F2.
```

La fórmula lee la cantidad, 2, y el precio, 100. El operador los multiplica: 2 × 100 = 200, el importe del pedido.

## Comprueba

En `=B2+5`, ¿cuál es el operador? ¿Qué tiene a cada lado?

### Respuesta

El operador es +. A su izquierda hay una referencia, B2, y a su derecha, una constante, 5.

## Error frecuente

Pulsar Entrar con la fórmula a medias. Si escribes `=Ventas!E2*` y te detienes, la celda muestra `#ERROR!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!E2*'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#ERROR!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con la fórmula a medias. A1 muestra #ERROR! y la barra de fórmulas, =Ventas!E2*, sin nada después del asterisco.'
```

Al asterisco le falta el valor de la derecha, y Google Sheets no entiende la fórmula. Haz doble clic en la celda, agrega `Ventas!F2` al final y pulsa Entrar.

## Para recordar

Para entender una fórmula ajena, busca primero sus operadores.

Si cambias solo el operador, los mismos datos responden a otra pregunta.

## Ejercicio

En la hoja Salida anotas lo que cuesta ir al cine. B5 contiene `=B2*B3+B4`. ¿Qué operadores usa? Di con palabras lo que calcula y comprueba el número.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cine
  barra-de-formulas: "=B2*B3+B4"
  pestanas: [Salida]
hoja:
  datos:
    - ['dato', 'valor']
    - ['entradas', 3]
    - ['precio', 45]
    - ['palomitas', 20]
    - ['total', 155]
  pestana: Salida
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Salida del archivo Cine. B2 son 3 entradas, B3 es el precio, 45, y B4 son las palomitas, 20. B5, seleccionada, muestra 155, y la barra de fórmulas, =B2*B3+B4.
```

### Solución

Usa dos: * y +. Multiplica las entradas por su precio y suma las palomitas. 3 × 45 = 135, y 135 + 20 = 155.
