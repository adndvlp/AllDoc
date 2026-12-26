---
titulo: ROW COLUMN ROWS COLUMNS
orden: 110
ensena: tamano-de-un-rango
terminos: [ROWS, COLUMNS, FILAS, COLUMNAS]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/row-y-column, analisis-de-datos/google-sheets/agregacion/counta]
referencia: https://support.google.com/docs/answer/3093382?hl=es-419
busqueda: [ROW COLUMN ROWS COLUMNS, medir rango, FILAS, COLUMNAS, cuántas filas tiene un rango, tamaño de una tabla]
---

## Qué aprenderás

A medir un rango: cuántas filas tiene de alto y cuántas columnas de ancho.

## Para qué sirve

Quieres saber qué parte de tus clientes dejó su correo. Necesitas dos números: cuántos correos hay y cuántos renglones tiene la lista, llenos o no.

## Idea intuitiva

Para comprar azulejos mides la pared: 8 de alto y 10 de ancho. No importa en qué piso está la pared ni qué hay pintado en ella.

```datos
tablas:
  - nombre: cuatro preguntas
    columnas: ['función', 'qué contesta']
    filas:
      - ['ROW', 'en qué fila está']
      - ['COLUMN', 'en qué columna']
      - ['ROWS', 'cuántas filas']
      - ['COLUMNS', 'cuántas columnas']
descripcion: Cuatro funciones parecidas. ROW dice en qué fila está una celda y COLUMN, en qué columna. ROWS dice cuántas filas tiene un rango y COLUMNS, cuántas columnas.
```

## Definición precisa

La función **ROWS** (FILAS en español) recibe un rango y devuelve cuántas filas tiene. **COLUMNS** (COLUMNAS en español) devuelve cuántas columnas.

Las celdas vacías también cuentan, porque miden el rango y no su contenido. La S del final las distingue: ROW dice dónde y ROWS, cuántas.

## Ejemplo [1] · Medir rango

Mide los pedidos de Ventas, de A2 a J9. En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=ROWS(Ventas!A2:J9)
=COLUMNS(Ventas!A2:J9)
```

### Resultado

```text
8
10
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COLUMNS(Ventas!A2:J9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [8, '']
    - [10, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra 8 y A2, 10. La barra de fórmulas muestra la fórmula con COLUMNS.
```

De la fila 2 a la 9 hay ocho filas. De la A a la J hay diez columnas.

## Comprueba

¿Qué muestra `=ROWS(Ventas!A1:J9)`? ¿Sirve para decir cuántos pedidos hay?

### Respuesta

Muestra 9 y no sirve: también mide la fila 1, que es la de los títulos. Hay 8 pedidos.

## Error frecuente

Usar ROWS para contar datos. Quieres saber cuántos clientes dejaron su correo y A1 dice que los cinco:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ROWS(Clientes!E2:E6)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [5, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con ROWS aplicada a los correos, de E2 a E6 de Clientes. A1 muestra 5, aunque Diego no tiene correo.
```

El rango tiene cinco filas, pero la de Diego está vacía. Para contar lo que hay escrito usa COUNTA: `=COUNTA(Clientes!E2:E6)` muestra 4.

## Para recordar

Mide la caja, no lo que hay en la caja.

## Ejercicio

En un refugio apuntan con «sí» a los perros ya vacunados. ¿Qué escribes en D2 para saber qué parte del total está vacunada, sin contar los perros a mano? ¿Qué muestra?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Vacunas
  pestanas: [Perros]
hoja:
  datos:
    - ['perro', 'vacuna', '', 'parte']
    - ['Toby', 'sí', '', '']
    - ['Luna', '', '', '']
    - ['Rex', 'sí', '', '']
    - ['Nala', 'sí', '', '']
    - ['Max', '', '', '']
  pestana: Perros
  mostrar: A1:D6
  seleccionar: D2
descripcion: La hoja Perros del archivo Vacunas. Toby, Rex y Nala tienen un sí en la columna vacuna. Luna y Max la tienen vacía. D2 está seleccionada y vacía.
```

### Solución

En D2, `=COUNTA(B2:B6)/ROWS(B2:B6)` muestra 0.6. COUNTA cuenta los tres «sí» y ROWS mide las cinco filas. Con el formato Porcentaje se vería como 60%.
