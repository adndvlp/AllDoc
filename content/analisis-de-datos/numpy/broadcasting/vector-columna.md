---
titulo: Vector columna
orden: 40
busqueda:
  - Vector columna
  - aplicar un factor distinto por sucursal.
plantilla: curso
---

## Explicación

Una forma (n, 1) permite aplicar un valor por fila a una matriz (n, m).

## Ejemplo [1] · Aplicar un factor distinto por sucursal

```python probar
factores = np.array([1, 2, 3])
print(ventas * factores[:, None])
```

None o np.newaxis añade un eje de longitud uno.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 150 200 250]
 [300 400 500 700]
 [600 600 600 450]]
```

## Para recordar

None o np.newaxis añade un eje de longitud uno.
