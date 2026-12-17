---
titulo: httpx.stream() y client.stream()
orden: 20
busqueda:
  - httpx.stream
  - client.stream
plantilla: curso
---

## Explicación

Son context managers de respuestas en streaming; la forma directa crea su propio cliente.

## Ejemplo [1] · Descargar desde una URL real

```python
with httpx.stream("GET", "https://example.com", timeout=10) as r:
    r.raise_for_status()
    print(next(r.iter_bytes())[:20])
```

En una extracción repetida usa el cliente. Ejecuta la descarga en Python local con acceso a Internet.

### Resultado

Primeros bytes de la respuesta, variables según el servidor.

## Para recordar

En una extracción repetida usa el cliente.

## Nota

Requiere Internet.
