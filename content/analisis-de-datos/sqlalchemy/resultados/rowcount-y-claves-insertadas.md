---
titulo: rowcount y claves insertadas
orden: 110
busqueda:
  - rowcount y claves insertadas
  - Insertar y comprobar clave
plantilla: curso
---

## Explicación

rowcount suele indicar filas coincidentes para UPDATE/DELETE, si el driver lo soporta. inserted_primary_key informa la clave de un INSERT individual sin RETURNING.

## Ejemplo [1] · Insertar y comprobar clave

```python probar
with engine.begin() as conn:
    r = conn.execute(insert(clientes).values(nombre="Sol", alta=date(2026,1,10)))
    print(tuple(r.inserted_primary_key))
    print(conn.execute(update(clientes).where(clientes.c.id==1).values(pais="MX")).rowcount)
```

No uses rowcount para contar SELECT.

### Resultado · Ver resultado

```text
(6,)
1
```

## Para recordar

No uses rowcount para contar SELECT.
