---
titulo: iter_text() e iter_lines()
orden: 40
busqueda:
  - texto streaming
  - NDJSON
  - líneas
plantilla: curso
---

## Explicación

`iter_text` produce texto por bloques; `iter_lines` devuelve líneas de texto sin sus terminadores.

## Ejemplo [1] · Procesar JSON por línea

```python probar
with demo() as c, c.stream("GET", "/ndjson") as r:
    print([json.loads(linea)["id"] for linea in r.iter_lines()])
```

Un bloque de texto no equivale necesariamente a una línea.

### Resultado

`[1, 3]`.

## Para recordar

Un bloque de texto no equivale necesariamente a una línea.
