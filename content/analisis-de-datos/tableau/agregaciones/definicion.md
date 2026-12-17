---
titulo: Agregaciones
orden: 10
busqueda:
  - sum
  - aggregate
  - group by
plantilla: curso
---

## Explicación

Una agregación resume las filas en cada marca de la vista. La dimensión presente determina el grupo.

## Ejemplo [1] · Sumar ventas

Crea un campo calculado con esta expresión y muéstralo en Text (Marks):

```text
SUM([Ventas])
```

### Resultado

1750\.

## Para recordar

Sin dimensiones se obtiene normalmente una marca agregada.
