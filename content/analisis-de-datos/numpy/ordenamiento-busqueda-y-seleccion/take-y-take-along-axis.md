---
titulo: take y take_along_axis
orden: 80
busqueda:
  - take y take_along_axis
  - obtener los dos mejores trimestres por sucursal.
plantilla: curso
---

## Explicación

take selecciona los mismos índices por un eje; take_along_axis permite índices diferentes en cada fila o sección.

## Ejemplo [1] · Obtener los dos mejores trimestres por sucursal

```python probar
i = np.argsort(ventas, axis=1)[:, -2:]
print(np.take(ventas, [0, 2], axis=1))
print(np.take_along_axis(ventas, i, axis=1))
```

take_along_axis es útil junto con argsort por eje.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 200]
 [150 250]
 [200 200]]
[[200 250]
 [250 350]
 [200 200]]
```

## Para recordar

take_along_axis es útil junto con argsort por eje.
