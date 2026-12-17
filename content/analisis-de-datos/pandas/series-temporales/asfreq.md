---
titulo: asfreq
orden: 50
busqueda:
  - asfreq
  - restaurar días ausentes
  - pandas series temporales
plantilla: curso
---

## Explicación

Ajusta una serie a una frecuencia sin agregar; crea faltantes para etiquetas ausentes.

## Ejemplo [1] · Restaurar días ausentes

```python probar
diario.iloc[[0,2,3]].asfreq('D')
```

asfreq no suma observaciones; resample sí puede hacerlo.

### Resultado · Ver resultado en pandas 2.2.3

```text
2026-02-01    100.0
2026-02-02      NaN
2026-02-03     50.0
2026-02-04    150.0
Freq: D
```

## Para recordar

asfreq no suma observaciones; resample sí puede hacerlo.
