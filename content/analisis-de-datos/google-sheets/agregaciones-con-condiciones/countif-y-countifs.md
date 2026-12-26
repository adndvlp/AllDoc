---
titulo: COUNTIF y COUNTIFS
orden: 30
ensena: funcion-countifs
terminos: [COUNTIFS, CONTAR.SI.CONJUNTO]
referencia: https://support.google.com/docs/answer/3256550?hl=es-419
busqueda: [COUNTIF y COUNTIFS, contar pedidos web completados, CONTAR.SI.CONJUNTO, contar con varias condiciones, contar con dos criterios]
---

## Qué aprenderás

A contar las filas que cumplen varias condiciones a la vez.

## Para qué sirve

Cada pedido por internet que se completa necesita una caja de envío. ¿Cuántas cajas compras? COUNTIF cuenta los pedidos por internet, o los completados, pero no los que son las dos cosas.

## Idea intuitiva

En un cajón buscas camisetas azules de talla M. Las miras una por una, y solo cuentas la que es azul y además M.

```datos
tablas:
  - nombre: el cajón de camisetas
    columnas: [color, talla, ¿cuenta?]
    filas:
      - [azul, M, sí]
      - [azul, L, no]
      - [roja, M, no]
      - [azul, M, sí]
    resaltar: {filas: [1, 4]}
descripcion: Cuatro camisetas. Las dos resaltadas son azules y de talla M, y cuentan. Una azul es de talla L y una de talla M es roja. Esas dos no cuentan.
```

## Definición precisa

La función **COUNTIFS** (CONTAR.SI.CONJUNTO en español) cuenta las filas que cumplen todos los criterios. Recibe parejas: un rango y su criterio, otro rango y el suyo. Delante no lleva nada más, porque no suma.

Todos los rangos deben tener el mismo número de filas y de columnas.

## Ejemplo [1] · Contar pedidos web completados

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: H1:I9
  seleccionar: H2:I9
descripcion: La hoja Ventas con el estado y el canal de los ocho pedidos seleccionados, de H2 a I9. Las filas 2, 4, 7 y 8 dicen completed y web. Las filas 3 y 6, completed y store. La fila 5 dice cancelled y web, y la 9, cancelled y store.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=COUNTIFS(Ventas!H2:H9,"completed",Ventas!I2:I9,"web")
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
  barra-de-formulas: '=COUNTIFS(Ventas!H2:H9,"completed",Ventas!I2:I9,"web")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['4', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 4 y la barra de fórmulas, la fórmula con COUNTIFS.
```

La primera pareja mira el estado, en la columna H, y la segunda, el canal, en la I. Hay seis pedidos completados y cinco de internet, pero solo cuatro son las dos cosas: los de las filas 2, 4, 7 y 8. Compras cuatro cajas.

## Comprueba

Con los mismos ocho pedidos, ¿qué da `=COUNTIFS(Ventas!H2:H9,"cancelled",Ventas!I2:I9,"store")`?

### Respuesta

Da 1. Hay dos cancelados, los de las filas 5 y 9, pero solo el de la 9 se compró en el local.

## Error frecuente

Sumar dos COUNTIF. El resultado es 11, y la tienda solo tiene ocho pedidos:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNTIF(Ventas!H2:H9,"completed")+COUNTIF(Ventas!I2:I9,"web")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['11', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula =COUNTIF(Ventas!H2:H9,"completed")+COUNTIF(Ventas!I2:I9,"web"). A1 muestra 11.
```

Son 6 completados más 5 de internet. Los cuatro que son las dos cosas se contaron dos veces, y también entraron los que solo son una. Pon los dos criterios dentro de un mismo COUNTIFS.

## Para recordar

Si tu pregunta lleva una «y», hace falta otra pareja.

Un recuento mayor que la lista delata un error.

## Ejercicio

Un refugio anota sus animales. ¿Qué escribes en C8 para contar los perros vacunados? ¿Y en C9 para contar, de esos, solo los chicos? ¿Cuántos son?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Refugio
  pestanas: [Animales]
hoja:
  datos:
    - ['animal', 'tamaño', 'vacuna']
    - ['perro', 'grande', 'sí']
    - ['gato', 'chico', 'sí']
    - ['perro', 'chico', 'no']
    - ['perro', 'grande', 'no']
    - ['gato', 'chico', 'sí']
    - ['perro', 'chico', 'sí']
    - ['con vacuna', '', '']
    - ['y chicos', '', '']
  pestana: Animales
  mostrar: A1:C9
  seleccionar: C8
descripcion: La hoja Animales del archivo Refugio. Son perro grande con vacuna, gato chico con vacuna, perro chico sin vacuna, perro grande sin vacuna, gato chico con vacuna y perro chico con vacuna. C8, la de los perros vacunados, y C9, la de los que además son chicos, están vacías.
```

### Solución

En C8, `=COUNTIFS(A2:A7,"perro",C2:C7,"sí")`, que da 2. En C9 agregas una pareja: `=COUNTIFS(A2:A7,"perro",C2:C7,"sí",B2:B7,"chico")`, que da 1, el de la fila 7. El orden de las parejas no cambia el resultado.
