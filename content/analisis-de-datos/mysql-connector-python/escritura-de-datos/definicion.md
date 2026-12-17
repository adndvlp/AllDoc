---
titulo: Escritura de datos
orden: 10
busqueda:
  - DML
  - insert
  - update
  - delete
plantilla: curso
---

## Explicación

INSERT, UPDATE y DELETE modifican filas. En InnoDB, con autocommit desactivado, requieren confirmar la transacción para persistir.

## Ejemplo [1] · Insertar una fila temporal

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_write (id INT PRIMARY KEY, name VARCHAR(40))")
    cur.execute("INSERT INTO lab_write VALUES (%s,%s)", (1,"Ana"))
    print(cur.rowcount)
```

### Resultado

1 fila afectada; la tabla desaparece al cerrar.

## Para recordar

Comprueba filas afectadas y decide si confirmas.
