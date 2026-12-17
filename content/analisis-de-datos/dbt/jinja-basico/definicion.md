---
titulo: Jinja básico
orden: 10
busqueda:
  - Jinja básico
  - Generar una constante
plantilla: curso
---

## Explicación

Jinja genera texto SQL antes de que el motor ejecute la consulta.

## Ejemplo [1] · Generar una constante

```sql
select {{ 50 * 2 }} as amount
```

Jinja actúa en compilación; SQL opera sobre filas en el warehouse.

### Resultado

SQL compilado select 100 as amount; devuelve 100.

## Para recordar

Jinja actúa en compilación; SQL opera sobre filas en el warehouse.
