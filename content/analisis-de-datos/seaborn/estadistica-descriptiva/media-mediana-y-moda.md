---
titulo: Media, mediana y moda
orden: 20
busqueda:
  - Media, mediana y moda
  - Comparar medidas de centro
plantilla: curso
---

## Explicación

La media promedia valores, la mediana divide los datos ordenados y la moda identifica los más frecuentes.

## Ejemplo [1] · Comparar medidas de centro

```python probar
s = ventas["ingresos"]
print(s.mean(), s.median(), s.mode().tolist())
```

Se calculan tres medidas con pandas.

### Resultado

Media 130, mediana 130 y modas 120 y 140.

## Para recordar

La media suele ser más sensible a valores extremos.
