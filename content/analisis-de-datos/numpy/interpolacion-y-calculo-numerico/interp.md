---
titulo: interp
orden: 20
busqueda:
  - interp
  - estimar ventas entre dos periodos.
plantilla: curso
---

## Explicación

interp hace interpolación lineal 1D entre puntos de referencia ordenados.

## Ejemplo [1] · Estimar ventas entre dos periodos

```python probar
print(np.interp([1.5, 2.5], [1, 2, 3], [100, 200, 400]))
```

Por defecto fuera del rango devuelve el valor del extremo, no extrapola linealmente.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150. 300.]
```

## Para recordar

Por defecto fuera del rango devuelve el valor del extremo, no extrapola linealmente.
