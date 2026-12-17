---
titulo: Streaming y archivos
orden: 10
busqueda:
  - stream
  - descargar archivo
  - chunks
plantilla: curso
---

## Explicación

El streaming procesa el cuerpo progresivamente, sin necesitar cargarlo completo en memoria.

## Ejemplo [1] · Leer un CSV en bloques

```python probar
with demo() as c:
    with c.stream("GET", "/csv") as r:
        r.raise_for_status()
        print(b"".join(r.iter_bytes()).decode().splitlines())
```

Mantén abierta la respuesta mientras consumes el stream.

### Resultado

`['id,importe', '1,800', '3,500']`; join se usa aquí solo por el tamaño pequeño del ejemplo.

## Para recordar

Mantén abierta la respuesta mientras consumes el stream.
