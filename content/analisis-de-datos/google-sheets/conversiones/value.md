---
titulo: VALUE
orden: 20
ensena: funcion-value
terminos: [función VALUE, VALOR]
requiere: [analisis-de-datos/google-sheets/conversiones/definicion, analisis-de-datos/google-sheets/texto/substitute]
referencia: https://support.google.com/docs/answer/3094220?hl=es-419
busqueda: [VALUE, convertir precio importado, VALOR, convertir texto en número, la suma da cero, quitar el signo de pesos]
---

## Qué aprenderás

A convertir en número un precio, un porcentaje o una fecha que llegó como texto.

## Para qué sirve

El programa de una tienda entrega sus precios como texto: 1,200.50 y 80.00. Los ves en su columna, pero SUM los pasa por alto. Escribirlos otra vez a mano es lento, y es fácil equivocarse.

## Idea intuitiva

Un traductor oye una frase en un idioma y la repite en otro, sin cambiar lo que dice. VALUE lee un número escrito para personas y lo repite como lo guardan las celdas:

```datos
tablas:
  - nombre: lo que lee VALUE
    columnas: ['texto', 'número']
    filas:
      - ['$1,200.50', '1200.5']
      - ['25%', '0.25']
      - ['2026-08-01', '46235']
descripcion: El texto $1,200.50 pasa a ser el número 1200.5. El texto 25% pasa a ser 0.25. El texto 2026-08-01 pasa a ser 46235, el número de serie de esa fecha.
```

## Definición precisa

La **función VALUE** (VALOR en español) recibe un texto y devuelve el número escrito en él. Entiende números, porcentajes, importes con su signo de moneda, fechas y horas. Si el texto no tiene una forma que Google Sheets reconozca, muestra un error.

## Ejemplo [1] · Convertir un precio con coma de miles

El precio llegó como el texto 1,200.50.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=VALUE("1,200.50")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
1200.5
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE("1,200.50")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['1200.5', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 1200.5 y la barra de fórmulas, =VALUE("1,200.50").
```

La coma solo separaba los miles, así que no se guarda. El cero del final tampoco hace falta: 1200.50 y 1200.5 son el mismo número.

## Comprueba

¿Cuánto da `=VALUE("25%")*200`?

### Respuesta

Da 50. VALUE convierte 25% en 0.25, y 0.25 × 200 = 50.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE("25%")*200'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [50, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 50.
```

## Error frecuente

Darle un texto que lleva algo más que el número, como la unidad:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=VALUE("12 kg")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#VALUE!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con =VALUE("12 kg"). A1 muestra el error #VALUE!'
```

Ningún número lleva dentro la palabra kg, y VALUE no la quita por su cuenta. Quítala antes con SUBSTITUTE: `=VALUE(SUBSTITUTE("12 kg"," kg",""))` muestra 12.

## Para recordar

Acepta lo que quedaría como número si lo escribieras tú en una celda.

## Ejercicio

Los precios de una carpintería llegaron como texto, y `=SUM(B2:B3)` muestra 0. ¿Qué escribes en C2 para copiarlo hasta C3? ¿Qué mostrará C4 con `=SUM(C2:C3)`?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Carpintería
  pestanas: [Precios]
hoja:
  datos:
    - ['mueble', 'precio', 'número']
    - ['mesa', '$1,500.00', '']
    - ['silla', '$80.50', '']
    - ['suma', '', '']
  pestana: Precios
  mostrar: A1:C4
  seleccionar: C2
  texto: [B2, B3]
descripcion: La hoja Precios del archivo Carpintería. En la columna precio, la mesa dice $1,500.00 y la silla, $80.50, los dos como texto. La columna número está vacía y C2, seleccionada.
```

### Solución

En C2, `=VALUE(B2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Carpintería
  barra-de-formulas: '=VALUE(B2)'
  pestanas: [Precios]
hoja:
  datos:
    - ['mueble', 'precio', 'número']
    - ['mesa', '$1,500.00', 1500]
    - ['silla', '$80.50', '80.5']
    - ['suma', '', '1580.5']
  pestana: Precios
  mostrar: A1:C4
  seleccionar: C2
  texto: [B2, B3]
descripcion: La hoja Precios con la fórmula copiada hasta C3. La mesa muestra 1500 y la silla, 80.5. C4 muestra la suma, 1580.5.
```

C4 mostrará 1580.5, que es 1500 + 80.5. SUM no sumaba la columna B porque allí solo hay textos.
