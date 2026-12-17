---
titulo: Parámetros y URL
orden: 10
busqueda:
  - params
  - query string
  - filtros
plantilla: curso
---

## Explicación

params añade parámetros de consulta a la URL sin construirla manualmente.

## Ejemplo [1] · Filtrar pedidos

```python probar
r = requests.get(BASE + "/orders", params={"status": "completed", "limit": 10}, timeout=5)
print(r.json()["total"])
```

La API define los nombres y valores admitidos.

### Resultado

3\.

## Para recordar

La API define los nombres y valores admitidos.
