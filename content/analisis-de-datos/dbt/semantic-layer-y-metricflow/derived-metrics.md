---
titulo: Derived metrics
orden: 70
busqueda:
  - Derived metrics
  - Estimar ingreso neto hipotético del 90% (spec clásica)
plantilla: curso
---

## Explicación

Combinan métricas mediante una expresión aritmética.

## Ejemplo [1] · Estimar ingreso neto hipotético del 90% (spec clásica)

```yaml
- name: estimated_net
  label: Estimated net
  type: derived
  type_params:
    expr: revenue * 0.9
    metrics:
      - name: revenue
```

Declarar las métricas de entrada y sus alias si se usan.

### Resultado

450 total; es una regla de negocio simulada, no ingreso neto real. En spec nueva expr y metrics son claves directas.

## Para recordar

Declarar las métricas de entrada y sus alias si se usan.
