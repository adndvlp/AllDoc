---
titulo: COUNTUNIQUEIFS
orden: 60
ensena: funcion-countuniqueifs
terminos: [COUNTUNIQUEIFS]
requiere: [analisis-de-datos/google-sheets/agregacion/countunique]
referencia: https://support.google.com/docs/answer/9584429?hl=es-419
busqueda: [COUNTUNIQUEIFS, contar clientes que completaron compras, contar distintos con condición, contar sin repetir con criterio]
---

## Qué aprenderás

A contar valores diferentes solo entre las filas que cumplen un criterio.

## Para qué sirve

Quieres mandar una tarjeta de agradecimiento a cada cliente que completó una compra. Una por persona, aunque haya comprado varias veces. ¿Cuántas tarjetas necesitas?

## Idea intuitiva

Pasas lista y te saltas a dos clases de personas: las que no cumplen y las que ya contaste.

```datos
tablas:
  - nombre: pasar lista
    columnas: [cliente, estado, ¿cuenta?]
    filas:
      - [Luis, completado, sí]
      - [Marta, pendiente, no]
      - [Luis, completado, 'no, ya está']
      - [Eva, completado, sí]
    resaltar: {filas: [1, 4]}
descripcion: Cuatro pedidos. Luis y Eva, resaltados, tienen uno completado y cuentan. El de Marta está pendiente y no cuenta. El segundo de Luis tampoco, porque Luis ya está contado.
```

## Definición precisa

La función **COUNTUNIQUEIFS** dice cuántos valores diferentes hay en un rango, mirando solo las filas que cumplen todos los criterios. Primero va el rango de los valores que cuentas; después, las parejas de rango y criterio.

Si ninguna fila cumple, devuelve 0. Como COUNTUNIQUE, conserva su nombre en inglés.

## Ejemplo [1] · Contar clientes que completaron compras

Esta función no funciona en el archivo de práctica del curso. Pruébala en Papelería, en la hoja Clientela que hiciste en «COUNTUNIQUE».

1. Agrega la columna C, estado, y escribe «completaron» en A9, como en el dibujo:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Clientela]
hoja:
  datos:
    - ['pedido', 'cliente', 'estado']
    - [1, 'Ana', 'completado']
    - [2, 'Luis', 'completado']
    - [3, 'Ana', 'pendiente']
    - [4, 'Marta', 'pendiente']
    - [5, 'Luis', 'completado']
    - [6, 'Eva', 'completado']
    - ['distintos', 4, '']
    - ['completaron', '', '']
  pestana: Clientela
  mostrar: A1:C9
  seleccionar: B9
descripcion: La hoja Clientela del archivo Papelería con una columna nueva, estado. Están completados los pedidos 1 de Ana, 2 de Luis, 5 de Luis y 6 de Eva. Están pendientes el 3 de Ana y el 4 de Marta. B8 muestra 4 clientes distintos. A9 dice completaron y B9 está seleccionada y vacía.
```

2. En B9 escribe esta fórmula y pulsa Entrar:

```excel
=COUNTUNIQUEIFS(B2:B7,C2:C7,"completado")
```

3. Vuelve a hacer clic en B9.

### Resultado

```text
3
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=COUNTUNIQUEIFS(B2:B7,C2:C7,\"completado\")"
  pestanas: [Clientela]
hoja:
  datos:
    - ['pedido', 'cliente', 'estado']
    - [1, 'Ana', 'completado']
    - [2, 'Luis', 'completado']
    - [3, 'Ana', 'pendiente']
    - [4, 'Marta', 'pendiente']
    - [5, 'Luis', 'completado']
    - [6, 'Eva', 'completado']
    - ['distintos', 4, '']
    - ['completaron', 3, '']
  pestana: Clientela
  mostrar: A1:C9
  seleccionar: B9
descripcion: La hoja Clientela después de pulsar Entrar y volver a B9. La celda muestra 3 y la barra de fórmulas, la fórmula con COUNTUNIQUEIFS.
```

Necesitas tres tarjetas: para Ana, Luis y Eva. Luis completó dos pedidos y cuenta una vez. Marta solo tiene uno, y está pendiente.

## Comprueba

¿Qué daría la fórmula con `"pendiente"` en lugar de `"completado"`?

### Respuesta

Daría 2: Ana, por el pedido 3, y Marta, por el 4.

## Error frecuente

Restar los pedidos pendientes a los clientes distintos. B9 muestra 2, y falta una tarjeta:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=COUNTUNIQUE(B2:B7)-COUNTIF(C2:C7,\"pendiente\")"
  pestanas: [Clientela]
hoja:
  datos:
    - ['pedido', 'cliente', 'estado']
    - [1, 'Ana', 'completado']
    - [2, 'Luis', 'completado']
    - [3, 'Ana', 'pendiente']
    - [4, 'Marta', 'pendiente']
    - [5, 'Luis', 'completado']
    - [6, 'Eva', 'completado']
    - ['distintos', 4, '']
    - ['completaron', 2, '']
  pestana: Clientela
  mostrar: A1:C9
  seleccionar: B9
descripcion: La hoja Clientela con otra fórmula en B9, que resta a los clientes distintos los pedidos pendientes. La celda muestra 2.
```

Son 4 clientes menos 2 pedidos, dos cosas que no se pueden restar. Ana tiene un pedido pendiente, pero también uno completado, y sale de la cuenta sin razón. Usa COUNTUNIQUEIFS, que mira cada fila.

## Para recordar

Primero se eligen las filas y después se quitan los repetidos.

## Ejercicio

Un museo anota qué escuela entra en cada sala. ¿Qué escribes en B8 para saber cuántas escuelas distintas entraron en la sala Mar? ¿Y en B9 para saber cuántas veces entró alguna en esa sala? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Museo
  pestanas: [Visitas]
hoja:
  datos:
    - ['escuela', 'sala']
    - ['Sol', 'Mar']
    - ['Luna', 'Mar']
    - ['Sol', 'Mar']
    - ['Río', 'Selva']
    - ['Luna', 'Selva']
    - ['Sol', 'Mar']
    - ['escuelas', '']
    - ['entradas', '']
  pestana: Visitas
  mostrar: A1:B9
  seleccionar: B8
descripcion: La hoja Visitas del archivo Museo. Las visitas son Sol a Mar, Luna a Mar, Sol a Mar, Río a Selva, Luna a Selva y Sol a Mar. B8, la de las escuelas distintas, y B9, la de las entradas, están vacías.
```

### Solución

En B8, `=COUNTUNIQUEIFS(A2:A7,B2:B7,"Mar")`, que da 2: Sol y Luna. En B9, `=COUNTIF(B2:B7,"Mar")`, que da 4, porque la escuela Sol entró tres veces.
