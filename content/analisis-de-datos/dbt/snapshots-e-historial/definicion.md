---
titulo: Snapshots e historial
orden: 10
busqueda:
  - Snapshots e historial
  - Crear snapshots/customer_history.yml
plantilla: curso
---

## Explicación

Un snapshot registra versiones observadas de filas mutables para conservar historial tipo SCD2.

## Ejemplo [1] · Crear snapshots/customer_history.yml

```yaml
snapshots:
  - name: customer_history
    relation: source('shop','customers')
    config:
      unique_key: customer_id
      strategy: timestamp
      updated_at: updated_at
```

No recupera cambios ocurridos entre ejecuciones que nunca observó.

### Resultado

dbt snapshot --select customer_history crea cuatro versiones iniciales.

## Para recordar

No recupera cambios ocurridos entre ejecuciones que nunca observó.
