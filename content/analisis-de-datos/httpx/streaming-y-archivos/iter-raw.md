---
titulo: iter_raw()
orden: 50
busqueda:
  - raw
  - gzip
  - bytes originales
plantilla: curso
---

## Explicación

Produce bytes sin decodificar Content-Encoding. No equivale a capturar todos los bytes del protocolo de red.

## Ejemplo [1] · Leer contenido crudo de un stream

```python probar
class Bloques(httpx.SyncByteStream):
    def __iter__(self):
        yield b"abc"
        yield b"def"
with httpx.Client(transport=httpx.MockTransport(lambda req: httpx.Response(200, stream=Bloques()))) as c:
    with c.stream("GET", BASE) as r:
        print(list(r.iter_raw()))
```

Úsalo si necesitas conservar el cuerpo comprimido.

### Resultado

`[b'abc', b'def']`.

## Para recordar

Úsalo si necesitas conservar el cuerpo comprimido.
