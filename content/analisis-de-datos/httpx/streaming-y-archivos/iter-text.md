---
titulo: iter_text()
orden: 90
busqueda:
  - iter_text
  - texto
  - bloques
plantilla: curso
---

## Explicación

Lee el cuerpo de un stream como bloques de texto decodificado.

## Ejemplo [1] · Leer bloques de texto

```python probar
with demo() as c, c.stream("GET", "/csv") as r:
    print("".join(r.iter_text()).splitlines()[0])
```

Usa iter_lines si necesitas registros delimitados por salto de línea.

### Resultado

`id,importe`.

## Para recordar

Usa iter_lines si necesitas registros delimitados por salto de línea.
