---
titulo: COUNTIF
orden: 25
ensena: funcion-countif
terminos: [COUNTIF, CONTAR.SI]
anticipa: [comodin]
referencia: https://support.google.com/docs/answer/3093480?hl=es-419
busqueda: [COUNTIF, CONTAR.SI, contar si, contar pedidos cancelados, cuántas veces aparece]
---

## Qué aprenderás

A contar cuántas celdas de un rango cumplen un criterio.

## Para qué sirve

Te preguntan cuántos pedidos se cancelaron. No piden dinero, sino una cantidad de pedidos, así que SUMIF no sirve: no hay nada que sumar.

## Idea intuitiva

Así se cuentan los votos: sacas los papeles uno por uno y sumas uno cada vez que lees el nombre que buscas.

```datos
tablas:
  - nombre: votos para Ana
    columnas: [papel, llevas]
    filas:
      - [Ana, 1]
      - [Luis, 1]
      - [Ana, 2]
      - [Ana, 3]
    resaltar: {filas: [1, 3, 4]}
descripcion: Cuatro papeles. Con el primero, que dice Ana, llevas 1. Con el de Luis sigues en 1. Con los otros dos de Ana llegas a 2 y a 3.
```

## Definición precisa

La función **COUNTIF** (CONTAR.SI en español) dice cuántas celdas de un rango cumplen un criterio. Recibe dos argumentos: dónde mirar y qué buscar.

Compara la celda completa con el criterio y no distingue mayúsculas de minúsculas: para ella, Ana y ana son lo mismo.

## Ejemplo [cancelados] · Contar pedidos cancelados

Los estados están en la columna H de Ventas, de H2 a H9. Los cancelados dicen cancelled.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=COUNTIF(Ventas!H2:H9,"cancelled")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
2
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNTIF(Ventas!H2:H9,"cancelled")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2 y la barra de fórmulas, =COUNTIF(Ventas!H2:H9,"cancelled").
```

Se cancelaron dos de los ocho pedidos: los de las filas 5 y 9.

## Comprueba

La columna D de Ventas guarda el producto de cada pedido: P1, P2, P2, P1, P1, P3, P3 y P2. ¿Qué da `=COUNTIF(Ventas!D2:D9,"P1")`, y qué significa?

### Respuesta

Da 3: hay tres pedidos del producto P1.

## Error frecuente

Buscar solo una parte de lo que dice la celda. Las tres mesas pidieron té, pero B5 muestra 1:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cafetería
  barra-de-formulas: "=COUNTIF(B2:B4,\"té\")"
  pestanas: [Pedidos]
hoja:
  datos:
    - ['mesa', 'pide']
    - [1, 'té']
    - [2, 'té verde']
    - [3, 'té con leche']
    - ['tés', 1]
  pestana: Pedidos
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Pedidos del archivo Cafetería. La mesa 1 pide té; la 2, té verde, y la 3, té con leche. B5 contiene una fórmula con COUNTIF que busca té entre B2 y B4, y muestra 1.
```

«té verde» no es igual que «té», así que no cuenta. Cuenta cada nombre completo y suma los resultados:

```excel
=COUNTIF(B2:B4,"té")+COUNTIF(B2:B4,"té verde")+COUNTIF(B2:B4,"té con leche")
```

B5 mostrará 3. Más adelante, en «Comodines», verás una forma más corta.

## Para recordar

SUMIF contesta cuánto; COUNTIF, cuántos.

## Ejercicio

En el coro anotas quién vino a cada ensayo. ¿Qué escribes en B7 para contar todas las faltas, las de los dos días juntas? ¿Y en B8 para contar cuántas veces vino alguien? ¿Cómo compruebas que no se te escapó ninguna celda?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Coro
  pestanas: [Ensayos]
hoja:
  datos:
    - ['persona', 'lunes', 'jueves']
    - ['Eva', 'vino', 'faltó']
    - ['Raúl', 'vino', 'vino']
    - ['Nora', 'faltó', 'faltó']
    - ['Iván', 'vino', 'vino']
    - ['', '', '']
    - ['faltas', '', '']
    - ['asistencias', '', '']
  pestana: Ensayos
  mostrar: A1:C8
  seleccionar: B7
descripcion: La hoja Ensayos del archivo Coro. Eva vino el lunes y faltó el jueves. Raúl e Iván vinieron los dos días. Nora faltó los dos. B7, la de las faltas, y B8, la de las asistencias, están vacías.
```

### Solución

En B7, `=COUNTIF(B2:C5,"faltó")`, que da 3. En B8, `=COUNTIF(B2:C5,"vino")`, que da 5. Son 4 personas y 2 ensayos, 8 celdas, y 3 + 5 = 8: están todas.
