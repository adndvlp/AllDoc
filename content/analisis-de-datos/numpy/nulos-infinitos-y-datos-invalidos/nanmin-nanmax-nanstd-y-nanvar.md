---
titulo: nanmin, nanmax, nanstd y nanvar
orden: 50
busqueda:
  - nanmin, nanmax, nanstd y nanvar
  - resumir datos incompletos.
plantilla: curso
---

## Explicación

Calculan extremos y dispersión ignorando NaN.

## Ejemplo [1] · Resumir datos incompletos

```python probar
print(np.nanmin(faltantes), np.nanmax(faltantes))
print(np.nanstd(faltantes).round(2), np.nanvar(faltantes).round(2))
```

No confundas ignorar nulos con sustituirlos por cero.

### Resultado · Ver resultado en NumPy 2.3.5

```text
100.0 300.0
81.65 6666.67
```

## Para recordar

No confundas ignorar nulos con sustituirlos por cero.
