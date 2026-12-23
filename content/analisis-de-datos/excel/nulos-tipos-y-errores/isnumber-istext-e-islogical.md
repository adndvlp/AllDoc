---
titulo: ISNUMBER, ISTEXT e ISLOGICAL
orden: 30
busqueda: [ESNUMERO, ESTEXTO, ESLOGICO]
ensena: pruebas-de-tipo
terminos: [ISNUMBER, ESNUMERO, ISTEXT, ESTEXTO, ISLOGICAL, ESLOGICO, tipo de dato, tipos de datos]
referencia: https://support.microsoft.com/es-es/excel/functions/is-functions
---

## Qué aprenderás

A elegir una prueba según el tipo de dato que necesitas.

## Para qué sirve

El informe mezcla importes con códigos de cliente como C1. Antes de sumar quieres saber qué valores son números y cuáles son etiquetas.

## Idea intuitiva

Piensa en tres cajones. El aspecto de un dato puede engañar, así que comprueba qué guarda Excel.

```datos
tablas:
  - nombre: tres cajones
    columnas: [expresión, tipo]
    filas: [['200', número], ['"200"', texto], [2>1, lógico]]
    resaltar: {filas: [2]}
descripcion: 200 permite hacer cuentas. El mismo 200 entre comillas, resaltado, es texto. La comparación da un valor lógico.
```

## Definición precisa

Cada prueba recibe un argumento y devuelve TRUE si coincide con el tipo buscado. ISNUMBER (ESNUMERO) detecta números, ISTEXT (ESTEXTO) reconoce texto e ISLOGICAL (ESLOGICO) reconoce valores lógicos. Estas pruebas conservan el tipo original.

## Ejemplo [1] · Reconocer qué guarda cada celda

1. En Sales, I2 vale 200 y C2 contiene las letras y cifras del código de cliente «C1». Lee ese texto sin cambiar de celda.

2. En Scratch escribe las tres fórmulas en A321, A322 y A323. Prueba en orden el importe, el código y una comparación. Pulsa Entrar tras cada línea y selecciona A323.

```excel probar
=ISNUMBER(Sales!I2)
=ISTEXT(Sales!C2)
=ISLOGICAL(2>1)
```

### Resultado

```text
TRUE
TRUE
TRUE
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ISLOGICAL(2>1)'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - ['TRUE', '']
    - ['TRUE', '']
    - ['TRUE', '']
  desde: A321
  pestana: Scratch
  mostrar: A321:B323
  seleccionar: A323
descripcion: En Scratch, tras pulsar Entrar, A321 muestra TRUE, A322 muestra TRUE y A323 muestra TRUE. Con A323 seleccionada, la barra de fórmulas muestra =ISLOGICAL(2>1).
```

200 es un número, C1 es texto y la comparación da TRUE, un valor lógico. Por eso las tres pruebas aciertan. En la web se ven en A1, A11 y A21.

## Comprueba

¿Qué respondería ISNUMBER si le dieras el contenido de C2 en lugar de I2?

### Respuesta

FALSE. El dígito 1 forma parte del código C1 y el código entero es texto.

## Error frecuente

`=ISNUMBER("12")` da FALSE. Las comillas crean texto. Para comprobar el número escribe `=ISNUMBER(12)` y obtendrás TRUE.

## Para recordar

Pregunta por el tipo del valor completo, aunque una parte parezca un número.

## Ejercicio

El importe de I2 es 200. Compara ese importe con 200 y comprueba si la respuesta es lógica. ¿Qué cambia si pruebas el texto "TRUE"?

### Solución

`=ISLOGICAL(Sales!I2=200)` da TRUE porque la comparación produce un valor lógico. `=ISLOGICAL("TRUE")` da FALSE porque las comillas convierten las letras en texto.
