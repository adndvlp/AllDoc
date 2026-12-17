---
titulo: GETPIVOTDATA
orden: 50
busqueda:
  - GETPIVOTDATA
  - recuperar total completado
plantilla: curso
---

## Explicación

Extrae un agregado de una tabla dinámica por campos y elementos.

## Ejemplo [1] · Recuperar total completado

Crea la tabla dinámica de estado en una hoja llamada Resumen desde A1; en Practica usa =GETPIVOTDATA("SUM of importe",Resumen!A1,"estado","completed") ajustando el nombre del valor al encabezado exacto de tu tabla. Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

2000\.

## Para recordar

La referencia debe apuntar a una celda de la tabla dinámica.
