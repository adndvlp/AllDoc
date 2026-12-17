---
titulo: Normalización min-max
orden: 30
busqueda:
  - Normalización min-max
  - reescalar tickets.
plantilla: curso
---

## Explicación

Reescala datos con (x-min)/(max-min), normalmente al rango de cero a uno.

## Ejemplo [1] · Reescalar tickets

```python probar
a = importes.astype(float)
print(((a - a.min()) / np.ptp(a)).round(3))
```

El importe menor pasa a cero, el mayor a uno y los demás quedan entre esos extremos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[0.    0.5   0.167 1.    0.667 0.333]
```

## Para recordar

Una columna constante tiene rango cero y requiere una política específica.
