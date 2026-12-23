---
titulo: OR y NOT
orden: 40
busqueda: [O, NO, negar]
ensena: alternativas-logicas
terminos: [OR, NOT, función O, función NO]
referencia: https://support.microsoft.com/es-es/excel/functions/or-function
---

## Qué aprenderás

A reconocer si ocurre al menos una de varias cosas y a invertir una respuesta.

## Para qué sirve

Quieres revisar pedidos pendientes o cancelados. ¿Basta con descartar los completados?

## Idea intuitiva

Imagina dos puertas de entrada a la revisión. Basta atravesar una. También puedes preguntar lo contrario de «¿ya se completó?».

```datos
tablas:
  - nombre: estados posibles
    columnas: [estado, OR, NOT]
    filas: [[completed, 'FALSE', 'FALSE'], [pending, 'TRUE', 'TRUE'], [cancelled, 'TRUE', 'TRUE']]
    resaltar: {filas: [2]}
descripcion: Para estos tres estados coinciden las respuestas. Pending, resaltado, y cancelled pasan a revisión. Completed queda fuera.
```

## Definición precisa

OR, llamada O en español, da TRUE si una o más condiciones se cumplen, incluso si se cumplen todas. NOT, llamada NO, invierte una sola respuesta. Convierte TRUE en FALSE y FALSE en TRUE.

## Ejemplo [1] · Reconocer excepciones

1. Lee en Sales el estado de G8. El pedido 107 dice pending, que significa «pendiente».

2. En Scratch escribe las fórmulas en A231 y A232, una por celda. OR pregunta si está pendiente o si dice cancelled, que significa «cancelado». NOT invierte la comparación con completed, que significa «completado». Tras pulsar Entrar, selecciona A232.

```excel probar
=OR(Sales!G8="pending",Sales!G8="cancelled")
=NOT(Sales!G8="completed")
```

### Resultado

```text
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
  barra-de-formulas: '=NOT(Sales!G8="completed")'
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
  desde: A231
  pestana: Scratch
  mostrar: A231:B232
  seleccionar: A232
descripcion: En Scratch, tras pulsar Entrar, A231 muestra TRUE y A232 muestra TRUE. Con A232 seleccionada, la barra de fórmulas muestra =NOT(Sales!G8="completed").
```

OR da TRUE porque coincide el primer estado. En la segunda fórmula, comparar pending con completed da FALSE y NOT lo invierte. En la web verás ambas respuestas en A1 y A11.

## Comprueba

Si apareciera un estado nuevo, «en tránsito», ¿seguirían coincidiendo las dos fórmulas?

### Respuesta

OR daría FALSE porque ese texto no está en la lista. NOT daría TRUE porque el pedido todavía no está completado.

## Error frecuente

Usar AND para pedir que una misma celda contenga a la vez pending y cancelled da FALSE en todas las filas. Usa OR para reunir las dos posibilidades.

## Para recordar

Con OR enumeras las respuestas que aceptas. Con NOT inviertes el resultado de una prueba.

## Ejercicio

El pedido 106 lleva cuatro unidades en E7 de Sales y cuesta 200 según I7. ¿Cómo detectas si lleva más de tres unidades o cuesta más de 500?

### Solución

`=OR(Sales!E7>3,Sales!I7>500)` da TRUE. Las cuatro unidades bastan aunque el importe esté por debajo de 500.
