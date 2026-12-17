---
titulo: Correlación con corr
orden: 20
busqueda:
  - Correlación con corr
  - Mostrar correlaciones de negocio
plantilla: curso
---

## Explicación

`corr()` de pandas calcula la asociación entre columnas numéricas; Pearson mide asociación lineal y Spearman asociación de rangos.

## Ejemplo [1] · Mostrar correlaciones de negocio

```python probar
corr = ventas[["ingresos", "inversion", "pedidos", "satisfaccion"]].corr()
sns.heatmap(corr, annot=True, vmin=-1, vmax=1, cmap="vlag", center=0)
```

Los colores negativos y positivos se distinguen con una escala simétrica.

### Resultado

Matriz 4 × 4, con unos en la diagonal.

## Para recordar

Una correlación próxima a 0 no descarta una relación no lineal ni implica independencia.
