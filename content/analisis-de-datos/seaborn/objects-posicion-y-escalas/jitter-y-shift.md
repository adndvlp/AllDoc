---
titulo: Jitter y Shift
orden: 30
busqueda:
  - Jitter y Shift
  - Separar puntos de una categoría
plantilla: curso
---

## Explicación

Jitter introduce desplazamiento aleatorio controlado; Shift aplica un desplazamiento fijo.

## Ejemplo [1] · Separar puntos de una categoría

```python probar
so.Plot(ventas, x="canal", y="ingresos").add(so.Dot(), so.Jitter(width=.3, seed=42)).show()
```

El desplazamiento lateral ayuda a ver observaciones repetidas.

### Resultado

Ocho puntos por canal con desplazamiento horizontal.

## Para recordar

No interpretes la posición desplazada como dato original.
