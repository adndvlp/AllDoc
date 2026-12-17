---
titulo: NaT e isnat
orden: 40
busqueda:
  - NaT e isnat
  - detectar fechas ausentes.
plantilla: curso
---

## Explicación

NaT representa una fecha o duración faltante. isnat crea una máscara de estos valores.

## Ejemplo [1] · Detectar fechas ausentes

```python probar
d = np.array(['2026-01-01', 'NaT'], dtype='datetime64[D]')
print(np.isnat(d))
```

Usa isnat, no una comparación con NaT mediante ==.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[False  True]
```

## Para recordar

Usa isnat, no una comparación con NaT mediante ==.
