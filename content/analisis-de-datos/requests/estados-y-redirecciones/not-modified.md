---
titulo: 304 y caché condicional
orden: 80
busqueda:
  - "304"
  - cache
  - ETag
plantilla: curso
---

## Explicación

304 indica que la representación almacenada sigue vigente ante una petición condicional.

## Ejemplo [1] · Consultar si cambió un recurso

```python probar
r = requests.get(BASE + "/versioned", headers={"If-None-Match": '"v1"'}, timeout=5)
print(r.status_code, len(r.content))
```

Un 304 no trae la representación nueva.

### Resultado

304 0.

## Para recordar

Un 304 no trae la representación nueva.
