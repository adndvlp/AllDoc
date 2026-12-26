---
titulo: Funciones lógicas
orden: 10
ensena: funcion-logica
terminos: [función lógica, funciones lógicas]
anticipa: [funcion-if]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/table/25273?hl=es-419
busqueda: [Funciones lógicas, clasificar un importe, condición, decidir con una fórmula, sí o no]
---

## Qué aprenderás

A convertir una respuesta de sí o no en algo que cualquiera entienda.

## Para qué sirve

La tienda envuelve para regalo los pedidos de 500 o más. Con `=Ventas!J4>=500`, la hoja contesta TRUE. Pero quien empaca no quiere leer TRUE; quiere leer «Alto» o «Normal».

## Idea intuitiva

En la mesa de empaque hay una regla: si el pedido llega a 500, papel de regalo; si no, una bolsa. Primero contestas la pregunta y después haces lo que toca.

```datos
tablas:
  - nombre: de la pregunta al empaque
    columnas: [importe, ¿llega a 500?, empaque]
    filas:
      - [600, 'TRUE', papel]
      - [100, 'FALSE', bolsa]
descripcion: Dos pedidos. El de 600 llega a 500, la respuesta es TRUE y lleva papel de regalo. El de 100 no llega, la respuesta es FALSE y va en una bolsa.
```

## Definición precisa

Una **función lógica** es la que recibe respuestas TRUE o FALSE, o las devuelve. Unas eligen qué mostrar según la respuesta. Otras juntan varias respuestas en una sola.

La más usada es IF, que elige entre dos resultados. Su ficha es la siguiente; aquí basta con ver qué hace.

## Ejemplo [1] · Clasificar un importe

El importe del pedido 103 está en J4 y vale 600:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: H1:J4
  seleccionar: J4
descripcion: La hoja Ventas del archivo Tienda. En la fila 4, la del pedido 103, el estado dice completed y el importe J4, seleccionado, es 600.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=IF(Ventas!J4>=500,"Alto","Normal")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Alto
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IF(Ventas!J4>=500,"Alto","Normal")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Alto', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Alto y la barra de fórmulas, la fórmula con IF.
```

La fórmula tiene tres partes, separadas por comas: la pregunta, lo que muestra si es que sí y lo que muestra si es que no. Como 600 llega a 500, la respuesta es TRUE y sale el primer texto. En la fórmula los textos van entre comillas; en la celda aparecen sin ellas.

## Comprueba

J5 vale 100. ¿Qué mostraría la misma fórmula con J5 en lugar de J4?

### Respuesta

Normal. 100 no llega a 500, la respuesta es FALSE y sale el segundo texto.

## Error frecuente

Poner una celda donde va la pregunta. Con `=IF(Ventas!H4,"Alto","Normal")`, A1 muestra `#VALUE!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IF(Ventas!H4,"Alto","Normal")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#VALUE!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con la celda H4 en el lugar de la pregunta. A1 muestra el error #VALUE!.'
```

H4 dice completed, y un texto no es un sí ni un no. Completa la pregunta con una comparación: `Ventas!H4="completed"`.

## Para recordar

La hoja contesta TRUE o FALSE; tú decides cómo se lo cuentas a quien lee.

## Ejercicio

Tienes tres aparatos y su batería, del 0 al 100. En C2 escribes `=IF(B2<30,"cargar","listo")` y la copias hasta C4. ¿Qué pregunta hace la fórmula? ¿Qué se contesta en cada fila, y qué muestran las tres celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Aparatos
  pestanas: [Batería]
hoja:
  datos:
    - ['aparato', 'batería', '¿cargar o listo?']
    - ['teléfono', 25, '']
    - ['reloj', 30, '']
    - ['tableta', 80, '']
  pestana: Batería
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Batería del archivo Aparatos. El teléfono tiene 25; el reloj, 30, y la tableta, 80. La columna C está vacía; su título pregunta si cargar o listo.
```

### Solución

Pregunta si a la batería le queda menos de 30. En el teléfono se contesta TRUE, y en los otros dos, FALSE. C2 muestra cargar; C3 y C4, listo. El reloj tiene 30 justos, y 30 no es menor que 30.
