---
titulo: Transposición y swapaxes
orden: 70
busqueda:
  - Transposición y swapaxes
  - intercambiar trimestres y sucursales.
plantilla: curso
---

## Explicación

T y transpose permutan ejes; swapaxes intercambia dos ejes concretos.

## Ejemplo [1] · Intercambiar trimestres y sucursales

```python probar
print(ventas.T)
print(np.transpose(ventas).shape, np.swapaxes(ventas, 0, 1).shape)
```

T en un vector 1D no cambia su forma.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 150 200]
 [150 200 200]
 [200 250 200]
 [250 350 150]]
(4, 3) (4, 3)
```

## Para recordar

T en un vector 1D no cambia su forma.
