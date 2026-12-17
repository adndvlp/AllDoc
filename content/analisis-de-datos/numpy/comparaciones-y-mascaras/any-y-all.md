---
titulo: any y all
orden: 60
busqueda:
  - any y all
  - comprobar objetivos por sucursal.
plantilla: curso
---

## Explicación

any comprueba si al menos un elemento es verdadero; all si todos son verdaderos.

## Ejemplo [1] · Comprobar objetivos por sucursal

```python probar
print(np.any(ventas >= 300, axis=1))
print(np.all(ventas >= 100, axis=1))
```

Ambas aceptan axis para comprobar grupos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[False  True False]
[ True  True  True]
```

## Para recordar

Ambas aceptan axis para comprobar grupos.
