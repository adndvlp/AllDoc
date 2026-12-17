---
titulo: all() y fetchall()
orden: 20
busqueda:
  - all() y fetchall()
  - Leer todos los nombres
plantilla: curso
---

## Explicación

Recuperan las filas restantes como una secuencia. Una lectura completa consume el resultado.

## Ejemplo [1] · Leer todos los nombres

```python probar
with engine.connect() as conn:
    r = conn.execute(select(clientes.c.nombre).order_by(clientes.c.id))
    print(r.all())
    print(r.fetchall())
```

No llames all() dos veces esperando los mismos datos.

### Resultado · Ver resultado

```text
[('Ana',), ('Luis',), ('Marta',), ('Noa',), ('Eva',)]
[]
```

## Para recordar

No llames all() dos veces esperando los mismos datos.
