---
titulo: DATEPART y DATENAME
orden: 30
busqueda:
  - extraer año
  - mes
  - trimestre
plantilla: curso
---

## Explicación

DATEPART devuelve una parte numérica; DATENAME devuelve su nombre textual.

## Ejemplo [1] · Extraer número de mes

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
DATEPART('month',[Fecha])
```

### Resultado

Linea 6: 3.

## Para recordar

Ordena por número o fecha, no por nombre alfabético.
