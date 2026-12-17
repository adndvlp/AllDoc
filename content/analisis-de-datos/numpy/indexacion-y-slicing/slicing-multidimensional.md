---
titulo: Slicing multidimensional
orden: 50
busqueda:
  - Slicing multidimensional
  - seleccionar dos sucursales y dos trimestres.
plantilla: curso
---

## Explicación

Combina slices por eje para extraer una región rectangular.

## Ejemplo [1] · Seleccionar dos sucursales y dos trimestres

```python probar
print(ventas[:2, 1:3])
```

Seleccionar 0:2 en filas y 1:3 en columnas produce un bloque de 2 × 2.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[150 200]
 [200 250]]
```

## Para recordar

Seleccionar 0:2 en filas y 1:3 en columnas produce un bloque de 2 × 2.
