---
titulo: apply_along_axis
orden: 60
busqueda:
  - apply_along_axis
  - obtener amplitud de ventas por sucursal.
plantilla: curso
---

## Explicación

Aplica una función 1D a cada sección de un eje de un array.

## Ejemplo [1] · Obtener amplitud de ventas por sucursal

```python probar
print(np.apply_along_axis(np.ptp, 1, ventas))
```

Suele ser menos eficiente que una reducción vectorizada nativa; úsala para lógica específica.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150 200  50]
```

## Para recordar

Suele ser menos eficiente que una reducción vectorizada nativa; úsala para lógica específica.
