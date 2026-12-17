---
titulo: Hist y KDE
orden: 40
busqueda:
  - Hist y KDE
  - Visualizar densidad de ingresos
plantilla: curso
---

## Explicación

Hist estima frecuencias por intervalos; KDE estima densidad suave.

## Ejemplo [1] · Visualizar densidad de ingresos

```python probar
so.Plot(ventas, x="ingresos", color="canal").add(so.Line(), so.KDE()).show()
```

KDE estima una curva por canal.

### Resultado

Dos curvas suavizadas.

## Para recordar

La densidad no representa conteo directo.
