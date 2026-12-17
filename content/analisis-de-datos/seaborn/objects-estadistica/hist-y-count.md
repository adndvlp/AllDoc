---
titulo: Hist y Count
orden: 30
busqueda:
  - Hist y Count
  - Contar registros por canal
plantilla: curso
---

## Explicación

Hist agrupa una medida en intervalos; Count cuenta observaciones dentro de grupos.

## Ejemplo [1] · Contar registros por canal

```python probar
so.Plot(ventas, x="canal").add(so.Bar(), so.Count()).show()
```

Count produce un valor de conteo por canal.

### Resultado

Dos barras de 8.

## Para recordar

Hist es para intervalos numéricos; Count para recuentos por categoría.
