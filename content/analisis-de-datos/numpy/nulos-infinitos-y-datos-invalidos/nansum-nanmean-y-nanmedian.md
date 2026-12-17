---
titulo: nansum, nanmean y nanmedian
orden: 40
busqueda:
  - nansum, nanmean y nanmedian
  - calcular métricas con un dato faltante.
plantilla: curso
---

## Explicación

Estas reducciones ignoran NaN; no ignoran infinitos automáticamente.

## Ejemplo [1] · Calcular métricas con un dato faltante

```python probar
print(np.nansum(faltantes), np.nanmean(faltantes), np.nanmedian(faltantes))
```

Un grupo con todo NaN devuelve NaN para nanmean, mientras nansum devuelve cero.

### Resultado · Ver resultado en NumPy 2.3.5

```text
600.0 200.0 200.0
```

## Para recordar

Un grupo con todo NaN devuelve NaN para nanmean, mientras nansum devuelve cero.
