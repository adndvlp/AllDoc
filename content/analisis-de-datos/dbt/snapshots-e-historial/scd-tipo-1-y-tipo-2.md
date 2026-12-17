---
titulo: SCD tipo 1 y tipo 2
orden: 40
busqueda:
  - SCD tipo 1 y tipo 2
  - Consultar versiones vigentes
plantilla: curso
---

## Explicación

SCD1 conserva el estado actual; SCD2 guarda versiones con intervalos de validez.

## Ejemplo [1] · Consultar versiones vigentes

```sql
select customer_id, country from {{ ref('customer_history') }} where dbt_valid_to is null order by customer_id
```

Snapshots implementan historial tipo 2; una dimensión normal reconstruida puede ser tipo 1.

### Resultado

Cuatro clientes vigentes; si se realizó el cambio de Ana, aparece ES para ella.

## Para recordar

Snapshots implementan historial tipo 2; una dimensión normal reconstruida puede ser tipo 1.
