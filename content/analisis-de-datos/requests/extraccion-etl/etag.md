---
titulo: Caché y ETag
orden: 60
busqueda:
  - cache
  - ETag
  - If-None-Match
plantilla: curso
---

## Explicación

ETag identifica una versión de una representación. If-None-Match permite comprobar si la copia local sigue vigente.

## Ejemplo [1] · Reutilizar datos si no cambiaron

```python probar
a = requests.get(BASE + "/versioned", timeout=5)
a.raise_for_status()
b = requests.get(BASE + "/versioned", headers={"If-None-Match": a.headers["ETag"]}, timeout=5)
b.raise_for_status()
print(b.status_code, a.json() if b.status_code == 304 else b.json())
```

Requests no mantiene por defecto una caché HTTP de respuestas.

### Resultado

304 {'version': 1}.

## Para recordar

Requests no mantiene por defecto una caché HTTP de respuestas.
