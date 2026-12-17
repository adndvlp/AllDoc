---
titulo: Distribución F
orden: 90
busqueda:
  - f
  - dfn
  - dfd
plantilla: curso
---

## Explicación

Modela cocientes de varianzas escaladas bajo supuestos normales; aparece en ANOVA.

## Ejemplo [1] · Consultar un cuantil de F

```python probar
print(round(stats.f.ppf(0.95, dfn=2, dfd=21), 4))
```

Es un umbral de cola superior.

### Resultado

```text
3.4668
```

## Para recordar

Tiene grados de libertad de numerador y denominador.
