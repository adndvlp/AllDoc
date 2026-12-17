---
titulo: repeat y tile
orden: 80
busqueda:
  - repeat y tile
  - expandir dos escenarios de precios.
plantilla: curso
---

## Explicación

repeat repite cada elemento; tile repite un bloque completo.

## Ejemplo [1] · Expandir dos escenarios de precios

```python probar
print(np.repeat([10, 20], 3))
print(np.tile([10, 20], 3))
```

Para cálculos suele ser preferible broadcasting a replicar grandes arrays.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[10 10 10 20 20 20]
[10 20 10 20 10 20]
```

## Para recordar

Para cálculos suele ser preferible broadcasting a replicar grandes arrays.
