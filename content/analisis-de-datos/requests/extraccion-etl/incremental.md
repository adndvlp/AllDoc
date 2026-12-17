---
titulo: Extracción completa e incremental
orden: 20
busqueda:
  - full load
  - incremental
  - since
plantilla: curso
---

## Explicación

Una extracción completa recorre toda la fuente; una incremental solicita datos nuevos o actualizados desde un punto de control.

## Ejemplo [1] · Solicitar pedidos desde una fecha

```python probar
r = requests.get(BASE + "/orders", params={"since": "2026-08-03", "limit": 10}, timeout=5)
r.raise_for_status()
print([x["id"] for x in r.json()["data"]])
```

El parámetro de fecha depende de la API; pagina también la extracción incremental.

### Resultado

[103, 104].

## Para recordar

El parámetro de fecha depende de la API; pagina también la extracción incremental.
