---
titulo: Escalas semánticas
orden: 50
busqueda:
  - Escalas semánticas
  - Fijar una escala de inversión
plantilla: curso
---

## Explicación

`hue_norm` y `size_norm` fijan el rango de referencia para variables numéricas.

## Ejemplo [1] · Fijar una escala de inversión

```python probar
sns.scatterplot(data=ventas, x="pedidos", y="ingresos", hue="inversion", hue_norm=(0, 60), palette="viridis")
```

El color depende de una escala de inversión fija.

### Resultado

Gradiente de color para los montos de inversión.

## Para recordar

Usa los mismos límites para comparar gráficos con la misma escala.
