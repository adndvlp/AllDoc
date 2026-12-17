---
titulo: Enlaces next
orden: 50
busqueda:
  - response.links
  - rel=next
plantilla: curso
---

## Explicación

Algunas APIs entregan la URL de la próxima página en Link o en el JSON.

## Ejemplo [1] · Seguir enlaces de paginación

```python probar
filas = []
url = BASE + "/pedidos"
with demo() as c:
    while url:
        assert httpx.URL(url).host == "ventas.example" and httpx.URL(url).scheme == "https"
        r = c.get(url).raise_for_status()
        filas.extend(r.json()["items"])
        url = r.links.get("next", {}).get("url")
print(len(filas))
```

Valida host y esquema de enlaces antes de reenviar credenciales; limita páginas para evitar ciclos.

### Resultado

`4`.

## Para recordar

Valida host y esquema de enlaces antes de reenviar credenciales; limita páginas para evitar ciclos.
