---
titulo: COUNT
orden: 40
ensena: funcion-count
terminos: [COUNT, CONTAR]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero]
referencia: https://support.google.com/docs/answer/3093620?hl=es-419
busqueda: [COUNT, contar pedidos por id, CONTAR, contar números, cuántos hay]
---

## Qué aprenderás

A contar cuántas celdas de un rango guardan un número.

## Para qué sirve

¿Cuántos pedidos hay en Ventas? El número de la última fila engaña: es la 9, pero la primera tiene los títulos. Y en una lista larga puede haber filas vacías en medio.

## Idea intuitiva

COUNT es como el torniquete del metro, pero solo deja pasar números. No los suma: cuenta cuántos pasaron.

```datos
tablas:
  - nombre: el torniquete
    columnas: [celda, ¿pasa?]
    filas:
      - ['101', sí]
      - ['8/1/2026', 'sí, es una fecha']
      - [web, 'no, es un texto']
      - [(vacía), 'no']
descripcion: Cuatro celdas ante COUNT. 101 pasa. 8/1/2026 pasa, porque es una fecha. La palabra web no pasa, porque es un texto. Una celda vacía tampoco.
```

## Definición precisa

La función **COUNT** (CONTAR en español) dice cuántas celdas de un rango guardan un número. Las fechas cuentan, porque Google Sheets las guarda como números. Los textos y las celdas vacías, no.

Un número repetido cuenta cada vez que aparece.

## Ejemplo [1] · Contar pedidos por ID

En la columna A de Ventas, id, cada pedido tiene su número, del 101 al 108.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=COUNT(Ventas!A2:A9)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
8
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNT(Ventas!A2:A9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['8', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 8 y la barra de fórmulas, =COUNT(Ventas!A2:A9).
```

Hay ocho pedidos. Ninguno se queda sin id, así que contar los id es contar los pedidos.

## Comprueba

¿Qué da `=COUNT(Ventas!A1:A9)`, que empieza en la fila de los títulos?

### Respuesta

También 8. A1 contiene id, que es un texto, y no pasa.

## Error frecuente

Contar una columna de textos. `=COUNT(Ventas!D2:D9)` muestra 0, aunque las ocho celdas tienen algo:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNT(Ventas!D2:D9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['0', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula =COUNT(Ventas!D2:D9). A1 muestra 0.
```

En D están los códigos de los productos, como P1, y son textos. Elige una columna de números, como la A. Para contar textos hay otra función, la de la ficha siguiente.

## Para recordar

Un 0 de COUNT no significa «no hay nada», sino «no hay números».

Para contar filas, elige la columna que nunca queda en blanco.

## Ejercicio

En una carrera anotas los minutos de quien llega a la meta. Sara todavía corre. ¿Qué escribes en B7 para saber cuántos llegaron, y qué muestra? ¿Qué daría la misma función en la columna A?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Carrera
  pestanas: [Llegadas]
hoja:
  datos:
    - ['corredor', 'minutos']
    - ['Eva', 31]
    - ['Raúl', 28]
    - ['Nora', 'abandonó']
    - ['Iván', 35]
    - ['Sara', '']
    - ['llegaron', '']
  pestana: Llegadas
  mostrar: A1:B7
  seleccionar: B7
descripcion: La hoja Llegadas del archivo Carrera. Eva tardó 31 minutos, Raúl 28 e Iván 35. En la fila de Nora está escrito abandonó. La celda de Sara y B7, la de cuántos llegaron, están vacías.
```

### Solución

`=COUNT(B2:B6)`, que da 3: Eva, Raúl e Iván. «abandonó» es un texto, y la celda de Sara está vacía. `=COUNT(A2:A6)` daría 0, porque los nombres son textos.
