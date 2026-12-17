---
titulo: allow_nan
orden: 80
busqueda:
  - NaN
  - infinito
  - JSON estricto
plantilla: curso
---

## Explicación

Por defecto, Python permite escribir `NaN`, `Infinity` y `-Infinity`, aunque no son números JSON estándar. `allow_nan=False` rechaza esos valores.

## Ejemplo [1] · Rechazar un valor no finito

```python probar
try:
    json.dumps({"monto": float("nan")}, allow_nan=False)
except ValueError:
    print("Monto no finito")
```

El codificador rechaza el valor especial.

### Resultado

`Monto no finito`.

## Para recordar

Para intercambio interoperable, decide cómo tratar no finitos antes de exportar.
