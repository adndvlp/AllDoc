---
titulo: concatenate
orden: 20
busqueda:
  - concatenate
  - unir dos periodos de ventas.
plantilla: curso
---

## Explicación

Une arrays por un eje existente; axis=None aplana antes de unir.

## Ejemplo [1] · Unir dos periodos de ventas

```python probar
print(np.concatenate([ventas[:, :2], ventas[:, 2:]], axis=1))
print(np.concatenate([[100, 200], [300]]))
```

La forma debe coincidir en todos los ejes salvo el elegido.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 150 200 250]
 [150 200 250 350]
 [200 200 200 150]]
[100 200 300]
```

## Para recordar

La forma debe coincidir en todos los ejes salvo el elegido.
