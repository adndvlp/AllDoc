---
titulo: ForeignKeyViolation y NotNullViolation
orden: 50
busqueda:
  - ForeignKeyViolation y NotNullViolation
  - Detectar un cliente inexistente en un pedido
  - Errores y recuperación
plantilla: curso
---

## Explicación

Una llave foránea exige una referencia válida y NOT NULL impide valores ausentes.

## Ejemplo [1] · Detectar un cliente inexistente en un pedido

```python
try:
    cur.execute("UPDATE pedidos SET cliente_id=999 WHERE id=101")
except psycopg.errors.ForeignKeyViolation:
    conn.rollback()
    print("Referencia inválida")
```

Validar relaciones y campos obligatorios antes de cargar datos.

### Resultado

`Referencia inválida`. Insertar un cliente con nombre NULL produciría `NotNullViolation`.

## Para recordar

Validar relaciones y campos obligatorios antes de cargar datos.
