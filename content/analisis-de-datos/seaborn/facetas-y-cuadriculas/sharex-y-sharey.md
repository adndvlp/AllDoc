---
titulo: sharex y sharey
orden: 40
busqueda:
  - sharex y sharey
  - Comparar escalas comunes
plantilla: curso
---

## Explicación

Controlan si los paneles comparten escalas de eje.

## Ejemplo [1] · Comparar escalas comunes

```python probar
sns.catplot(data=ventas, x="canal", y="ingresos", col="region", kind="box", sharey=True)
```

Se comparte el eje Y.

### Resultado

Dos paneles con la misma escala vertical.

## Para recordar

Las escalas compartidas permiten comparar magnitudes directamente.
