---
titulo: session.sql y session.table
orden: 20
busqueda:
  - session.sql y session.table
  - consultar ventas con sql
plantilla: curso
---

## Explicación

session.sql construye un DataFrame desde una consulta; session.table lo construye desde una tabla o vista.

## Ejemplo [1] · Consultar ventas con SQL

```python
df = session.sql("SELECT SUM(AMOUNT) AS TOTAL FROM ORDERS WHERE STATUS=?", params=["completed"])
print(df.collect())
```

### Resultado

Lista con una Row cuyo TOTAL es 1300.

## Para recordar

Una llamada a sql no ejecuta por sí sola la consulta; usa collect, show u otra acción.

## Nota

Usa la sesión abierta como en Definición (antes de close).
