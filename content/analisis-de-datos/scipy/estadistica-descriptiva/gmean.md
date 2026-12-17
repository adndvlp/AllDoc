---
titulo: Media geométrica
orden: 40
busqueda:
  - gmean
  - crecimiento
  - compuesto
plantilla: curso
---

## Explicación

Promedia factores multiplicativos positivos; es útil para crecimiento compuesto.

## Ejemplo [1] · Calcular crecimiento medio de dos periodos

```python probar
factores = [1.10, 1.21]
print(round((stats.gmean(factores)-1)*100, 2))
```

Se resta uno al factor medio para obtener el porcentaje.

### Resultado

```text
15.37
```

## Para recordar

Promedia factores, no porcentajes directamente.
