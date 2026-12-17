---
titulo: Compresión y dependencias opcionales
orden: 60
busqueda:
  - gzip
  - deflate
  - brotli
  - zstd
  - httpx[brotli]
  - httpx[zstd]
plantilla: curso
---

## Explicación

HTTPX decodifica formatos HTTP de compresión admitidos; Brotli y Zstandard requieren extras opcionales.

## Ejemplo [1] · Decodificar gzip

```python probar
import gzip
r = httpx.Response(200, content=gzip.compress(b"ventas"), headers={"Content-Encoding": "gzip"})
print(r.content)
```

`iter_raw()` no aplica la decodificación de Content-Encoding.

### Resultado

`b'ventas'`.

## Para recordar

`iter_raw()` no aplica la decodificación de Content-Encoding.
