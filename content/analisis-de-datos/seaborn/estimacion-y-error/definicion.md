---
titulo: Estimación y barras de error
orden: 10
busqueda:
  - Estimación y barras de error
  - Comparar ingresos medios
plantilla: curso
---

## Explicación

Algunos gráficos calculan un resumen estadístico y un intervalo automáticamente.

## Ejemplo [1] · Comparar ingresos medios

```python probar
sns.barplot(data=ventas, x="canal", y="ingresos", errorbar=None, color="steelblue")
```

Cada barra resume varias observaciones.

### Resultado

Online 140; Tienda 120.

## Para recordar

Identifica qué estima cada gráfico antes de interpretar una barra o una línea.
