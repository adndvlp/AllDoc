---
titulo: IntegrityError
orden: 20
busqueda:
  - IntegrityError
  - duplicate key
  - foreign key
plantilla: curso
---

## Explicación

Se produce ante ciertas violaciones de integridad, como una clave duplicada.

## Ejemplo [1] · Capturar una clave duplicada

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    try:
        cur.execute("INSERT INTO customers VALUES (1,'Otra',NULL,'2026-01-01')")
    except mysql.connector.IntegrityError as exc:
        cnx.rollback()
        print(exc.errno)
```

### Resultado

1062\.

## Para recordar

Una clave duplicada puede requerir upsert o rechazar el registro.
