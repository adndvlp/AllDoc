---
titulo: Restricciones numéricas y fechas
orden: 30
busqueda: [whole number, fecha válida]
ensena: validacion-con-limites
terminos: [validación con límites]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas, analisis-de-datos/excel/validacion-de-datos/definicion]
referencia: https://support.microsoft.com/es-es/excel/get-started/apply-data-validation-to-cells
---

## Qué aprenderás

A aceptar solo los números o las fechas que están entre dos límites.

## Para qué sirve

Alguien apunta un pedido de -1 ratones, o teclea 200 en lugar de 20. Tu tienda nunca vende más de 100 unidades en un pedido. Si la celda conoce esos límites, puede rechazar los dos errores mientras se teclean.

## Idea intuitiva

En algunas atracciones de feria solo subes si mides entre dos marcas de la pared. Medir justo lo que dice una marca también vale. Una regla de 1 a 100 unidades funciona igual:

```datos
tablas:
  - nombre: enteros entre 1 y 100
    columnas: [escribes, qué mira, entra]
    filas:
      - ['-1', menor que 1, 'no']
      - ['1', justo el mínimo, sí]
      - ['20', entre los dos, sí]
      - ['200', mayor que 100, 'no']
descripcion: La regla acepta enteros entre 1 y 100. No entra -1, menor que 1. Entra 1, justo el mínimo. Entra 20, entre los dos. No entra 200, mayor que 100.
```

## Definición precisa

Una **validación con límites** compara lo que escribes con uno o dos valores. En Permitir (Allow) eliges qué clase de dato quieres, como Número entero (Whole number), Decimal o Fecha (Date):

```datos
tablas:
  - nombre: algunas opciones de Permitir
    columnas: [opción, acepta]
    filas:
      - [Número entero, '3, pero no 2.5']
      - [Decimal, 3 y también 2.5]
      - [Fecha, '2026-02-05']
descripcion: Tres opciones de Permitir. Número entero acepta 3, pero no 2.5. Decimal acepta 3 y también 2.5. Fecha acepta un día, como 2026-02-05.
```

En Datos (Data), un campo del mismo cuadro, eliges la comparación, como entre (between) o mayor que (greater than). Con «entre» hay dos límites, y los dos también valen. Para números se llaman Mínimo (Minimum) y Máximo (Maximum); para fechas, Fecha inicial (Start date) y Fecha final (End date).

## Ejemplo [1] · Limitar cantidad

1. En SalesCopy, la copia de Sales, selecciona E2:E9, las cantidades (quantity).
2. En la pestaña Datos (Data) de la cinta, pulsa Validación de datos (Data Validation).
3. En Permitir elige Número entero. El campo Datos ya dice «entre»; no lo cambies. En Mínimo escribe 1 y en Máximo, 100:

```interfaz
app: excel-validacion-de-datos
resaltar: [permitir, datos, minimo, maximo]
valores:
  pestanas: [Configuración, Mensaje de entrada, Mensaje de error]
  permitir: Número entero
  casillas: ☑ Omitir blancos
  datos: entre
  minimo: '1'
  maximo: '100'
elegir: {pestanas: Configuración}
descripcion: El cuadro Validación de datos en la pestaña Configuración. Están resaltados Permitir, que dice Número entero; Datos, que dice entre; Mínimo, 1; y Máximo, 100.
```

4. No cierres el cuadro. Haz clic en su pestaña Mensaje de error (Error Alert), donde preparas el aviso para quien se equivoque. En Estilo (Style) deja Detener (Stop). Como título (Title) escribe «Cantidad no válida» y debajo, en Mensaje de error (Error message), «Escribe un entero de 1 a 100.»:

```interfaz
app: excel-validacion-de-datos
resaltar: [estilo, mensaje-de-error]
valores:
  pestanas: [Configuración, Mensaje de entrada, Mensaje de error]
  estilo: Detener
  titulo: Cantidad no válida
  mensaje-de-error: Escribe un entero de 1 a 100.
  botones: [Borrar todos, Aceptar, Cancelar]
elegir: {pestanas: Mensaje de error, botones: Aceptar}
descripcion: El mismo cuadro en la pestaña Mensaje de error. Estilo, resaltado, dice Detener. El título es Cantidad no válida y el mensaje, resaltado, Escribe un entero de 1 a 100. El botón Aceptar está elegido.
```

5. Pulsa Aceptar (OK). En E3, que tiene un 1, escribe -1 y pulsa Entrar.

### Resultado

```interfaz
app: excel-aviso-de-validacion
resaltar: mensaje
valores:
  barra-de-titulo: Cantidad no válida
  mensaje: Escribe un entero de 1 a 100.
descripcion: Un aviso con el título Cantidad no válida y, resaltado, el mensaje Escribe un entero de 1 a 100. Abajo están los botones Reintentar, Cancelar y Ayuda.
```

El -1 no entra. Con Reintentar (Retry) vuelves a escribir en la celda. Con Cancelar (Cancel), E3 recupera su 1:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '1'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [product_id, quantity]
    - [P1, '2']
    - [P2, '1']
    - [P2, '2']
    - [P1, '3']
    - [P3, '2']
    - [P3, '4']
    - [P2, '1']
    - [P3, '2']
  desde: D1
  pestana: SalesCopy
  mostrar: D1:E9
  seleccionar: E3
  tabla: A1:I9
descripcion: Las columnas product_id y quantity de la hoja SalesCopy. Las cantidades van de 1 a 4. E3, seleccionada, sigue con 1.
```

Déjalo así para la pregunta siguiente. Cuando acabes, escribe 1 en E3. Después selecciona E2:E9, abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar.

## Comprueba

Escribes 100 en E3. Después lo intentas con dos y medio. ¿Cuál entra?

### Respuesta

Entra 100, porque el máximo también vale. Dos y medio no entra: está entre 1 y 100, pero la regla pide un número entero.

## Error frecuente

Cambiar el Estilo y creer que el valor se bloquea igual. Según la ayuda de Excel, solo uno de los tres lo impide:

```datos
tablas:
  - nombre: qué hace cada estilo
    columnas: [estilo, avisa, bloquea]
    filas:
      - [Detener, sí, sí]
      - [Advertencia, sí, 'no']
      - [Información, sí, 'no']
    resaltar: {filas: [1]}
descripcion: Los tres estilos avisan. Solo Detener, resaltado, bloquea el valor. Advertencia e Información dejan aceptarlo.
```

Advertencia (Warning) pregunta si quieres seguir e Información (Information) solo informa. En los dos casos el valor puede quedarse.

## Para recordar

Piensa en el valor más pequeño y el más grande que tienen sentido, y ponlos en la regla.

Un mensaje que dice qué escribir evita otro intento fallido.

## Ejercicio

En SalesCopy, la fecha de cada pedido (order_date) está en B2:B9, escrita como 2026-01-05. Solo quieres fechas de 2026. ¿Qué eliges en Permitir y en Datos, y qué escribes en Fecha inicial y en Fecha final? ¿Entra el 31 de diciembre de 2025?

### Solución

```interfaz
app: excel-validacion-de-datos
resaltar: [permitir, fecha-inicial, fecha-final]
valores:
  pestanas: [Configuración, Mensaje de entrada, Mensaje de error]
  permitir: Fecha
  casillas: ☑ Omitir blancos
  datos: entre
  fecha-inicial: '2026-01-01'
  fecha-final: '2026-12-31'
  botones: [Borrar todos, Aceptar, Cancelar]
elegir: {pestanas: Configuración, botones: Aceptar}
descripcion: El cuadro Validación de datos. Permitir dice Fecha y Datos, entre. La fecha inicial es 2026-01-01 y la final, 2026-12-31. El botón Aceptar está elegido.
```

En Permitir, Fecha; en Datos, entre. Los límites son el primer y el último día de 2026. Si tu Excel no reconoce esas fechas, escríbelas con DATE (FECHA): `=DATE(2026,1,1)` y `=DATE(2026,12,31)`. El 31 de diciembre de 2025 no entra: es un día anterior a la fecha inicial.
