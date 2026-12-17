---
titulo: trapezoid
orden: 40
busqueda:
  - trapezoid
  - estimar unidades acumuladas a partir de tasas.
plantilla: curso
---

## Explicación

Integra aproximadamente valores mediante trapecios. Es útil para sumar áreas entre observaciones.

## Ejemplo [1] · Estimar unidades acumuladas a partir de tasas

```python probar
print(np.trapezoid([10, 20, 30], x=[0, 1, 2]))
```

Indica x o dx; no ordena automáticamente las coordenadas. Disponible desde NumPy 2.0.

### Resultado · Ver resultado en NumPy 2.3.5

```text
40.0
```

## Para recordar

Indica x o dx; no ordena automáticamente las coordenadas. Disponible desde NumPy 2.0.
