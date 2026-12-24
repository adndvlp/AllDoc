---
titulo: Cálculo automático y manual
orden: 50
busqueda: [calculation options, recalcular, F9, Calcular ahora, Calculate Now, no se actualiza]
ensena: modo-de-calculo
terminos: [cálculo automático, cálculo manual, Calcular ahora]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/definicion, analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes]
referencia: https://support.microsoft.com/es-es/Excel/change-formula-recalculation-iteration-or-precision-in-excel
---

## Qué aprenderás

A saber si Excel calcula solo o está esperando a que se lo pidas.

## Para qué sirve

El taller corrige las horas de los frenos. Escribes el número nuevo y el total no se mueve. La fórmula está bien. Nadie la ha vuelto a calcular.

## Idea intuitiva

En la cancha del barrio, el marcador lo cambia una persona a mano:

```datos
tablas:
  - nombre: 'el partido'
    columnas: ['minuto', 'goles', 'marcador']
    filas: [['10', '1', '1'], ['30', '2', '1'], ['45', '2', '2']]
    resaltar: {filas: [2]}
descripcion: El partido. En el minuto 10 van 1 gol y el marcador dice 1. En el 30 van 2 goles y el marcador dice 1. En el 45 van 2 goles y el marcador dice 2. Está resaltado el minuto 30.
```

En el minuto 30 el marcador no está roto. Dice lo que era verdad antes del segundo gol, y seguirá así hasta que alguien lo cambie.

## Definición precisa

Excel tiene dos maneras principales de trabajar:

- **Cálculo automático** (Automatic): cuando cambias una celda, vuelve a calcular las fórmulas que dependen de ella. Es lo normal.
- **Cálculo manual** (Manual): espera. Los resultados viejos se quedan en la hoja hasta que pulsas **Calcular ahora** (Calculate Now) o la tecla F9, o hasta que guardas el libro. En las versiones más nuevas, además, los resultados viejos aparecen tachados.

Se elige con el botón Opciones de cálculo (Calculation Options), en la pestaña Fórmulas (Formulas), en el bloque Cálculo (Calculation). Calcular ahora está al lado.

El modo manual existe por los libros muy grandes, en los que cada cambio tarda varios segundos. En ellos conviene hacer todos los cambios y calcular una vez.

## Ejemplo [1] · Probar el cálculo manual

1. Abre taller.xlsx en la hoja Factura. En la pestaña Fórmulas, pulsa Opciones de cálculo y elige Manual.

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos']
  boton: 'Opciones de cálculo ▾'
  lista: ['Automático', '…', 'Manual']
elegir: {cinta: 'Fórmulas', lista: 'Manual'}
descripcion: 'La pestaña Fórmulas elegida. Debajo, el botón Opciones de cálculo con su lista abierta: Automático, otra opción y Manual, que está elegida.'
```

La opción del medio no la necesitas aquí.

2. En B2 escribe 3 en lugar de 2 y pulsa Entrar. Vuelve a seleccionar B2.

```interfaz
app: excel
resaltar: [cuadricula, barra-de-estado]
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '3'
  pestanas: ['Factura', 'Piezas']
  barra-de-estado: 'Calcular'
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe']
    - ['frenos', '3', '20', '40']
    - ['ruedas', '1', '20', '20']
    - ['pintura', '3', '20', '60']
    - ['cadena', '1', '20', '20']
    - ['suma', '', '', '140']
    - ['impuesto', '10%', '', '14']
    - ['total', '', '', '154']
  desde: A1
  pestana: Factura
  mostrar: A1:D8
  seleccionar: B2
descripcion: La hoja Factura con cálculo manual. B2, seleccionada, ya dice 3 horas, pero el importe de los frenos sigue en 40, la suma en 140, el impuesto en 14 y el total en 154. Abajo, la barra de estado dice Calcular.
```

La fila 2 dice 3 horas a 20 y un importe de 40. La hoja se contradice. Abajo, en la barra de estado, está la pista: Calcular (Calculate).

3. Pulsa Calcular ahora.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '3'
  pestanas: ['Factura', 'Piezas']
  barra-de-estado: 'Listo'
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe']
    - ['frenos', '3', '20', '60']
    - ['ruedas', '1', '20', '20']
    - ['pintura', '3', '20', '60']
    - ['cadena', '1', '20', '20']
    - ['suma', '', '', '160']
    - ['impuesto', '10%', '', '16']
    - ['total', '', '', '176']
  desde: A1
  pestana: Factura
  mostrar: A1:D8
  seleccionar: B2
descripcion: La hoja Factura después de pulsar Calcular ahora. Frenos, 3 horas a 20, importe 60. La suma es 160, el impuesto 16 y el total 176.
```

Ahora sí: 60, 160, 16 y 176. Si en la fila 9 tienes la mitad, también cambia: de 77 a 88.

Deja todo como estaba. Escribe 2 en B2: el total sigue en 176. Ahora vuelve a Opciones de cálculo y elige Automático: Excel calcula lo que estaba pendiente y el total vuelve a 154. Guarda el libro.

## Comprueba

Imagina, sin tocar la hoja, que con cálculo manual cambias dos celdas de la factura: B5 pasa de 1 a 2 horas y B7, de 10% a 20%. ¿Qué total muestra D8 antes de pulsar Calcular ahora? ¿Y después?

### Respuesta

Antes, 154, el mismo de siempre. Después, 192: el importe de la cadena sube a 40, la suma a 160 y el impuesto a 32. Basta pulsar una vez para los dos cambios.

## Error frecuente

Volver a escribir una fórmula que está bien porque su número no se mueve. Con cálculo manual, al escribirla se calcula esa celda y parece arreglada, pero las demás siguen viejas.

Lo que confunde es que tú no elegiste el modo manual. Excel usa el mismo modo para todos los libros abiertos y lo toma del primero que abres. Si ese libro se guardó en manual, los demás quedan igual. Mira Opciones de cálculo y vuelve a Automático.

## Nota

En algunas laptops, F9 cambia el volumen o el brillo. Mantén pulsada la tecla de función (Fn) y después F9, o usa el botón.

## Para recordar

Antes de leer un total en un libro que no es tuyo, mira la barra de estado.

Quien pone el modo manual tiene que quitarlo al terminar.

## Ejercicio

Un libro está en cálculo manual. A1 contiene 10, B1 contiene `=A1*2` y C1, `=B1+5`. Ahora muestran 10, 20 y 25. Hazlo en papel.

1. Cambias A1 a 30. ¿Qué muestran B1 y C1?
2. Pulsas F9. ¿Qué muestran?
3. Cambias A1 a 50 y eliges Automático. ¿Qué muestran?
4. Alguien imprime la hoja después del paso 1. ¿Qué problema tiene ese papel?

### Solución

1. B1 sigue en 20 y C1, en 25.
2. B1 muestra 60 y C1, 65.
3. B1 muestra 100 y C1, 105. En automático, Excel calcula lo que estaba pendiente.
4. Dice que el doble de 30 es 20. Los números de una misma hoja no corresponden al mismo momento.
