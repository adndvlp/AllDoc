---
titulo: MEDIAN y dispersión
orden: 50
busqueda:
  - mediana
  - desviación estándar
  - varianza
plantilla: curso
---

## Explicación

MEDIAN devuelve la mediana; STDEV y VAR estiman dispersión muestral, con variantes poblacionales.

## Ejemplo [1] · Mediana de ventas

Crea un campo calculado con esta expresión y muéstralo en Text (Marks):

```text
MEDIAN([Ventas])
```

### Resultado

200\.

## Para recordar

La mediana es menos sensible a valores extremos que AVG.

## Nota

Disponibilidad según conector; usa extract si la función no está soportada.
