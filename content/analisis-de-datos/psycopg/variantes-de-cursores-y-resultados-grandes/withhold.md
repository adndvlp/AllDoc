---
titulo: withhold
orden: 70
busqueda:
  - withhold
  - Leer después de confirmar
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

Un ServerCursor con `withhold=True` puede conservarse después de un commit.

## Ejemplo [1] · Leer después de confirmar

```python
with psycopg.connect(DSN) as c:
    with c.cursor(name="retenido", withhold=True) as s:
        s.execute("SELECT id FROM pedidos ORDER BY id")
        c.commit()
        print(s.fetchone())
```

Cerrar explícitamente un cursor retenido para liberar recursos del servidor.

### Resultado

`(101,)`.

## Para recordar

Cerrar explícitamente un cursor retenido para liberar recursos del servidor.
