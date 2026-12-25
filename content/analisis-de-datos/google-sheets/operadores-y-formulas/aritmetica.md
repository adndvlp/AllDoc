---
titulo: Aritmética
orden: 20
ensena: operador-aritmetico
terminos: [operador aritmético, operadores aritméticos, potencia, potencias]
referencia: https://support.google.com/docs/answer/3093973?hl=es-419
busqueda: [Aritmética, calcular utilidad, sumar, restar, multiplicar, dividir, potencia, elevar al cuadrado, '#DIV/0!']
---

## Qué aprenderás

A sumar, restar, multiplicar, dividir y elevar a una potencia con signos del teclado.

## Para qué sirve

La tienda cobró 200 por un pedido, pero los productos le costaron 120. Quieres que la hoja calcule cuánto ganó, y que lo haga igual con cualquier otro pedido.

## Idea intuitiva

Es una calculadora escrita. Como el teclado no tiene × ni ÷, se usan * y /. El quinto signo, ^, multiplica un número por sí mismo.

```datos
tablas:
  - nombre: cinco signos
    columnas: [tecla, hace, ejemplo]
    filas:
      - ['+', suma, '=3+2 → 5']
      - ['-', resta, '=3-2 → 1']
      - ['*', multiplica, '=3*2 → 6']
      - ['/', divide, '=6/2 → 3']
      - ['^', eleva, '=3^2 → 9']
descripcion: Cinco signos con un ejemplo cada uno. Más suma, 3 más 2 da 5. Menos resta, 3 menos 2 da 1. Asterisco multiplica, 3 por 2 da 6. Barra divide, 6 entre 2 da 3. El acento circunflejo eleva, 3 elevado a 2 da 9.
```

## Definición precisa

Los **operadores aritméticos** hacen una cuenta con dos números y devuelven otro número: `+` suma, `-` resta, `*` multiplica, `/` divide y `^` eleva a una potencia.

En una **potencia**, el número de la derecha dice cuántas veces se usa el de la izquierda en la multiplicación. `3^2` es 3 × 3 = 9 y `3^3` es 3 × 3 × 3 = 27.

## Ejemplo [1] · Calcular la utilidad de un pedido

La utilidad es lo que queda del importe después de restar el costo. En la fila 2 de Ventas, el importe es J2 y el costo de todas las unidades, K2:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: I1:K3
  seleccionar: J2
descripcion: La hoja Ventas del archivo Tienda. En la fila 2, el importe J2 es 200 y el costo total K2 es 120.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Ventas!J2-Ventas!K2
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
80
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!J2-Ventas!K2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['80', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 80 y la barra de fórmulas, =Ventas!J2-Ventas!K2.
```

200 − 120 = 80. A la izquierda va el importe y a la derecha, lo que le quitas. Al revés daría −80, como si la tienda hubiera perdido dinero.

## Comprueba

El pedido 102 está en la fila 3. Su importe es 300 y su costo, 180. ¿Qué fórmula da su utilidad? ¿Cuánto es?

### Respuesta

`=Ventas!J3-Ventas!K3`, que da 120.

## Error frecuente

Dividir entre una celda vacía. En esta hoja, D3 contiene `=B3/C3` y muestra `#DIV/0!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Reparto
  barra-de-formulas: "=B3/C3"
  pestanas: [Entregas, Cajas]
hoja:
  datos:
    - ['caja', 'costo', 'piezas', 'por pieza']
    - ['A', 120, 8, 15]
    - ['B', 90, '', '#DIV/0!']
  pestana: Cajas
  mostrar: A1:D3
  seleccionar: D3
descripcion: 'La hoja Cajas. La caja A costó 120, trae 8 piezas y cada una sale en 15. La caja B costó 90 y la celda de sus piezas, C3, está vacía. D3 contiene =B3/C3 y muestra #DIV/0!'
```

En una cuenta, una celda vacía vale 0, y no se puede dividir entre 0. Escribe en C3 cuántas piezas trae la caja. Con 6, D3 muestra 15.

## Nota

Si pulsas la tecla del signo ^ y no aparece nada, pulsa después la barra espaciadora. En muchos teclados en español, ese signo espera a la tecla siguiente.

## Para recordar

Al restar y al dividir importa qué número va primero.

Elevar no es multiplicar por el segundo número: 3^2 es 9, no 6.

## Ejercicio

Un huerto cuadrado mide 4 metros de lado y tienes 160 semillas. La superficie de un cuadrado es el lado multiplicado por sí mismo. ¿Qué escribes en B4, con el signo ^, y qué muestra? ¿Y en B5, para saber cuántas semillas van en cada metro cuadrado?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Huerto
  pestanas: [Siembra]
hoja:
  datos:
    - ['dato', 'valor']
    - ['lado', 4]
    - ['semillas', 160]
    - ['superficie', '']
    - ['por metro', '']
  pestana: Siembra
  mostrar: A1:B5
  seleccionar: B4
descripcion: La hoja Siembra del archivo Huerto. B2, el lado, es 4 y B3, las semillas, 160. B4, la superficie, y B5, las semillas por metro cuadrado, están vacías.
```

### Solución

En B4, `=B2^2`: 4 × 4 = 16 metros cuadrados. En B5, `=B3/B4`: 160 ÷ 16 = 10 semillas en cada uno.
