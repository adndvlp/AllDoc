---
titulo: AND OR NOT XOR
orden: 50
ensena: funcion-xor
terminos: [XOR]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/and, analisis-de-datos/google-sheets/funciones-logicas/or]
referencia: https://support.google.com/docs/answer/9116491?hl=es-419
busqueda: [AND OR NOT XOR, comprobar dos requisitos, XO, XOR, solo una de las dos, diferencia entre OR y XOR]
---

## Qué aprenderás

A comprobar si se cumple una condición o la otra, pero no las dos.

## Para qué sirve

La tienda sortea un viaje entre los pedidos hechos por internet y de 300 o más. Quieres escribir a los clientes a los que les falta justo un requisito. OR también señalaría a los que ya tienen los dos.

## Idea intuitiva

Una luz de escalera tiene un interruptor abajo y otro arriba. Con la luz apagada, tocas uno y se enciende. Si tocas también el otro, se vuelve a apagar.

```datos
tablas:
  - nombre: la luz de la escalera
    columnas: [tocas abajo, y arriba, ¿hay luz?]
    filas:
      - [sí, sí, no]
      - [sí, no, sí]
      - [no, sí, sí]
      - [no, no, no]
    resaltar: {filas: [2, 3]}
descripcion: Las cuatro maneras de tocar dos interruptores con la luz apagada. Hay luz en la segunda y la tercera, resaltadas, cuando tocas uno solo. Si tocas los dos o ninguno, no hay luz.
```

## Definición precisa

Con dos condiciones, la función **XOR** (XO en español) devuelve TRUE cuando se cumple justo una. Si se cumplen las dos, o ninguna, devuelve FALSE.

Así contestan AND, OR y XOR a los mismos casos. NOT se pone por fuera y le da la vuelta a cualquiera de las tres:

```datos
tablas:
  - nombre: se cumplen…
    columnas: [cuántas, AND, OR, XOR]
    filas:
      - [las dos, sí, sí, no]
      - [una, no, sí, sí]
      - [ninguna, no, no, no]
descripcion: Tres casos. Si se cumplen las dos condiciones, AND y OR dicen sí y XOR dice no. Si se cumple una, AND dice no, y OR y XOR dicen sí. Si no se cumple ninguna, las tres dicen no.
```

## Ejemplo [1] · Ver a quién le falta un requisito

El pedido 101 está en la fila 2:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: I1:J5
  seleccionar: I2:J2
descripcion: La hoja Ventas del archivo Tienda con la fila 2 seleccionada, de I2 a J2. Dice web y 200. La fila 4 dice web y 600.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=XOR(Ventas!I2="web",Ventas!J2>=300)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
TRUE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=XOR(Ventas!I2="web",Ventas!J2>=300)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, la fórmula con XOR.
```

Se compró por internet: TRUE. Vale 200, que no llega a 300: FALSE. Cumple justo un requisito, así que ese cliente recibe el mensaje.

## Comprueba

El pedido 103, el de la fila 4, se compró por internet y vale 600. ¿Qué dan XOR y AND con sus celdas, y qué significa cada respuesta?

### Respuesta

XOR da FALSE: no le falta justo un requisito. AND da TRUE: los tiene los dos, y ya participa en el sorteo.

## Error frecuente

Usar OR cuando quieres decir «solo una de las dos». Con el pedido 103, A1 muestra TRUE, y ese cliente recibiría un mensaje que no le toca:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=OR(Ventas!I4="web",Ventas!J4>=300)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con OR en lugar de XOR. A1 muestra TRUE, aunque el pedido de la fila 4 cumple los dos requisitos.
```

OR se conforma con una, pero también acepta las dos. Cambia OR por XOR y dará FALSE.

## Nota

Con tres condiciones o más, XOR ya no significa «justo una». Da TRUE cuando se cumple un número impar de ellas: una, tres, cinco…

## Para recordar

En una conversación, «o» quiere decir unas veces OR y otras XOR; la hoja necesita que elijas.

## Ejercicio

Para ir a una excursión, cada alumno necesita dos firmas: la de su casa y la de su escuela. ¿Qué escribes en D2 para saber si ya puede ir? ¿Y en E2 para saber si le falta solo una firma? ¿Qué muestran las dos columnas hasta la fila 4?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Excursión
  pestanas: [Permisos]
hoja:
  datos:
    - ['alumno', 'casa', 'escuela', '¿va?', 'falta 1']
    - ['Eva', 'sí', 'sí', '', '']
    - ['Raúl', 'sí', 'no', '', '']
    - ['Nora', 'no', 'no', '', '']
  pestana: Permisos
  mostrar: A1:E4
  seleccionar: D2
descripcion: La hoja Permisos del archivo Excursión. Eva tiene las dos firmas; Raúl, solo la de su casa, y Nora, ninguna. Las columnas D, si va, y E, si le falta una, están vacías.
```

### Solución

En D2, `=AND(B2="sí",C2="sí")`: TRUE, FALSE y FALSE. En E2, `=XOR(B2="sí",C2="sí")`: FALSE, TRUE y FALSE. A Nora le faltan las dos, y por eso tampoco sale en la columna E.
