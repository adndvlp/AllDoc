---
titulo: Compresión
orden: 100
busqueda:
  - gzip deflate brotli
  - content encoding
plantilla: curso
---

## Explicación

Requests descomprime gzip y deflate en content; Brotli se admite si está instalada una biblioteca compatible.

## Ejemplo [1] · Leer contenido comprimido

```python probar
r = requests.get(BASE + "/gzip", timeout=5)
print(r.headers["Content-Encoding"], r.content)
```

content no contiene necesariamente los bytes comprimidos originales.

### Resultado

gzip b'ventas'.

## Para recordar

content no contiene necesariamente los bytes comprimidos originales.
