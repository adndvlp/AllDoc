---
titulo: InvalidURL y CookieConflict
orden: 60
busqueda:
  - URL inválida
  - conflicto cookie
plantilla: curso
---

## Explicación

Son excepciones específicas de URL y cookies, fuera de HTTPError.

## Ejemplo [1] · Detectar una URL con puerto inválido

```python probar
try:
    httpx.URL("https://example.com:no-numero")
except httpx.InvalidURL:
    print("URL inválida")
```

No supongas que `except HTTPError` cubre todas las excepciones de HTTPX.

### Resultado

`URL inválida`.

## Para recordar

No supongas que `except HTTPError` cubre todas las excepciones de HTTPX.
