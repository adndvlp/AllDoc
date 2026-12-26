---
titulo: COUNTUNIQUE
orden: 70
ensena: funcion-countunique
terminos: [COUNTUNIQUE]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/3093405?hl=es-419
busqueda: [COUNTUNIQUE, contar compradores con pedidos, contar valores distintos, contar sin repetir]
---

## Qué aprenderás

A contar cuántos valores diferentes hay en una lista con repetidos.

## Para qué sirve

Seis pedidos no son seis clientes: algunos compran más de una vez. Quieres saber cuántas personas distintas te compraron.

## Idea intuitiva

Al pasar lista, cada nombre se cuenta la primera vez que aparece. Las demás veces ya está contado.

```datos
tablas:
  - nombre: pasar lista
    columnas: [nombre, ¿se cuenta?]
    filas:
      - [Ana, sí]
      - [Luis, sí]
      - [Ana, 'no, ya está']
      - [Marta, sí]
descripcion: Una lista de cuatro nombres. Ana se cuenta. Luis se cuenta. La segunda Ana no, porque ya está. Marta se cuenta. Son tres nombres diferentes.
```

## Definición precisa

La función **COUNTUNIQUE** dice cuántos valores diferentes hay en un rango. Cada valor cuenta una sola vez, aunque se repita. En la ayuda de Google en español conserva su nombre en inglés.

## Ejemplo [1] · Contar compradores con pedidos

Esta función no funciona en el archivo de práctica del curso. Pruébala en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Clientela. Escribe esta tabla empezando en A1:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Clientela]
hoja:
  datos:
    - ['pedido', 'cliente']
    - [1, 'Ana']
    - [2, 'Luis']
    - [3, 'Ana']
    - [4, 'Marta']
    - [5, 'Luis']
    - [6, 'Eva']
    - ['distintos', '']
  pestana: Clientela
  mostrar: A1:B8
  seleccionar: B8
descripcion: La hoja Clientela del archivo Papelería. Los pedidos 1 a 6 son de Ana, Luis, Ana, Marta, Luis y Eva. A8 dice distintos y B8 está seleccionada y vacía.
```

2. En B8 escribe esta fórmula y pulsa Entrar:

```excel
=COUNTUNIQUE(B2:B7)
```

3. Vuelve a hacer clic en B8.

### Resultado

```text
4
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=COUNTUNIQUE(B2:B7)"
  pestanas: [Clientela]
hoja:
  datos:
    - ['pedido', 'cliente']
    - [1, 'Ana']
    - [2, 'Luis']
    - [3, 'Ana']
    - [4, 'Marta']
    - [5, 'Luis']
    - [6, 'Eva']
    - ['distintos', 4]
  pestana: Clientela
  mostrar: A1:B8
  seleccionar: B8
descripcion: La hoja Clientela después de pulsar Entrar y volver a B8. La celda muestra 4 y la barra de fórmulas, =COUNTUNIQUE(B2:B7).
```

Ana, Luis, Marta y Eva: cuatro personas para seis pedidos. COUNTA daría 6, porque cuenta también los repetidos.

## Comprueba

¿Qué da `=COUNTUNIQUE(5,5,7,5)`?

### Respuesta

Da 2: los valores diferentes son 5 y 7.

## Error frecuente

Escribir a la misma persona de dos maneras. Compraron dos personas, pero B5 muestra 3:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Quiosco
  barra-de-formulas: "=COUNTUNIQUE(B2:B4)"
  pestanas: [Compras]
hoja:
  datos:
    - ['compra', 'cliente']
    - [1, 'Ana']
    - [2, 'Luis']
    - [3, 'Ana López']
    - ['distintos', 3]
  pestana: Compras
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Compras del archivo Quiosco. Las tres compras son de Ana, Luis y Ana López, que es la misma Ana. B5 contiene =COUNTUNIQUE(B2:B4) y muestra 3.
```

La función compara lo que está escrito y no sabe quién es quién. Escribe Ana en B4, como en B2, y B5 mostrará 2. Por eso muchas tiendas dan a cada cliente un número, que siempre se escribe igual.

## Para recordar

Cuántas ventas y cuántos compradores son preguntas distintas.

Un nombre escrito de dos formas cuenta por dos.

## Ejercicio

Una biblioteca anota cada préstamo. ¿Qué escribes en B8 para saber cuántos libros distintos se prestaron? ¿Y en B9, en una sola fórmula, para saber cuántas veces salió cada libro en promedio? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Biblioteca
  pestanas: [Préstamos]
hoja:
  datos:
    - ['día', 'libro']
    - [1, 'Atlas']
    - [1, 'Recetas']
    - [2, 'Atlas']
    - [4, 'Cuentos']
    - [5, 'Recetas']
    - [6, 'Atlas']
    - ['distintos', '']
    - ['promedio', '']
  pestana: Préstamos
  mostrar: A1:B9
  seleccionar: B8
descripcion: La hoja Préstamos del archivo Biblioteca. Se prestaron Atlas y Recetas el día 1; Atlas, el 2; Cuentos, el 4; Recetas, el 5, y Atlas, el 6. B8, la de libros distintos, y B9, la del promedio, están vacías.
```

### Solución

En B8, `=COUNTUNIQUE(B2:B7)`, que da 3: Atlas, Recetas y Cuentos. En B9, `=COUNTA(B2:B7)/COUNTUNIQUE(B2:B7)`: 6 préstamos ÷ 3 libros = 2.
