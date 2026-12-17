---
titulo: scalar_one() y scalar_one_or_none()
orden: 70
busqueda:
  - scalar_one() y scalar_one_or_none()
  - Buscar una clave inexistente
plantilla: curso
---

## Explicación

Exigen un único valor o permiten que no exista ninguna fila, respectivamente.

## Ejemplo [1] · Buscar una clave inexistente

```python probar
with engine.connect() as conn:
    print(conn.execute(select(clientes.c.nombre).where(clientes.c.id==99)).scalar_one_or_none())
```

No confundir un valor NULL con ausencia de fila.

### Resultado · Ver resultado

None

## Para recordar

No confundir un valor NULL con ausencia de fila.
