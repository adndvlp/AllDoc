---
titulo: Timestamp strategy
orden: 20
busqueda:
  - Timestamp strategy
  - Modificar un cliente (PostgreSQL directo, después del snapshot inicial)
plantilla: curso
---

## Explicación

Detecta cambios mediante un campo updated_at que aumenta al modificar la fila.

## Ejemplo [1] · Modificar un cliente (PostgreSQL directo, después del snapshot inicial)

```sql
update raw.customers set country='ES', updated_at=timestamp '2026-03-01 08:00' where customer_id=1;
```

Una modificación que no actualiza el timestamp puede no detectarse.

### Resultado

Tras dbt snapshot --select customer_history, Ana tiene dos versiones, la anterior cerrada y la nueva vigente. Restaurar raw tras practicar; para repetir desde cero limpiar solo el snapshot de laboratorio.

## Para recordar

Una modificación que no actualiza el timestamp puede no detectarse.
