---
titulo: WEEKDAY y WEEKNUM
orden: 80
busqueda: [DIASEM, NUM.DE.SEMANA]
ensena: numeracion-semanal
terminos: [WEEKDAY, DIASEM, WEEKNUM, NUM.DE.SEMANA]
referencia: https://support.microsoft.com/es-es/excel/functions/weekday-function
---

## Qué aprenderás

A distinguir la posición del día dentro de la semana del número de semana del año.

## Para qué sirve

El informe dice «1» para el lunes 5 de enero de 2026 y el calendario semanal dice «2». Necesitas averiguar qué numeró cada uno.

## Idea intuitiva

En un calendario de filas semanales, un día tiene dos direcciones. La columna indica si es lunes, martes u otro día. La fila indica la semana.

```datos
tablas:
  - nombre: enero de 2026
    columnas: [semana, lunes, domingo]
    filas: [['1', diciembre, '4'], ['2', '5', '11'], ['3', '12', '18']]
    resaltar: {filas: [2]}
descripcion: La semana 1 contiene el jueves 1 de enero y termina el domingo 4. La segunda, resaltada, abarca del lunes 5 al domingo 11. El lunes 12 empieza la tercera.
```

## Definición precisa

WEEKDAY (DIASEM) numera los días y WEEKNUM (NUM.DE.SEMANA) numera las semanas. Con el segundo argumento 2, ambas toman el lunes como comienzo. Con esa opción WEEKNUM cuenta como semana 1 la que contiene el 1 de enero.

## Ejemplo [1] · Identificar el lunes de la segunda semana

1. En A811 y A812 de Scratch escribe las dos funciones, una por celda. Usa DATE con 2026, 1 y 5 para indicar el 5 de enero.

2. Pon el 2 después del paréntesis que cierra DATE, separado por una coma. Pulsa Entrar después de cada línea y selecciona A812.

```excel probar
=WEEKDAY(DATE(2026,1,5),2)
=WEEKNUM(DATE(2026,1,5),2)
```

### Resultado

```text
1
2
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=WEEKNUM(DATE(2026,1,5),2)'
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
    - ['1', '']
    - ['2', '']
  desde: A811
  pestana: Scratch
  mostrar: A811:B812
  seleccionar: A812
descripcion: En Scratch, tras pulsar Entrar, A811 muestra 1 y A812 muestra 2. Con A812 seleccionada, la barra de fórmulas muestra =WEEKNUM(DATE(2026,1,5),2).
```

El lunes es el primer día según la regla elegida. El jueves 1 de enero ya pertenecía a la semana 1, por eso el lunes 5 está en la semana 2. En la práctica se leen en A1 y A11.

## Comprueba

¿Qué dos números le corresponden al domingo 11 de enero con esta regla?

### Respuesta

7 y 2. Es el último día de la misma semana que empezó el lunes 5.

## Error frecuente

`=WEEKDAY(DATE(2026,1,5))` devuelve 2 porque al omitir la opción el primer día es domingo. Escribe la opción 2 si tu informe empieza en lunes.

## Para recordar

Di qué día inicia la semana y cómo se decide cuál es la primera del año.

## Ejercicio

Calcula los dos números del lunes 12 de enero de 2026 con el mismo calendario.

### Solución

`=WEEKDAY(DATE(2026,1,12),2)` da 1 y `=WEEKNUM(DATE(2026,1,12),2)` da 3. Es un nuevo lunes y empieza la semana siguiente.
