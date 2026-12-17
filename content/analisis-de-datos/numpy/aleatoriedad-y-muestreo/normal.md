---
titulo: normal
orden: 40
busqueda:
  - normal
  - simular importes alrededor de 100.
plantilla: curso
---

## Explicación

Genera muestras de una distribución normal con media loc y desviación scale.

## Ejemplo [1] · Simular importes alrededor de 100

```python probar
r = np.random.default_rng(42)
print(r.normal(loc=100, scale=10, size=5).round(2))
```

loc fija la media del modelo y scale su desviación estándar; size solicita cinco observaciones.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[103.05  89.6  107.5  109.41  80.49]
```

## Para recordar

Una normal puede generar valores negativos; no siempre es apropiada para demanda.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.
