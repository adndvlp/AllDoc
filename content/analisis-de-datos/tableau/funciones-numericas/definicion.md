---
titulo: Funciones numéricas
orden: 10
busqueda:
  - round
  - abs
  - operaciones
plantilla: curso
---

## Explicación

Transforman valores numéricos para redondear, calcular magnitudes y construir métricas.

## Ejemplo [1] · Calcular margen redondeado

Crea un campo calculado con esta expresión y muéstralo en Text (Marks):

```text
ROUND(SUM([Ventas]-[Costo])/SUM([Ventas]),4)
```

### Resultado

0.3657.

## Para recordar

No confundas redondear con mostrar menos decimales.
