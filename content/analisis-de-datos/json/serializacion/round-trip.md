---
titulo: Round-trip
orden: 40
busqueda:
  - ida y vuelta
  - conservar tipos
plantilla: curso
---

## Explicación

Un round-trip serializa y deserializa para comprobar si los valores se conservan. No todos los tipos Python tienen una representación idéntica en JSON.

## Ejemplo [1] · Comprobar un registro

```python probar
p = {"id": 101, "pagado": True, "monto": 120.5}
print(json.loads(json.dumps(p)) == p)
```

Estos tipos son compatibles en ambos sentidos.

### Resultado

`True`.

## Para recordar

Compara datos y tipos cuando sean importantes.
