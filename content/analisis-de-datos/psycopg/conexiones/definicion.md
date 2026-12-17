---
titulo: Conexiones
orden: 10
busqueda:
  - Definición
  - Comprobar la comunicación
  - Conexiones
plantilla: curso
---

## Explicación

Una conexión representa una sesión de Python con PostgreSQL. Permite ejecutar SQL y administrar transacciones.

## Ejemplo [1] · Comprobar la comunicación

```python
with psycopg.connect(DSN) as conn:
    print(conn.execute("SELECT 1").fetchone())
```

Una conexión no es una consulta ni un cursor.

### Resultado

`(1,)`.

## Para recordar

Una conexión no es una consulta ni un cursor.
