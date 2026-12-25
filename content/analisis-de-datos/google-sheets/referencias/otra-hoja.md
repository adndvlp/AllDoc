---
titulo: Referencias a otra hoja
orden: 15
ensena: referencia-a-otra-hoja
terminos: [referencia a otra hoja, referencias a otra hoja]
referencia: https://support.google.com/docs/answer/75943?hl=es-419
busqueda: [Referencias a otra hoja, comillas simples, apóstrofo, nombre de hoja con espacios, signo de exclamación, leer otra pestaña]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/hojas-y-libros, analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
---

## Qué aprenderás

A leer una celda de una hoja cuyo nombre lleva espacios, como Precios 2026.

## Para qué sirve

En la hoja Compra de Papelería, los precios están escritos a mano. La lista que sí se actualiza está en otra hoja, Precios 2026. Quieres que Compra lea esa lista, pero `=Precios 2026!B2` da error.

## Idea intuitiva

El espacio parte el nombre en dos: Google Sheets lee Precios por un lado y 2026 por otro. Las comillas simples son como los bordes de una etiqueta. Todo lo que queda entre ellas es un solo nombre.

```datos
tablas:
  - nombre: leer B2 de cada hoja
    columnas: [hoja, fórmula]
    filas:
      - [Ventas, '=Ventas!B2']
      - [Precios 2026, "='Precios 2026'!B2"]
      - [Enero-Marzo, "='Enero-Marzo'!B2"]
    resaltar: {filas: [2, 3]}
descripcion: Para leer B2 de Ventas se escribe =Ventas!B2, sin comillas. Precios 2026 lleva un espacio y Enero-Marzo, un guion, así que sus nombres van entre comillas simples.
```

## Definición precisa

Una **referencia a otra hoja** se arma en este orden: el nombre de la hoja, el signo de exclamación y la celda. Según la ayuda de Google, el nombre va entre comillas simples (') si contiene espacios o algún símbolo que no sea letra ni número. Las comillas encierran solo el nombre: el signo de exclamación y la celda quedan fuera.

La comilla simple (') es una sola rayita recta. No es la tilde (´) ni la comilla doble ("). En muchos teclados en español está en la tecla a la derecha del 0.

## Ejemplo [1] · Leer un precio de Precios 2026

Usarás Papelería, el archivo que creaste en «Autorrelleno». Si no lo tienes, sigue primero los pasos de esa ficha: la hoja Compra debe quedar con los precios 20, 5 y 8 y los importes 60, 50 y 32.

1. Agrega una hoja con el signo más. Haz doble clic en su pestaña, escribe Precios 2026 y pulsa Entrar.
2. En ella escribe esta tabla, empezando en A1:

```interfaz
app: google-sheets
resaltar: [cuadricula, pestanas]
valores:
  nombre-del-archivo: Papelería
  pestanas: [Compra, Precios 2026]
hoja:
  datos:
    - ['producto', 'precio']
    - ['Regla', 25]
    - ['Lápiz', 6]
    - ['Goma', 9]
  pestana: Precios 2026
  mostrar: A1:B4
  seleccionar: A1
descripcion: Google Sheets con el archivo Papelería abierto en la hoja Precios 2026. Las columnas son producto y precio, con Regla a 25, Lápiz a 6 y Goma a 9. Debajo están las pestañas Compra y Precios 2026.
```

3. Haz clic en la pestaña Compra y después en C2, que tiene un 20 escrito a mano.
4. Escribe `='Precios 2026'!B2` en lugar del 20 y pulsa Entrar.
5. Vuelve a hacer clic en C2.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "='Precios 2026'!B2"
  pestanas: [Compra, Precios 2026]
hoja:
  datos:
    - ['nombre', 'cantidad', 'precio', 'importe']
    - ['Regla', 3, 25, 75]
    - ['Lápiz', 10, 5, 50]
    - ['Goma', 4, 8, 32]
  pestana: Compra
  mostrar: A1:D4
  seleccionar: C2
descripcion: Google Sheets en la hoja Compra después de pulsar Entrar y volver a C2. C2 muestra 25 y la barra de fórmulas muestra ='Precios 2026'!B2. El importe de la Regla, en D2, es 75. Lápiz sigue con precio 5 e importe 50, y Goma con precio 8 e importe 32.
```

C2 pasa de 20 a 25, el precio de la otra hoja. D2, que multiplica 3 por C2, pasa de 60 a 75. Faltan el lápiz y la goma: los completarás en la ficha siguiente, «Relativas».

## Comprueba

El archivo Casa tiene dos hojas, Compras y esta. Desde Compras quieres leer cuánto se pagó de agua. ¿Qué escribes?

```interfaz
app: google-sheets
resaltar: [cuadricula, pestanas]
valores:
  nombre-del-archivo: Casa
  pestanas: [Compras, Gastos de casa]
hoja:
  datos:
    - ['gasto', 'pago']
    - ['Luz', 340]
    - ['Agua', 150]
    - ['Internet', 400]
  pestana: Gastos de casa
  mostrar: A1:B4
  seleccionar: A1
descripcion: Google Sheets con el archivo Casa abierto en la hoja Gastos de casa. Las columnas son gasto y pago, con Luz 340, Agua 150 e Internet 400 en las filas 2 a 4. Las pestañas son Compras y Gastos de casa.
```

### Respuesta

`='Gastos de casa'!B3`, que muestra 150. El nombre completo, con sus dos espacios, va entre las comillas.

## Error frecuente

Escribir el nombre sin comillas, como `=Precios 2026!B2`. C2 muestra `#ERROR!`, que significa que Google Sheets no entendió cómo está escrita la fórmula, y D2, que depende de ella, falla también.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=Precios 2026!B2"
  pestanas: [Compra, Precios 2026]
hoja:
  datos:
    - ['nombre', 'cantidad', 'precio', 'importe']
    - ['Regla', 3, '#ERROR!', '#ERROR!']
    - ['Lápiz', 10, 5, 50]
    - ['Goma', 4, 8, 32]
  pestana: Compra
  mostrar: A1:D4
  seleccionar: C2
descripcion: 'Google Sheets en la hoja Compra después del error. C2 y D2 muestran #ERROR! y la barra de fórmulas muestra =Precios 2026!B2, sin comillas.'
```

Haz doble clic en C2, agrega una comilla antes de Precios y otra después de 2026, y pulsa Entrar.

## Nota

También puedes dejar que Google Sheets lo escriba por ti. En C2 teclea solo =, haz clic en la pestaña Precios 2026, haz clic en B2 y pulsa Entrar. Las comillas aparecen solas.

## Para recordar

¿No sabes si un nombre lleva comillas? Ponlas: `='Ventas'!B2` también funciona.

Para no escribir el nombre, teclea = y ve a la celda con el mouse.

## Ejercicio

En la hoja Resumen, alguien quiso leer la nota de Leo y escribió `='Grupo B!B3'`. La celda muestra un error. ¿Qué está mal? ¿Cómo queda la fórmula y qué muestra?

```interfaz
app: google-sheets
resaltar: [cuadricula, pestanas]
valores:
  nombre-del-archivo: Colegio
  pestanas: [Grupo A, Grupo B, Resumen]
hoja:
  datos:
    - ['alumno', 'nota']
    - ['Ana', 8]
    - ['Leo', 9]
    - ['Sara', 7]
  pestana: Grupo B
  mostrar: A1:B4
  seleccionar: A1
descripcion: Google Sheets con el archivo Colegio abierto en la hoja Grupo B. Ana tiene 8, Leo 9 y Sara 7, en las filas 2 a 4. Las pestañas son Grupo A, Grupo B y Resumen.
```

### Solución

La segunda comilla está después de B3 y debe cerrar justo al terminar el nombre: `='Grupo B'!B3`. Muestra 9, la nota de Leo.
