---
titulo: check_circular
orden: 90
busqueda:
  - ciclo
  - referencia circular
  - ValueError
plantilla: curso
---

## Explicación

`check_circular=True` detecta ciclos en estructuras contenedoras durante la serialización. Desactivarlo puede provocar recursión excesiva.

## Ejemplo [1] · Detectar un ciclo

```python probar
v = []
v.append(v)
try:
    json.dumps(v)
except ValueError as e:
    print(str(e))
```

La lista contiene una referencia a sí misma.

### Resultado

`Circular reference detected`.

## Para recordar

Representa relaciones cíclicas mediante identificadores, no referencias al mismo objeto.
