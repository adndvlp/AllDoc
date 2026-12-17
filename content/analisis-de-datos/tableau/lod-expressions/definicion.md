---
titulo: LOD Expressions
orden: 10
busqueda:
  - level of detail
  - LOD
  - granularidad
plantilla: curso
---

## Explicación

Una expresión de nivel de detalle (LOD) calcula agregados a una granularidad explícita, independiente o relativa a la vista.

## Ejemplo [1] · Ventas de cada cliente

Crea un campo calculado con esta expresión:

```text
{ FIXED [ClienteID] : SUM([Ventas]) }; pon ClienteID en Rows y MIN del campo en Text.
```

### Resultado

C01 500, C02 900, C03 150, C04 200.

## Para recordar

FIXED fija dimensiones; INCLUDE añade; EXCLUDE quita.
