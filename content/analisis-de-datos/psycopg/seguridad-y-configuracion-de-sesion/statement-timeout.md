---
titulo: statement_timeout
orden: 40
busqueda:
  - statement_timeout
  - Limitar una consulta de demostración
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

Es una opción PostgreSQL que limita el tiempo de una instrucción. Puede configurarse por sesión o transacción.

## Ejemplo [1] · Limitar una consulta de demostración

```python
cur.execute("SET LOCAL statement_timeout='100ms'")
try:
    cur.execute("SELECT pg_sleep(1)")
except psycopg.errors.QueryCanceled:
    conn.rollback()
    print("Tiempo agotado")
```

Capturar QueryCanceled y restablecer la transacción si falla.

### Resultado

`Tiempo agotado`.

## Para recordar

Capturar QueryCanceled y restablecer la transacción si falla.
