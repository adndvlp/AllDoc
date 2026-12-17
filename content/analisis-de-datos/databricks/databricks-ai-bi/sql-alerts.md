---
titulo: SQL Alerts
orden: 50
busqueda:
  - SQL alerts
  - threshold
  - notification
plantilla: curso
---

## Explicación

Una alerta ejecuta una evaluación programada y notifica si cumple una condición.

## Ejemplo [1] · Alertar si hay demasiadas cancelaciones

1. Guarda `SELECT COUNT_IF(status='cancelled') AS n FROM orders`.
2. Crea una alerta cuyo umbral sea n>1.
3. Configura y prueba un destino autorizado.

### Resultado

El conteo de 2 cumple la condición.

## Para recordar

La condición debe corresponder al dato y periodo esperado.
