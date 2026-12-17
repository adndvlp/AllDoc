---
titulo: Valores faltantes y nan_policy
orden: 40
busqueda:
  - NaN
  - omit
  - propagate
  - raise
  - missing
plantilla: curso
---

## Explicación

Muchas funciones permiten propagar, omitir o rechazar NaN.

## Ejemplo [1] · Obtener el error estándar sin datos ausentes

```python probar
print(round(stats.sem(ventas_nan, nan_policy='omit'), 3))
```

Se analizan cuatro valores válidos.

### Resultado

```text
26.3
```

## Para recordar

Omitir no equivale a reemplazar por cero.

## Nota

No todas las funciones aceptan nan_policy; comprueba su firma.
