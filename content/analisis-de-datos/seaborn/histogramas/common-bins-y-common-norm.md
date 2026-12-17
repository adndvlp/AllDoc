---
titulo: common_bins y common_norm
orden: 60
busqueda:
  - common_bins y common_norm
  - Comparar distribuciones relativas
plantilla: curso
---

## Explicación

`common_bins` comparte bordes de intervalos; `common_norm` decide si se normaliza conjuntamente o por grupo.

## Ejemplo [1] · Comparar distribuciones relativas

```python probar
sns.histplot(data=ventas, x="ingresos", hue="canal", bins=4, stat="probability", common_bins=True, common_norm=False)
```

Cada canal se normaliza por separado.

### Resultado

Las alturas de cada canal suman 1.

## Para recordar

Para comparar distribuciones relativas, usa bordes comunes y normalización por grupo.
