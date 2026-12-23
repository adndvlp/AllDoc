---
titulo: EDATE y EOMONTH
orden: 50
busqueda: [FECHA.MES, FIN.MES]
ensena: meses-calendario
terminos: [EDATE, FECHA.MES, EOMONTH, FIN.MES]
referencia: https://support.microsoft.com/es-es/excel/functions/edate-function
---

## Qué aprenderás

A avanzar por meses y a encontrar su último día.

## Para qué sirve

La próxima cuota vence un mes después del 5 de enero. El informe se entrega al cierre de febrero. Necesitas las dos fechas sin contar días a mano.

## Idea intuitiva

Imagina dos marcas en un calendario. Una intenta conservar el número de día al pasar la página. La otra se coloca siempre en la última casilla del mes.

```datos
tablas:
  - nombre: febrero de 2026
    columnas: [día, número de serie]
    filas: [['5', '46058'], ['28', '46081']]
    resaltar: {filas: [1]}
descripcion: La cuota corresponde al 5 de febrero, resaltado. El cierre es el 28. Entre los dos números de serie hay 23 días.
```

## Definición precisa

EDATE (FECHA.MES) desplaza una fecha el número de meses indicado y conserva el día si existe. Si falta, usa el último del mes de destino. EOMONTH (FIN.MES) devuelve el último día del mes elegido. Con 0 se conserva el mes y con un número negativo se retrocede.

## Ejemplo [1] · Calcular dos vencimientos

1. En A781 y A782 de Scratch escribe una fórmula por celda. Crea las fechas con DATE en orden de año, mes y día.

2. En la primera avanza un mes desde el 5 de enero. En la segunda busca el final del propio febrero con 0. Pulsa Entrar tras cada fórmula y selecciona A782.

```excel probar
=EDATE(DATE(2026,1,5),1)
=EOMONTH(DATE(2026,2,5),0)
```

### Resultado

```text
46058
46081
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=EOMONTH(DATE(2026,2,5),0)'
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
    - ['46058', '']
    - ['46081', '']
  desde: A781
  pestana: Scratch
  mostrar: A781:B782
  seleccionar: A782
descripcion: En Scratch, tras pulsar Entrar, A781 muestra 46058 y A782 muestra 46081. Con A782 seleccionada, la barra de fórmulas muestra =EOMONTH(DATE(2026,2,5),0).
```

El resultado de EDATE es 46058, el 5 de febrero. EOMONTH da 46081, el 28 de febrero. La práctica muestra los números de serie en A1 y A11. En Excel puedes verlos como fechas con el formato de número Fecha.

## Comprueba

Si avanzas un mes desde el 31 de enero de 2026 con EDATE, ¿dónde terminas?

### Respuesta

El 28 de febrero. Al faltar el día 31, la función usa el último día que existe en febrero.

## Error frecuente

`=EDATE(DATE(2026,2,5),0)` devuelve el mismo 5 de febrero. Para pedir el cierre cambia EDATE por EOMONTH y conserva el 0.

## Para recordar

Elige si quieres conservar el día de partida o llegar al límite del mes.

## Ejercicio

Un informe del 5 de febrero de 2026 debe cerrar al final del mes siguiente. ¿Cómo hallas esa fecha?

### Solución

`=EOMONTH(DATE(2026,2,5),1)` da 46112, el 31 de marzo de 2026. El 1 avanza a marzo y la función selecciona su último día.
