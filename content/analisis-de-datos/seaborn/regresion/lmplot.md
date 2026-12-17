---
titulo: lmplot
orden: 80
busqueda:
  - lmplot
  - Comparar tendencia por región
plantilla: curso
---

## Explicación

Interfaz figure-level que permite ajustar una regresión por grupo o faceta.

## Ejemplo [1] · Comparar tendencia por región

```python probar
sns.lmplot(data=ventas, x="inversion", y="ingresos", col="region", hue="canal", ci=None)
```

Se ajusta una recta por canal en cada región.

### Resultado

Dos paneles con dos ajustes cada uno.

## Para recordar

Usa `hue`, `row` y `col` para separar ajustes.
