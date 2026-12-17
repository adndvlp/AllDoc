---
titulo: moveaxis
orden: 90
busqueda:
  - moveaxis
  - pasar el último eje al comienzo.
plantilla: curso
---

## Explicación

Mueve ejes a nuevas posiciones manteniendo el orden relativo de los demás.

## Ejemplo [1] · Pasar el último eje al comienzo

```python probar
a = np.zeros((2, 3, 4))
print(np.moveaxis(a, -1, 0).shape)
```

Es útil para reorganizar dimensiones sin reordenar manualmente cada eje.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(4, 2, 3)
```

## Para recordar

Es útil para reorganizar dimensiones sin reordenar manualmente cada eje.
