---
titulo: Agg y Est
orden: 20
busqueda:
  - Agg y Est
  - Estimar media con intervalo
plantilla: curso
---

## Explicación

Agg produce un estadístico por grupo; Est añade un intervalo asociado al estadístico.

## Ejemplo [1] · Estimar media con intervalo

```python probar
so.Plot(ventas, x="canal", y="ingresos").add(so.Range(), so.Est(errorbar=("ci",95), seed=42)).add(so.Dot(), so.Agg("mean")).show()
```

Se dibuja el intervalo junto a la media.

### Resultado

Dos estimaciones con intervalos de confianza.

## Para recordar

Agg sirve para totales y medias; Est cuando también quieres incertidumbre o dispersión.
