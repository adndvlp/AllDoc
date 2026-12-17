---
titulo: Interpolación y cálculo numérico
orden: 10
busqueda:
  - Interpolación y cálculo numérico
  - estimar ventas entre dos periodos
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

NumPy aproxima valores entre observaciones y operaciones matemáticas discretas sobre muestras.

## Ejemplo [1] · Estimar ventas entre dos periodos

```python probar
print(np.interp([1.5, 2.5], [1, 2, 3], [100, 200, 400]))
```

Los resultados dependen del espaciado, la escala y el modelo elegido.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150. 300.]
```

## Para recordar

Los resultados dependen del espaciado, la escala y el modelo elegido.
