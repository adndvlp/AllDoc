---
titulo: text y encoding
orden: 40
busqueda:
  - UTF-8
  - charset
  - texto
  - HTML
plantilla: curso
---

## Explicación

`text` decodifica bytes como texto; `encoding` indica o permite establecer la codificación antes de leerlo.

## Ejemplo [1] · Leer un CSV como texto

```python probar
with demo() as c:
    r = c.get("/csv")
    print(r.encoding, r.text.splitlines()[0])
```

Cambia la codificación antes de acceder a `.text`.

### Resultado

`utf-8 id,importe`.

## Para recordar

Cambia la codificación antes de acceder a `.text`.
