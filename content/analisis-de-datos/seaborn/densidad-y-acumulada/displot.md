---
titulo: displot
orden: 70
busqueda:
  - displot
  - Comparar distribuciones por región
plantilla: curso
---

## Explicación

Interfaz figure-level para histogramas, KDE y ECDF.

## Ejemplo [1] · Comparar distribuciones por región

```python probar
sns.displot(data=ventas, x="ingresos", col="region", kind="hist", bins=4)
```

Se genera un histograma separado por región.

### Resultado

Dos paneles con cuatro intervalos comunes.

## Para recordar

`kind` selecciona la distribución; `col` o `row` crea paneles.
