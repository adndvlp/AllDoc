---
titulo: links
orden: 80
busqueda:
  - Link header
  - next
  - paginación
plantilla: curso
---

## Explicación

links interpreta el encabezado Link como relaciones de enlaces.

## Ejemplo [1] · Obtener el enlace siguiente

```python probar
r = requests.get(BASE + "/orders", timeout=5)
print(r.links["next"]["url"])
```

La API puede devolver enlaces relativos.

### Resultado

Una ruta /orders?offset=2&limit=2.

## Para recordar

La API puede devolver enlaces relativos.
