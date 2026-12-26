---
titulo: PRODUCT
orden: 85
ensena: funcion-product
terminos: [PRODUCT, PRODUCTO]
referencia: https://support.google.com/docs/answer/3093502?hl=es-419
busqueda: [PRODUCT, PRODUCTO, multiplicar un rango, multiplicar varias celdas]
---

## Qué aprenderás

A multiplicar todos los números de un rango con una función.

## Para qué sirve

Para saber cuánto cabe en una caja multiplicas largo, ancho y alto. Si las tres medidas están juntas en la hoja, puedes señalarlas de una vez, sin escribir un * entre cada dos.

## Idea intuitiva

SUM pone un + entre los números del rango. PRODUCT pone un *. Con 2, 3 y 4 en las celdas B2, B3 y B4:

```datos
tablas:
  - nombre: el mismo rango
    columnas: [función, cuenta, da]
    filas:
      - ['SUM(B2:B4)', 2+3+4, '9']
      - ['PRODUCT(B2:B4)', 2*3*4, '24']
    resaltar: {filas: [2]}
descripcion: Dos funciones con el mismo rango, que contiene 2, 3 y 4. SUM(B2:B4) hace 2+3+4 y da 9. PRODUCT(B2:B4), resaltada, hace 2*3*4 y da 24.
```

## Definición precisa

La función **PRODUCT** (PRODUCTO en español) multiplica los números de todos sus argumentos y devuelve el resultado. Cada argumento puede ser un número, una celda o un rango. Dentro de un rango se salta las celdas vacías.

## Ejemplo [1] · Multiplicar cantidad y precio

En la fila 2 de Ventas, la cantidad del primer pedido está en E2 y su precio, al lado, en F2:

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
  seleccionar: E2:F2
descripcion: La hoja Ventas del archivo Tienda, con E2 y F2 seleccionadas. La cantidad E2 es 2 y el precio F2 es 100.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=PRODUCT(Ventas!E2:F2)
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
  barra-de-formulas: '=PRODUCT(Ventas!E2:F2)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['200', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 200 y la barra de fórmulas, =PRODUCT(Ventas!E2:F2).
```

2 × 100 = 200, el importe del pedido. Con dos celdas, `=Ventas!E2*Ventas!F2` es igual de cómodo. PRODUCT ahorra trabajo cuando son muchas.

## Comprueba

En la fila 4, la cantidad es 2 y el precio, 300. ¿Qué da `=PRODUCT(Ventas!E4:F4)`?

### Respuesta

600, que es 2 × 300.

## Error frecuente

Fiarte del resultado cuando falta un dato. Las tablas no tienen precio todavía, y D3 muestra 8, como si costaran 8 en total:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Obra
  barra-de-formulas: "=PRODUCT(B3:C3)"
  pestanas: [Material]
hoja:
  datos:
    - ['material', 'piezas', 'precio', 'importe']
    - ['tornillos', 50, 2, 100]
    - ['tablas', 8, '', 8]
  pestana: Material
  mostrar: A1:D3
  seleccionar: D3
descripcion: La hoja Material del archivo Obra. Son 50 tornillos a 2, con un importe de 100. Son 8 tablas, y su precio, C3, está vacío. D3 contiene =PRODUCT(B3:C3) y muestra 8.
```

PRODUCT se salta C3 y devuelve lo único que encuentra, las 8 piezas. Con `=B3*C3` verías 0, que llama más la atención. Escribe el precio en C3 y el importe será el correcto.

## Para recordar

Donde SUM suma, PRODUCT multiplica.

Una celda vacía cambia el resultado sin dar error.

## Ejercicio

Un edificio tiene 4 pisos, 6 departamentos en cada piso y 3 ventanas en cada departamento. ¿Qué escribes en B5 para saber cuántas ventanas hay? Limpiar cada una cuesta 5. ¿Qué agregas a la fórmula para saber cuánto cuesta limpiarlas todas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Edificio
  pestanas: [Ventanas]
hoja:
  datos:
    - ['dato', 'cuántos']
    - ['pisos', 4]
    - ['por piso', 6]
    - ['ventanas', 3]
    - ['total', '']
  pestana: Ventanas
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Ventanas del archivo Edificio. B2 son 4 pisos; B3, 6 departamentos por piso, y B4, 3 ventanas por departamento. B5, el total, está vacía.
```

### Solución

`=PRODUCT(B2:B4)`, que da 72: 4 × 6 = 24 departamentos, y 24 × 3 = 72 ventanas. Con otro argumento, `=PRODUCT(B2:B4,5)`, da 360.
