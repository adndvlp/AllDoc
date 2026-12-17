---
titulo: barplot
orden: 20
busqueda:
  - barplot
  - Comparar pedidos medios
plantilla: curso
---

## Explicación

Muestra una estimación numérica por categoría mediante barras.

## Ejemplo [1] · Comparar pedidos medios

```python probar
sns.barplot(data=ventas, x="region", y="pedidos", errorbar=None, color="steelblue")
```

Se promedian los pedidos dentro de cada región.

### Resultado

Norte 12; Sur 14.

## Para recordar

La media es el estimador predeterminado, no la suma.
