---
titulo: Precisión y errores numéricos
orden: 10
busqueda:
  - Precisión y errores numéricos
  - observar límites de representación
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Los tipos numéricos tienen límites y los cálculos flotantes son aproximados. NumPy puede gestionar avisos por operaciones inválidas.

## Ejemplo [1] · Observar límites de representación

```python probar
a = np.array([127], dtype=np.int8)
print(a + np.int8(1))
print(np.exp(-1000.0))
```

Comprueba el rango, dtype y tolerancia antes de confiar en un cálculo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[-128]
0.0
```

## Para recordar

Comprueba el rango, dtype y tolerancia antes de confiar en un cálculo.
