---
titulo: whis, showfliers y showmeans
orden: 30
busqueda:
  - whis, showfliers y showmeans
  - Mostrar la media y mantener los atípicos
plantilla: curso
---

## Explicación

`whis` ajusta el criterio de los bigotes; `showfliers` y `showmeans` controlan puntos extremos y media.

## Ejemplo [1] · Mostrar la media y mantener los atípicos

```python probar
sns.boxplot(data=ventas, x="canal", y="ingresos", whis=1.5, showfliers=True, showmeans=True)
```

Se añade un marcador para la media.

### Resultado

Cajas con medianas y marcadores de media.

## Para recordar

Ocultar atípicos no los elimina de los datos.
