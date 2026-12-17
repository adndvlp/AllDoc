---
titulo: Deduplicación
orden: 60
busqueda:
  - Deduplicación
  - Conservar la versión más nueva (datos simulados)
plantilla: curso
---

## Explicación

Selecciona un registro por clave mediante criterios explícitos de prioridad.

## Ejemplo [1] · Conservar la versión más nueva (datos simulados)

```sql
with versions(id,amount,ts) as (values (1,100,1),(1,120,2),(2,50,1)), ranked as (
select *, row_number() over(partition by id order by ts desc) as rn from versions)
select id, amount from ranked where rn=1 order by id
```

Un ORDER BY determinista evita elegir arbitrariamente entre empates.

### Resultado

1:120; 2:50.

## Para recordar

Un ORDER BY determinista evita elegir arbitrariamente entre empates.
