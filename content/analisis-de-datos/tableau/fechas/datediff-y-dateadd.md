---
titulo: DATEDIFF y DATEADD
orden: 50
busqueda:
  - días entre fechas
  - sumar mes
plantilla: curso
---

## Explicación

DATEDIFF calcula diferencias en unidades de fecha; DATEADD desplaza fechas.

## Ejemplo [1] · Calcular días de entrega

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
DATEDIFF('day',[Fecha],[Entrega])
```

### Resultado

Linea 1: 3; linea 6: 5.

## Para recordar

DATEDIFF cuenta cambios de unidad, no necesariamente duración exacta en segundos.
