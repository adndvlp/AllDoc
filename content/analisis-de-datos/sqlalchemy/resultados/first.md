---
titulo: first()
orden: 40
busqueda:
  - first()
  - Leer el primer cliente
plantilla: curso
---

## Explicación

Devuelve la primera fila o None y cierra el resultado. No añade LIMIT al SQL automáticamente.

## Ejemplo [1] · Leer el primer cliente

```python probar
with engine.connect() as conn:
    print(conn.execute(select(clientes.c.nombre).order_by(clientes.c.id).limit(1)).first())
```

Para limitar lo que consulta la base usa limit(1).

### Resultado · Ver resultado

('Ana',)

## Para recordar

Para limitar lo que consulta la base usa limit(1).
