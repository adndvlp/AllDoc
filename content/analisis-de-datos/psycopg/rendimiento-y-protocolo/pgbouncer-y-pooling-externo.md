---
titulo: PgBouncer y pooling externo
orden: 70
busqueda:
  - PgBouncer y pooling externo
  - Desactivar preparación automática si el proxy no la admite
  - Rendimiento y protocolo
plantilla: curso
---

## Explicación

Un proxy como PgBouncer puede reutilizar sesiones de PostgreSQL entre conexiones cliente. Su modo de pooling determina qué estado de sesión puede conservarse.

## Ejemplo [1] · Desactivar preparación automática si el proxy no la admite

```python
with psycopg.connect(DSN, prepare_threshold=None) as c:
    print(c.execute("SELECT 1").fetchone())
```

No asumir que un prepared statement o tabla temporal sobreviva entre transacciones en transaction pooling.

### Resultado

`(1,)`.

## Para recordar

No asumir que un prepared statement o tabla temporal sobreviva entre transacciones en transaction pooling.

## Nota

El ejemplo funciona también directamente con PostgreSQL. El soporte de prepared statements depende de versiones, modo de PgBouncer y configuración; consultar documentación antes de activarlo.
