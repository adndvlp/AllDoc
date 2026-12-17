---
titulo: Cálculo por fila y agregado
orden: 20
busqueda:
  - row level
  - aggregate
  - AGG
plantilla: curso
---

## Explicación

Un cálculo por fila trabaja sobre registros; uno agregado trabaja sobre los valores agrupados en la vista.

## Ejemplo [1] · Calcular margen global

Crea un campo calculado con esta expresión y muéstralo en Text (Marks):

```text
SUM([Ventas]-[Costo])/SUM([Ventas])
```

### Resultado

36.57% con formato Percentage.

## Para recordar

El nivel de cálculo cambia el resultado.
