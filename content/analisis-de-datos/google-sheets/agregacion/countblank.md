---
titulo: COUNTBLANK
orden: 60
ensena: funcion-countblank
terminos: [COUNTBLANK, CONTAR.BLANCO]
referencia: https://support.google.com/docs/answer/3093403?hl=es-419
busqueda: [COUNTBLANK, contar correos ausentes, CONTAR.BLANCO, celdas vacías, datos que faltan]
---

## Qué aprenderás

A contar cuántas celdas de un rango están vacías.

## Para qué sirve

Vas a escribir por correo a los clientes de la tienda. Antes quieres saber a cuántos les falta la dirección.

## Idea intuitiva

Ahora cuentas las sillas libres. En la columna E de Clientes, email, hay una: la de Diego.

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Clientes
  mostrar: D1:E6
  seleccionar: E2:E6
descripcion: La hoja Clientes del archivo Tienda, con las direcciones de correo seleccionadas, de E2 a E6. Las cuatro primeras tienen una dirección. La última, E6, la de Diego, está vacía.
```

## Definición precisa

La función **COUNTBLANK** (CONTAR.BLANCO en español) dice cuántas celdas de un rango están vacías. Una celda con 0 no está vacía. Una con un espacio, tampoco.

## Ejemplo [1] · Contar correos ausentes

Los correos van de E2 a E6 en Clientes.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=COUNTBLANK(Clientes!E2:E6)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
1
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNTBLANK(Clientes!E2:E6)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['1', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 1 y la barra de fórmulas, =COUNTBLANK(Clientes!E2:E6).
```

Falta un correo. La función dice cuántos, pero no de quién: para eso miras la columna, y es el de Diego.

## Comprueba

¿Qué preguntas con `=COUNTBLANK(Clientes!A2:A6)`, si A es la columna id y ningún cliente se queda sin él? ¿Qué da?

### Respuesta

A cuántos clientes les falta el id. Da 0: ninguna de las cinco celdas está vacía.

## Error frecuente

Alargar el rango más allá de la lista. `=COUNTBLANK(Clientes!E2:E20)` muestra 15:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNTBLANK(Clientes!E2:E20)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['15', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula =COUNTBLANK(Clientes!E2:E20). A1 muestra 15.
```

De la fila 7 a la 20 no hay clientes, y esas 14 celdas también están vacías. Termina el rango donde termina la lista, en E6.

## Para recordar

COUNTA dice cuánto tienes; COUNTBLANK, cuánto te falta.

A SUM no le importan las filas vacías que sobren; a COUNTBLANK, sí.

## Ejercicio

Cuatro personas contestan una encuesta. ¿Qué escribes en B7 para saber cuántas respuestas faltan en toda la tabla, y cuántas son? ¿Por qué el 0 de Eva no cuenta?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Encuesta
  pestanas: [Respuestas]
hoja:
  datos:
    - ['persona', 'edad', 'hijos', 'ciudad']
    - ['Eva', 34, 0, 'Lima']
    - ['Raúl', '', 2, '']
    - ['Nora', 51, '', 'Cali']
    - ['Iván', 29, 1, 'Quito']
    - ['', '', '', '']
    - ['faltan', '', '', '']
  pestana: Respuestas
  mostrar: A1:D7
  seleccionar: B7
descripcion: La hoja Respuestas del archivo Encuesta. Eva tiene 34 años, 0 hijos y vive en Lima. De Raúl solo se sabe que tiene 2 hijos. Nora tiene 51 años y vive en Cali, sin respuesta en hijos. Iván tiene 29 años, 1 hijo y vive en Quito. B7, la de cuántas faltan, está vacía.
```

### Solución

`=COUNTBLANK(B2:D5)`, que da 3: la edad y la ciudad de Raúl, y los hijos de Nora. El 0 de Eva es una respuesta: no tiene hijos.
