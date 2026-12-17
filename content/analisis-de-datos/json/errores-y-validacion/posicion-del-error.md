---
titulo: Posición del error
orden: 30
busqueda:
  - lineno colno pos
  - localizar error
plantilla: curso
---

## Explicación

`JSONDecodeError` ofrece `msg`, `pos`, `lineno`, `colno` y `doc` para diagnosticar el texto. `pos` comienza en cero; línea y columna en uno.

## Ejemplo [1] · Localizar un valor faltante

```python probar
try:
    json.loads('{"id": }')
except json.JSONDecodeError as e:
    print(e.pos, e.lineno, e.colno)
```

El cierre aparece donde se esperaba un valor.

### Resultado

`7 1 8`.

## Para recordar

Inspecciona línea y columna antes de corregir.
