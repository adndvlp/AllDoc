---
titulo: Pendiente e intercepto
orden: 20
busqueda:
  - slope
  - intercept
  - prediccion
plantilla: curso
---

## Explicación

slope es la variación estimada de y por unidad de x; intercept es el valor estimado cuando x=0.

## Ejemplo [1] · Predecir ingresos con inversión de 4

```python probar
r = stats.linregress(publicidad, ingresos)
print(round(r.intercept+r.slope*4, 3))
```

Se sustituye x en la recta ajustada.

### Resultado

```text
9.1
```

## Para recordar

No interpretes fuera del rango observado sin justificación.
