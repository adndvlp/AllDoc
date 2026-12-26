---
titulo: Tipos y formatos
orden: 10
ensena: tipo-de-dato
terminos: [tipo de dato, tipos de datos]
referencia: https://support.google.com/docs/answer/3267375?hl=es-419
busqueda: [Tipos y formatos, mostrar un ratio como porcentaje, tipo de dato, número o texto, ISNUMBER, '#VALUE!']
anticipa: [comparacion, prueba-de-tipo]
---

## Qué aprenderás

A distinguir lo que guarda una celda de cómo se ve, para saber si puedes calcular con ella.

## Para qué sirve

En una lista ves $60.00, 75% y 25 pesos. Con dos de esas celdas puedes hacer cuentas; con la otra, la cuenta falla. Mirarlas no basta para saber cuál es.

## Idea intuitiva

Piensa en un frasco de cocina. El formato es su etiqueta y el tipo es lo que hay dentro: sal o azúcar. Puedes cambiar la etiqueta las veces que quieras, y el contenido sigue siendo el mismo.

```datos
tablas:
  - nombre: tres celdas
    columnas: [se ve, guarda, tipo]
    filas:
      - [$60.00, '60', número]
      - ['75%', '0.75', número]
      - [25 pesos, 25 pesos, texto]
    resaltar: {filas: [3]}
descripcion: La celda que se ve $60.00 guarda 60 y la que se ve 75% guarda 0.75. Las dos son números. La que se ve 25 pesos guarda exactamente eso, un texto, y va resaltada.
```

## Definición precisa

El **tipo de dato** es la clase de valor que guarda una celda. En Google Sheets, los más comunes son el número y el texto. También hay otros, como las respuestas verdadero (TRUE) y falso (FALSE). El tipo decide qué puede hacer una fórmula con el valor: un número se multiplica; una palabra, no. Cambiar el formato no cambia el tipo.

## Ejemplo [1] · Mostrar una parte como porcentaje

La papelería recibió 8 encargos y ya entregó 6. Quieres ver esa parte como porcentaje y saber si después podrás calcular con ella. Sigues en la hoja Resumen, de la ficha anterior.

1. En A2 escribe entregados.
2. En B2 escribe `=6/8` y pulsa Entrar. La barra (/) divide. B2 muestra 0.75. Si ves 75.00%, ya tiene el formato: salta el paso 3.
3. Haz clic en B2 y elige Formato > Número > Porcentaje: abres el menú Formato, pasas por Número y eliges Porcentaje.
4. En C2 escribe `=ISNUMBER(B2)` y pulsa Entrar.

`ISNUMBER` (es número) mira la celda que va entre los paréntesis y responde si guarda un número. Se escribe en inglés, tal cual.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=ISNUMBER(B2)"
  pestanas: […, Resumen]
hoja:
  datos:
    - ['con tarjeta', '25.00%', '']
    - ['entregados', '75.00%', 'TRUE']
    - ['', '', '']
  pestana: Resumen
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Resumen después de pulsar Entrar y volver a C2. B2 se ve como 75.00%. C2 muestra TRUE y la barra de fórmulas, =ISNUMBER(B2).
```

TRUE significa verdadero: B2 se ve 75.00%, pero guarda un número, 0.75, y puedes calcular con él. En tu archivo quizá esté en español (VERDADERO).

## Comprueba

A1 dice con tarjeta. ¿Qué tipo de dato guarda? ¿Qué respondería `=ISNUMBER(A1)`?

### Respuesta

Un texto. Respondería falso (FALSE), porque son palabras y no un número.

## Error frecuente

Escribir la unidad junto al número. Si B3 dice 25 pesos y en C3 escribes `=B3*2`, C3 muestra #VALUE!:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: […, Resumen]
hoja:
  datos:
    - ['con tarjeta', '25.00%', '']
    - ['entregados', '75.00%', 'TRUE']
    - ['envío', '25 pesos', '#VALUE!']
  pestana: Resumen
  mostrar: A1:C3
  seleccionar: C3
descripcion: 'La hoja Resumen. En la fila 3, B3 dice 25 pesos y C3, que contiene =B3*2, muestra #VALUE!'
```

`#VALUE!` avisa de que la fórmula recibió un tipo de dato que no le sirve. Aquí es un texto, porque lleva una palabra. Escribe solo 25 en B3 y dale el formato Moneda: C3 pasa a valer 50.

## Para recordar

Antes de calcular con una celda, pregúntate qué guarda.

Las palabras van en el título de la columna; en la celda, solo el número.

## Ejercicio

La hoja Entregas anota paquetes. ¿Qué tipo de dato guardan B2, B3 y C2? De `=B2*2`, `=B3*2` y `=C2*2`, ¿cuál falla y cómo lo arreglas? ¿Qué dan las otras dos?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Reparto
  pestanas: [Entregas]
hoja:
  datos:
    - ['paquete', 'peso', 'costo']
    - ['A', '3 kg', '$40.00']
    - ['B', 5, '$55.00']
  pestana: Entregas
  mostrar: A1:C3
  seleccionar: B2
descripcion: La hoja Entregas del archivo Reparto. El paquete A pesa 3 kg y cuesta $40.00. El paquete B dice 5 en la columna peso y cuesta $55.00.
```

### Solución

B2 guarda un texto, por la palabra kg. B3 guarda un número, y C2 también: 40, con el formato Moneda.

Falla `=B2*2`, con `#VALUE!`. Se arregla escribiendo 3 en B2 y cambiando el título de la columna a peso en kg. Las otras dos dan 10 y 80.
