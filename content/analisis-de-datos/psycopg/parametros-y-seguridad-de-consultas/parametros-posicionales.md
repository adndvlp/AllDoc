---
titulo: Parámetros posicionales
orden: 20
busqueda:
  - Parámetros posicionales
  - Filtrar por cliente y estado
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

Los marcadores `%s` se rellenan con una secuencia de valores en el mismo orden, independientemente del tipo.

## Ejemplo [1] · Filtrar por cliente y estado

```python
cur.execute("SELECT id FROM pedidos WHERE cliente_id=%s AND estado=%s ORDER BY id", (2, "completed"))
print(cur.fetchall())
```

Usa `%s` para números, texto y fechas; no `%d`.

### Resultado

`[(103,), (105,)]`.

## Para recordar

Usa `%s` para números, texto y fechas; no `%d`.
