---
titulo: cummin y cummax
orden: 40
busqueda:
  - cummin y cummax
  - registrar récords diarios
  - pandas acumulados y secuencias
plantilla: curso
---

## Explicación

Calculan el menor o mayor valor observado hasta cada posición.

## Ejemplo [1] · Registrar récords diarios

```python probar
pd.DataFrame({'ventas':diario,'minimo':diario.cummin(),'maximo':diario.cummax()})
```

No equivalen al mínimo o máximo de toda la serie.

### Resultado · Ver resultado en pandas 2.2.3

```text
            ventas  minimo  maximo
2026-02-01     100     100     100
2026-02-02     200     100     200
2026-02-03      50      50     200
2026-02-04     150      50     200
```

## Para recordar

No equivalen al mínimo o máximo de toda la serie.
