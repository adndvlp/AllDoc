---
titulo: Next URL y Link
orden: 50
busqueda:
  - next URL
  - response.links
plantilla: curso
---

## Explicación

Algunas APIs entregan la ruta siguiente en el JSON o en el encabezado Link. urljoin resuelve rutas relativas.

## Ejemplo [1] · Seguir enlaces del encabezado

```python probar
from urllib.parse import urljoin, urlsplit
url = BASE + "/orders"
rows = []
for _ in range(10):
    r = requests.get(url, timeout=5)
    r.raise_for_status()
    rows.extend(r.json()["data"])
    nxt = r.links.get("next", {}).get("url")
    if not nxt:
        break
    url = urljoin(r.url, nxt)
    if urlsplit(url).netloc != urlsplit(BASE).netloc or urlsplit(url).scheme != urlsplit(BASE).scheme:
        raise ValueError("Destino inesperado")
else:
    raise RuntimeError("Límite de páginas")
print(len(rows))
```

Valida el destino antes de reenviar credenciales.

### Resultado

4\.

## Para recordar

Valida el destino antes de reenviar credenciales.
