---
titulo: scalar() y scalars()
orden: 60
busqueda:
  - scalar() y scalars()
  - Obtener IDs como lista
plantilla: curso
---

## Explicación

scalar() toma la primera columna de la primera fila; scalars() produce un flujo de valores de una columna.

## Ejemplo [1] · Obtener IDs como lista

```python probar
with engine.connect() as conn:
    print(conn.execute(select(clientes.c.id).order_by(clientes.c.id)).scalars().all())
    print(conn.execute(select(func.count()).select_from(clientes)).scalar())
```

scalars().all() devuelve valores, no filas.

### Resultado · Ver resultado

```text
[1, 2, 3, 4, 5]
5
```

## Para recordar

scalars().all() devuelve valores, no filas.
