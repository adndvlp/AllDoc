---
titulo: Coeficiente de Tschuprow
orden: 70
busqueda:
  - association
  - tschuprow
plantilla: curso
---

## Explicación

Normaliza chi-cuadrado considerando dimensiones de la tabla.

## Ejemplo [1] · Calcular T de Tschuprow

```python probar
tabla = [[30, 20, 10], [15, 25, 20]]
print(round(stats.contingency.association(tabla, method='tschuprow'), 4))
```

Resume intensidad de asociación de una tabla 2x3.

### Resultado

```text
0.2289
```

## Para recordar

Puede diferir de V de Cramér en tablas rectangulares.
