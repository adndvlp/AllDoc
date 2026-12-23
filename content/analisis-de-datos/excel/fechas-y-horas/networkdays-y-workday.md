---
titulo: NETWORKDAYS y WORKDAY
orden: 70
busqueda: [DIAS.LAB, DIA.LAB, SLA]
ensena: calendario-laboral
terminos: [NETWORKDAYS, DIAS.LAB, WORKDAY, DIA.LAB, días laborables]
referencia: https://support.microsoft.com/es-es/excel/functions/networkdays-function
---

## Qué aprenderás

A contar jornadas de trabajo y a calcular el día en que vence un plazo.

## Para qué sirve

El lunes 5 de enero se recibe un pedido. El taller trabaja de lunes a viernes. Quieres conocer los días disponibles esa semana y la fecha que queda cinco días de trabajo después de recibirlo.

## Idea intuitiva

Marca solo los días en que abre el taller. Para medir la semana sí cuentas el lunes. Para avanzar desde el lunes, el primer paso te lleva al martes.

```datos
tablas:
  - nombre: enero de 2026
    columnas: [día, trabajo, pasos]
    filas: [[lunes 5, sí, inicio], [martes 6, sí, '1'], [miércoles 7, sí, '2'], [jueves 8, sí, '3'], [viernes 9, sí, '4'], [sábado 10, no, —], [domingo 11, no, —], [lunes 12, sí, '5']]
    resaltar: {filas: [8]}
descripcion: Se empieza el lunes 5. De martes a viernes se avanzan cuatro jornadas. Sábado y domingo se saltan y el quinto paso llega al lunes 12 resaltado.
```

## Definición precisa

NETWORKDAYS (DIAS.LAB) cuenta los días laborables del intervalo, incluidos los extremos si se trabaja en ellos. WORKDAY (DIA.LAB) parte de una fecha y avanza la cantidad de jornadas indicada. Las dos funciones omiten sábados y domingos y admiten una lista opcional de festivos.

## Ejemplo [1] · Distinguir duración y fecha de entrega

1. En A801 y A802 de Scratch escribe una fórmula por celda. Con DATE crea las fechas en orden de año, mes y día. La primera fórmula abarca del lunes 5 al viernes 9 de enero.

2. En la segunda fórmula, comienza el lunes 5 y avanza cinco jornadas. No añadas festivos. Pulsa Entrar tras cada línea y selecciona A802.

```excel probar
=NETWORKDAYS(DATE(2026,1,5),DATE(2026,1,9))
=WORKDAY(DATE(2026,1,5),5)
```

### Resultado

```text
5
46034
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=WORKDAY(DATE(2026,1,5),5)'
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
    - ['5', '']
    - ['46034', '']
  desde: A801
  pestana: Scratch
  mostrar: A801:B802
  seleccionar: A802
descripcion: En Scratch, tras pulsar Entrar, A801 muestra 5 y A802 muestra 46034. Con A802 seleccionada, la barra de fórmulas muestra =WORKDAY(DATE(2026,1,5),5).
```

Del lunes 5 al viernes 9 se cuentan cinco días de trabajo. Cinco jornadas después del lunes 5 es lunes 12 de enero de 2026, que tiene el número de serie 46034. En la web se usan A1 y A11.

## Comprueba

Si el inicio y el final del recuento son el mismo lunes y el taller abre, ¿qué devuelve NETWORKDAYS?

### Respuesta

Devuelve 1. Ese lunes sí cuenta como jornada de trabajo.

## Error frecuente

Para terminar el viernes 9 sería un error avanzar cinco días desde el lunes 5. Usa `=WORKDAY(DATE(2026,1,5),4)`. Al dar cuatro pasos llegas al viernes, número de serie 46031.

## Para recordar

Distingue las casillas marcadas en el calendario de los pasos que das para llegar a otra fecha.

## Ejercicio

Sin festivos, ¿cuántas jornadas hay del viernes 9 al lunes 12 de enero de 2026? ¿Qué fecha está a una jornada del viernes?

### Solución

`=NETWORKDAYS(DATE(2026,1,9),DATE(2026,1,12))` cuenta 2, viernes y lunes. `=WORKDAY(DATE(2026,1,9),1)` devuelve 46034, lunes 12. El fin de semana queda fuera de las dos cuentas.
