---
titulo: iter_bytes() y descarga
orden: 30
busqueda:
  - chunk_size
  - descarga grande
  - wb
plantilla: curso
---

## Explicación

Itera bytes decodificados y permite escribir cada bloque en disco.

## Ejemplo [1] · Guardar un CSV sin acumularlo

```python probar
with TemporaryDirectory() as tmp:
    p = Path(tmp) / "ventas.csv"
    with demo() as c, c.stream("GET", "/csv") as r, p.open("wb") as f:
        r.raise_for_status()
        for bloque in r.iter_bytes(chunk_size=8):
            f.write(bloque)
    print(p.read_text().splitlines()[-1])
```

No uses `.content` antes de leer un stream.

### Resultado

`3,500`.

## Para recordar

No uses `.content` antes de leer un stream.
