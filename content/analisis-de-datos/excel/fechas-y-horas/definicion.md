---
titulo: Fechas y horas
orden: 10
busqueda: [date, tiempo, calendario]
ensena: fecha-calculable
terminos: [fecha calculable, fecha de Excel, DATE, función FECHA]
referencia: https://support.microsoft.com/es-es/excel/functions/date-function
---

## Qué aprenderás

A construir una fecha que puedas usar en una cuenta.

## Para qué sirve

Un pedido del 5 de febrero de 2026 se entregará al día siguiente. Quieres que Excel pase al día correcto incluso si cambia el mes.

## Idea intuitiva

Piensa en una tira de hojas de calendario. Avanzar una posición siempre suma un día, aunque termine enero y empiece febrero.

```datos
tablas:
  - nombre: días consecutivos
    columnas: [fecha, número de serie]
    filas: [[4 de febrero, '46057'], [5 de febrero, '46058'], [6 de febrero, '46059']]
    resaltar: {filas: [2]}
descripcion: En el libro de ejemplo, cada día tiene un número. El 5 de febrero de 2026, resaltado, se sitúa entre el 4 y el 6.
```

## Definición precisa

En una fecha de Excel la parte entera del número de serie determina el día. La parte decimal indica la hora como fracción del día. La función DATE (FECHA) construye la fecha con tres argumentos numéricos en orden de año, mes y día.

## Ejemplo [1] · Crear la fecha de un pedido

1. En la hoja de práctica Scratch ve a A741. Escribe la fórmula completa que aparece abajo. Dentro de DATE indica primero 2026, después 2 para febrero y al final 5 para el día.

```excel probar
=DATE(2026,2,5)
```

2. Pulsa Entrar y selecciona A741. Compara la fórmula con lo que ves en la cuadrícula.

### Resultado

```text
2/5/2026
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=DATE(2026,2,5)'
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
    - [2/5/2026, '']
    - ['', '']
  desde: A741
  pestana: Scratch
  mostrar: A741:B742
  seleccionar: A741
descripcion: En Scratch, tras pulsar Entrar, A741 muestra 2/5/2026. Con A741 seleccionada, la barra de fórmulas muestra =DATE(2026,2,5).
```

La práctica usa mes, día y año al mostrar fechas con barras. Por eso 2/5/2026 representa el 5 de febrero de 2026. La presentación de tu Excel puede variar con el idioma.

## Comprueba

¿Qué fecha obtendrás al añadir 1 al resultado de la fórmula?

### Respuesta

El 6 de febrero de 2026. `=DATE(2026,2,5)+1` avanza un día desde el número de serie 46058 al 46059.

## Error frecuente

`=DATE(2026,5,2)` representa el 2 de mayo. Has intercambiado el mes y el día. Identifica el mes antes de escribir el segundo argumento.

## Nota

El botón de práctica usa A1 en Scratch, y A11 y A21 si hay más fórmulas. Las direcciones de los pasos dejan sitio para conservar cada ejemplo en Excel.

## Para recordar

Separa el orden en que creas la fecha de la manera en que se ve en la celda.

## Ejercicio

Construye el último día de enero de 2026 y avanza un día. ¿A qué fecha llegas?

### Solución

`=DATE(2026,1,31)+1` llega al 1 de febrero de 2026 porque después del día 31 termina enero.
