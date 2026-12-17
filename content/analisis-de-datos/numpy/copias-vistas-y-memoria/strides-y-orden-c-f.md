---
titulo: strides y orden C/F
orden: 50
busqueda:
  - strides y orden C/F
  - inspeccionar disposición de la matriz.
plantilla: curso
---

## Explicación

strides indica los bytes que se avanzan al cambiar un índice en cada eje. C ordena contiguamente por filas y F por columnas.

## Ejemplo [1] · Inspeccionar disposición de la matriz

```python probar
print(ventas.strides, ventas.flags.c_contiguous)
print(ventas.T.strides, ventas.T.flags.f_contiguous)
print(np.asfortranarray(ventas).flags.f_contiguous)
```

La transposición puede cambiar contigüidad sin mover los datos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(32, 8) True
(8, 32) True
True
```

## Para recordar

La transposición puede cambiar contigüidad sin mover los datos.
