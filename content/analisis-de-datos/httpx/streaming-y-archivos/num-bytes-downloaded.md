---
titulo: num_bytes_downloaded
orden: 70
busqueda:
  - progreso
  - Content-Length
  - descarga
plantilla: curso
---

## Explicación

Cuenta los bytes del cuerpo recibidos mientras se consume el stream; puede diferir del tamaño descomprimido.

## Ejemplo [1] · Consultar avance de descarga

```python probar
class Bloques(httpx.SyncByteStream):
    def __iter__(self):
        yield b"abc"
        yield b"def"
with httpx.Client(transport=httpx.MockTransport(lambda req: httpx.Response(200, stream=Bloques()))) as c:
    with c.stream("GET", BASE) as r:
        for _ in r.iter_bytes():
            print(r.num_bytes_downloaded)
```

Content-Length puede no existir; no asumas porcentaje disponible.

### Resultado

`3` y `6`.

## Para recordar

Content-Length puede no existir; no asumas porcentaje disponible.
