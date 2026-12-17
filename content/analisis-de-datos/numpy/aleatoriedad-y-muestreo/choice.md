---
titulo: choice
orden: 50
busqueda:
  - choice
  - tomar una muestra de tickets.
plantilla: curso
---

## Explicación

Selecciona valores aleatoriamente, con o sin reemplazo y pesos p opcionales.

## Ejemplo [1] · Tomar una muestra de tickets

```python probar
r = np.random.default_rng(42)
print(r.choice(importes, size=3, replace=False))
print(r.choice(['A', 'B'], size=5, p=[0.8, 0.2]))
```

replace=False evita elegir la misma posición dos veces; con valores repetidos aún puede haber valores iguales.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[200 100 400]
['A' 'A' 'B' 'A' 'A']
```

## Para recordar

replace=False evita elegir la misma posición dos veces; con valores repetidos aún puede haber valores iguales.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.
