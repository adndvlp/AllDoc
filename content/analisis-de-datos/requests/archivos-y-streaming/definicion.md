---
titulo: Archivos y streaming
orden: 10
busqueda:
  - stream
  - download
  - archivos
plantilla: curso
---

## Explicación

Requests descarga el cuerpo completo por defecto. stream=True permite consumirlo progresivamente y controlar el uso de memoria.

## Ejemplo [1] · Descargar por fragmentos

```python probar
with requests.get(BASE + "/csv", stream=True, timeout=5) as r:
    r.raise_for_status()
    data = b"".join(r.iter_content(chunk_size=8))
print(data.decode().splitlines()[0])
```

Cierra una respuesta de streaming aunque no consumas todo.

### Resultado

id,amount. Para archivos grandes escribe los fragmentos en disco en vez de unirlos.

## Para recordar

Cierra una respuesta de streaming aunque no consumas todo.
