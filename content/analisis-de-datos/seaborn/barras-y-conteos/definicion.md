---
titulo: Barras y conteos
orden: 10
busqueda:
  - Barras y conteos
  - Contar registros por canal
plantilla: curso
---

## Explicación

Los gráficos de barras comparan estimaciones o recuentos por categoría.

## Ejemplo [1] · Contar registros por canal

```python probar
sns.countplot(data=ventas, x="canal", color="steelblue")
```

Cada registro aporta una unidad.

### Resultado

Online 8; Tienda 8.

## Para recordar

`barplot` resume una medida; `countplot` cuenta filas.
