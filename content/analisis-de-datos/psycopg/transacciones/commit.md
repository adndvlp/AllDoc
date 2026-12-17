---
titulo: commit
orden: 20
busqueda:
  - commit
  - Confirmar una escritura en una tabla temporal
  - Transacciones
plantilla: curso
---

## Explicación

Confirma los cambios pendientes en la transacción actual para que sean visibles según las reglas de aislamiento.

## Ejemplo [1] · Confirmar una escritura en una tabla temporal

```python
with psycopg.connect(DSN) as c:
    c.execute("CREATE TEMP TABLE demo_commit (id int)")
    c.execute("INSERT INTO demo_commit VALUES (1)")
    c.commit()
    print(c.execute("SELECT id FROM demo_commit").fetchall())
```

Un commit no cierra la conexión.

### Resultado

`[(1,)]`; la tabla temporal desaparece al cerrar la sesión.

## Para recordar

Un commit no cierra la conexión.
