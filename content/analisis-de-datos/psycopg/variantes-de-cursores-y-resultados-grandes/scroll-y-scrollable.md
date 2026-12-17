---
titulo: scroll y scrollable
orden: 60
busqueda:
  - scroll y scrollable
  - Volver al inicio del resultado
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

`scroll()` mueve el cursor; un ServerCursor puede declararse desplazable mediante `scrollable=True`.

## Ejemplo [1] · Volver al inicio del resultado

```python
with conn.cursor(name="navegable", scrollable=True) as c:
    c.execute("SELECT id FROM pedidos ORDER BY id")
    print(c.fetchone())
    c.scroll(0, mode="absolute")
    print(c.fetchone())
```

La posición absoluta es de base cero según la interfaz del cursor.

### Resultado

`(101,)` dos veces.

## Para recordar

La posición absoluta es de base cero según la interfaz del cursor.
