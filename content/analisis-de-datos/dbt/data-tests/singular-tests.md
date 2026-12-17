---
titulo: Singular tests
orden: 60
busqueda:
  - Singular tests
  - Detectar pedidos cancelados en hechos (tests/no_cancelled_facts.sql)
plantilla: curso
---

## Explicación

Una consulta SQL en tests valida una regla concreta del negocio.

## Ejemplo [1] · Detectar pedidos cancelados en hechos (tests/no_cancelled_facts.sql)

```sql
select * from {{ ref('fct_orders') }} where status <> 'completed'
```

Devolver violaciones, no una fila con un conteo de cero.

### Resultado

Cero filas; pasa.

## Para recordar

Devolver violaciones, no una fila con un conteo de cero.
