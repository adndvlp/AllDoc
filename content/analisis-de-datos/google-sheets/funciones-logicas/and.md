---
titulo: AND
orden: 43
ensena: funcion-and
terminos: [AND]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/if]
referencia: https://support.google.com/docs/answer/3093301?hl=es-419
busqueda: [AND, Y, comprobar dos requisitos, todas las condiciones, entre dos números]
---

## Qué aprenderás

A comprobar si se cumplen todas las condiciones a la vez.

## Para qué sirve

La tienda da un cupón por cada pedido completado de 200 o más. Una comparación mira el estado, y otra, el importe. Necesitas una sola respuesta: ¿lleva cupón o no?

## Idea intuitiva

En el banco, una caja fuerte se abre con dos llaves: la tuya y la del empleado. Si falta una, no se abre.

```datos
tablas:
  - nombre: la caja de dos llaves
    columnas: [tu llave, la del banco, ¿abre?]
    filas:
      - [sí, sí, sí]
      - [sí, no, no]
      - [no, sí, no]
      - [no, no, no]
    resaltar: {filas: [1]}
descripcion: Las cuatro maneras de juntar dos llaves. La caja solo se abre en la primera, resaltada, cuando están las dos.
```

## Definición precisa

La función **AND** (Y en español) devuelve TRUE cuando todas sus condiciones dan TRUE. Si una sola da FALSE, devuelve FALSE.

Las condiciones se separan con comas, y puedes poner dos, tres o las que necesites.

## Ejemplo [dos-requisitos] · Comprobar dos requisitos

El estado del pedido 101 está en H2, y su importe, en J2:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: H1:J5
  seleccionar: H2:J2
descripcion: La hoja Ventas del archivo Tienda con la fila 2 seleccionada, de H2 a J2. Dice completed, web y 200. Más abajo, la fila 5 dice cancelled, web y 100.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=AND(Ventas!H2="completed",Ventas!J2>=200)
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
  barra-de-formulas: '=AND(Ventas!H2="completed",Ventas!J2>=200)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, la fórmula con AND.
```

H2 dice completed: TRUE. J2 vale 200, que llega a 200: TRUE. Con las dos en TRUE, el pedido 101 lleva cupón.

## Ejemplo [con-if] · Mostrar un texto

AND contesta TRUE o FALSE. Para que la celda diga algo más claro, ponla dentro de IF, en el lugar de la pregunta. Prueba con el pedido 104, el de la fila 5:

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=IF(AND(Ventas!H5="completed",Ventas!J5>=200),"Cupón","Sin cupón")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Sin cupón
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IF(AND(Ventas!H5="completed",Ventas!J5>=200),"Cupón","Sin cupón")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Sin cupón', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Sin cupón y la barra de fórmulas, la fórmula con AND dentro de IF.
```

Primero se calcula AND, que está dentro: el pedido se canceló y vale 100, y da FALSE. Después IF recibe ese FALSE y elige el segundo texto.

## Comprueba

El pedido 108, el de la fila 9, dice cancelled y vale 300. ¿Qué da `=AND(Ventas!H9="completed",Ventas!J9>=200)`?

### Respuesta

FALSE. El importe cumple, pero el estado no, y hacen falta los dos.

## Error frecuente

Escribir los dos límites seguidos, en una sola comparación. J2 vale 200, y aun así A1 contesta que no está entre 200 y 500:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=200<=Ventas!J2<=500'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['FALSE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula =200<=Ventas!J2<=500. A1 muestra FALSE, aunque J2 vale 200.
```

La hoja va por pasos. Compara 200<=200, que da TRUE, y luego compara ese TRUE con 500, que ya no tiene sentido. Escribe dos condiciones completas, cada una con su celda: `=AND(Ventas!J2>=200,Ventas!J2<=500)`. Da TRUE.

## Para recordar

Cuando dices «entre este número y este otro», estás pidiendo dos cosas.

## Ejercicio

Una agencia renta autos a quien tiene 21 años o más y trae su licencia. ¿Qué escribes en D2 para que diga «sí» o «no», y copiarlo hasta D4? ¿Qué muestran las tres celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Agencia
  pestanas: [Solicitudes]
hoja:
  datos:
    - ['cliente', 'edad', 'licencia', '¿renta?']
    - ['Eva', 21, 'sí', '']
    - ['Raúl', 19, 'sí', '']
    - ['Nora', 30, 'no', '']
  pestana: Solicitudes
  mostrar: A1:D4
  seleccionar: D2
descripcion: La hoja Solicitudes del archivo Agencia. Eva tiene 21 años y trae licencia. Raúl tiene 19 y la trae. Nora tiene 30 y no la trae. La columna D está vacía.
```

### Solución

`=IF(AND(B2>=21,C2="sí"),"sí","no")`. Muestran sí, no y no. A Raúl le falta edad, y a Nora, la licencia. Eva tiene 21 justos, y >= los acepta.
