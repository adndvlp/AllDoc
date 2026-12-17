---
titulo: catplot
orden: 80
busqueda:
  - catplot
  - Comparar cajas por región
plantilla: curso
---

## Explicación

Interfaz figure-level para los gráficos categóricos.

## Ejemplo [1] · Comparar cajas por región

```python probar
sns.catplot(data=ventas, x="canal", y="ingresos", col="region", kind="box")
```

Cada región recibe un panel con sus dos canales.

### Resultado

Dos paneles de boxplots.

## Para recordar

Selecciona `kind` y luego configura facetas.
