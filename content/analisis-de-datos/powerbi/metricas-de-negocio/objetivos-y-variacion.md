---
titulo: Objetivos y variación
orden: 40
busqueda:
  - target
  - variance
  - cumplimiento
plantilla: curso
---

## Explicación

Compara resultados con una meta en el mismo grano y periodo.

## Ejemplo [1] · Medir cumplimiento mensual

```dax
Cumplimiento = DIVIDE([Ventas], [Objetivo])
Brecha = [Ventas] - [Objetivo]
```

### Resultado

Enero 2026: 80%, -50; febrero: 120%, 100.

## Para recordar

No repitas metas mensuales por cada pedido.

## Nota

Crea medidas separadas. Analiza metas solo al nivel temporal y dimensional que representan.
