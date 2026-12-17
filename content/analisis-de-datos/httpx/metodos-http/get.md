---
titulo: GET
orden: 20
busqueda:
  - httpx.get
  - obtener datos
plantilla: curso
---

## Explicación

GET solicita una representación del recurso, normalmente sin cuerpo.

## Ejemplo [1] · Consultar con la API directa

```python
r = httpx.get("https://example.com", timeout=10)
print(r.status_code)
```

Usa `params` para filtros de consulta. Ejecuta este ejemplo en Python local con acceso a Internet.

### Resultado

Normalmente `200` si el sitio está disponible.

## Para recordar

Usa `params` para filtros de consulta.

## Nota

Requiere Internet; el servicio puede cambiar. El mismo método existe en `Client`.
