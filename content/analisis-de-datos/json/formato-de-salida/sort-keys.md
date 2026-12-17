---
titulo: sort_keys
orden: 40
busqueda:
  - ordenar llaves
  - exportación estable
plantilla: curso
---

## Explicación

`sort_keys=True` ordena las claves de cada objeto al generar el JSON.

## Ejemplo [1] · Ordenar claves de un registro

```python probar
print(json.dumps({"monto": 80, "id": 102}, sort_keys=True))
```

`id` se escribe antes que `monto`.

### Resultado

`{"id": 102, "monto": 80}`.

## Para recordar

No ordena los elementos de un arreglo.
