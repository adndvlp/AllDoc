---
titulo: url, request y elapsed
orden: 70
busqueda:
  - URL final
  - tiempo respuesta
  - prepared request
plantilla: curso
---

## Explicación

url contiene la dirección final, request la petición preparada enviada y elapsed mide hasta recibir y analizar encabezados.

## Ejemplo [1] · Inspeccionar la petición

```python probar
r = requests.get(BASE + "/orders/101", timeout=5)
print(r.url, r.request.method, r.elapsed.total_seconds() >= 0)
```

elapsed no mide necesariamente la descarga completa.

### Resultado

http://127.0.0.1:8765/orders/101 GET True.

## Para recordar

elapsed no mide necesariamente la descarga completa.
