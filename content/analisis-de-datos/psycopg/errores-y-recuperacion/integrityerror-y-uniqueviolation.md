---
titulo: IntegrityError y UniqueViolation
orden: 40
busqueda:
  - IntegrityError y UniqueViolation
  - Detectar un ID existente
  - Errores y recuperación
plantilla: curso
---

## Explicación

Las restricciones violadas producen errores de integridad. PostgreSQL distingue duplicados, referencias inválidas, nulos prohibidos y CHECK.

## Ejemplo [1] · Detectar un ID existente

```python
try:
    cur.execute("INSERT INTO clientes VALUES (1,'Otra Ana',NULL)")
except psycopg.errors.UniqueViolation:
    conn.rollback()
    print("ID duplicado")
```

Una clave duplicada no es necesariamente un fallo de conexión.

### Resultado

`ID duplicado`; se conserva la Ana original.

## Para recordar

Una clave duplicada no es necesariamente un fallo de conexión.
