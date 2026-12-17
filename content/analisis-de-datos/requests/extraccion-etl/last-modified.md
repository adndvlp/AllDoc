---
titulo: Last-Modified
orden: 70
busqueda:
  - Last-Modified
  - If-Modified-Since
plantilla: curso
---

## Explicación

Last-Modified indica cuándo se modificó una representación; If-Modified-Since permite una consulta condicional basada en esa fecha.

## Ejemplo [1] · Consultar cambios desde la última respuesta

```python probar
a = requests.get(BASE + "/versioned", timeout=5)
a.raise_for_status()
b = requests.get(BASE + "/versioned", headers={"If-Modified-Since": a.headers["Last-Modified"]}, timeout=5)
print(b.status_code)
```

Prefiere ETag si está disponible y el contrato lo admite.

### Resultado

304\.

## Para recordar

Prefiere ETag si está disponible y el contrato lo admite.
