---
titulo: approxQuantile e IQR
orden: 30
busqueda:
  - approxQuantile e IQR
  - obtener cuartiles exactos en datos pequeños
  - muestreo y estadisticas
plantilla: curso
---

## Explicación

approxQuantile estima cuantiles; el rango intercuartílico es Q3−Q1 y permite construir límites de exploración de atípicos.

## Ejemplo [1] · Obtener cuartiles exactos en datos pequeños

```python
print(orders.approxQuantile("amount",[0.25,0.75],0))
```

### Resultado

[200.0,700.0]; IQR=500.

## Para recordar

Un atípico es una señal para investigar, no necesariamente un error.
