---
titulo: unique_key
orden: 30
busqueda:
  - unique_key
  - Actualizar una orden de laboratorio (PostgreSQL directo)
plantilla: curso
---

## Explicación

Identifica qué fila existente corresponde a una nueva versión en estrategias compatibles.

## Ejemplo [1] · Actualizar una orden de laboratorio (PostgreSQL directo)

```sql
update raw.orders set amount=160, updated_at=timestamp '2026-02-02 10:00' where order_id=105;
```

No crea por sí sola una restricción UNIQUE ni valida duplicados.

### Resultado

Después de dbt run --select inc_orders, 105 vale 160 y siguen cinco filas. Restaurar importe y timestamp originales y ejecutar full-refresh al finalizar.

## Para recordar

No crea por sí sola una restricción UNIQUE ni valida duplicados.
