---
titulo: Validación con numpy.testing
orden: 40
busqueda:
  - Validación con numpy.testing
  - verificar totales y resultados aproximados.
plantilla: curso
---

## Explicación

assert_array_equal comprueba valores y forma; assert_allclose comprueba aproximación numérica con tolerancias.

## Ejemplo [1] · Verificar totales y resultados aproximados

```python probar
np.testing.assert_array_equal(ventas.sum(axis=0), [450, 550, 650, 750])
np.testing.assert_allclose(np.array([0.1 + 0.2]), [0.3])
print('Validación correcta')
```

Una aserción fallida produce AssertionError; una prueba correcta no imprime nada por sí sola.

### Resultado · Ver resultado en NumPy 2.3.5

```text
Validación correcta
```

## Para recordar

Una aserción fallida produce AssertionError; una prueba correcta no imprime nada por sí sola.
