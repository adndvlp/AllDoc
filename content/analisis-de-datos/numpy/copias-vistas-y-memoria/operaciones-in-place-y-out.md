---
titulo: Operaciones in-place y out
orden: 60
busqueda:
  - Operaciones in-place y out
  - actualizar importes sin crear otro array de salida.
plantilla: curso
---

## Explicación

Operadores como += modifican el array existente; algunas ufuncs aceptan out para escribir en un buffer elegido.

## Ejemplo [1] · Actualizar importes sin crear otro array de salida

```python probar
a = importes.copy()
a += 10
np.multiply(a, 2, out=a)
print(a)
```

El dtype de destino debe permitir el resultado; las vistas también ven cambios in-place.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[220 520 320 820 620 420]
```

## Para recordar

El dtype de destino debe permitir el resultado; las vistas también ven cambios in-place.
