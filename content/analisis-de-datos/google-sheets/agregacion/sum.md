---
titulo: SUM
orden: 20
ensena: funcion-sum
terminos: [SUM, SUMA]
referencia: https://support.google.com/docs/answer/3093669?hl=es-419
busqueda: [SUM, sumar cantidades, SUMA, sumar un rango, sumar una columna]
---

## Qué aprenderás

A sumar un tramo entero de celdas con SUM, sin escribirlas una por una.

## Para qué sirve

Quieres saber cuántos productos vendió la tienda. Con el signo + tendrías que escribir las ocho cantidades, E2+E3+E4… Con 800 pedidos no terminarías nunca.

## Idea intuitiva

SUM es una canasta: le señalas un tramo del estante y echa dentro todo lo que hay. Las dos fórmulas de abajo suman las cantidades 2, 1, 2 y 1 de Ventas:

```datos
tablas:
  - nombre: dos maneras de sumar
    columnas: [fórmula, muestra]
    filas:
      - ['=E2+E3+E4+E5', '6']
      - ['=SUM(E2:E5)', '6']
    resaltar: {filas: [2]}
descripcion: Dos fórmulas escritas en la hoja Ventas. La que nombra las cuatro celdas, =E2+E3+E4+E5, muestra 6. La resaltada, =SUM(E2:E5), también.
```

## Definición precisa

La función **SUM** (SUMA en español) suma los números de sus argumentos. Cada argumento puede ser un número, una celda o un rango: `=SUM(B2:B5,20)` suma esas cuatro celdas y 20 más.

Dentro de un rango, SUM se salta las celdas vacías y los textos.

## Ejemplo [1] · Sumar cantidades

Las cantidades de los ocho pedidos están en la columna E de Ventas:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: D1:F9
  seleccionar: E2:E9
descripcion: La hoja Ventas del archivo Tienda, con las ocho cantidades seleccionadas, de E2 a E9. Son 2, 1, 2, 1, 3, 2, 1 y 1.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=SUM(Ventas!E2:E9)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
13
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUM(Ventas!E2:E9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['13', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 13 y la barra de fórmulas, =SUM(Ventas!E2:E9).
```

La tienda vendió 13 unidades en ocho pedidos. Los dos puntos señalan el tramo completo, de E2 a E9. Si corriges una cantidad, el total cambia solo.

## Comprueba

¿Qué da `=SUM(Ventas!E2:E4,10)`?

### Respuesta

Da 15. Las tres celdas valen 2, 1 y 2, que suman 5, y el segundo argumento agrega 10.

## Error frecuente

Escribir la unidad junto al número. B4 dice «40 pesos», y el total de la fiesta sale bajo: 450.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Fiesta
  barra-de-formulas: "=SUM(B2:B4)"
  pestanas: [Gastos]
hoja:
  datos:
    - ['gasto', 'precio']
    - ['comida', 300]
    - ['música', 150]
    - ['hielo', '40 pesos']
    - ['total', 450]
  pestana: Gastos
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Gastos del archivo Fiesta. La comida cuesta 300 y la música, 150. En B4, el hielo, está escrito 40 pesos. B5, el total, contiene =SUM(B2:B4) y muestra 450.
```

«40 pesos» es un texto, y SUM se lo salta sin avisar. Escribe solo 40 en B4 y, si quieres ver el signo de pesos, dale formato de moneda. B5 mostrará 490.

## Para recordar

Señala el tramo de una vez, no celda por celda.

Un total más bajo de lo que esperabas suele esconder un texto.

## Ejercicio

Anotas los gastos de una mudanza. ¿Qué escribes en B6 para el total, y cuánto es? En B7 quieres el total sin la comida, con un solo SUM. ¿Qué escribes?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Mudanza
  pestanas: [Gastos]
hoja:
  datos:
    - ['gasto', 'precio']
    - ['camión', 900]
    - ['cajas', 120]
    - ['comida', 180]
    - ['propina', 100]
    - ['total', '']
    - ['sin comida', '']
  pestana: Gastos
  mostrar: A1:B7
  seleccionar: B6
descripcion: La hoja Gastos del archivo Mudanza. El camión cuesta 900; las cajas, 120; la comida, 180, y la propina, 100. B6, el total, y B7, el total sin la comida, están vacías.
```

### Solución

En B6, `=SUM(B2:B5)`, que da 1300. En B7, `=SUM(B2:B3,B5)`, que da 1120: un argumento toma el camión y las cajas, y el otro, la propina.
