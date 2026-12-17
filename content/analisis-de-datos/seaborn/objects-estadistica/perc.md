---
titulo: Perc
orden: 50
busqueda:
  - Perc
  - Mostrar tres percentiles por canal
plantilla: curso
---

## Explicación

`Perc` reemplaza observaciones por percentiles de los grupos.

## Ejemplo [1] · Mostrar tres percentiles por canal

```python probar
so.Plot(ventas, x="canal", y="ingresos").add(so.Dot(), so.Perc([25, 50, 75])).show()
```

Se obtienen los percentiles 25, 50 y 75 por canal.

### Resultado

Tres puntos por canal.

## Para recordar

Especifica los niveles que deseas resumir.
