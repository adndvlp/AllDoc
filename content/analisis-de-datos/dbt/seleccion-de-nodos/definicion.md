---
titulo: Selección de nodos
orden: 10
busqueda:
  - Selección de nodos
  - Seleccionar un mart
plantilla: curso
---

## Explicación

Los selectores eligen qué recursos se ejecutan sin modificar el proyecto.

## Ejemplo [1] · Seleccionar un mart

```bash
dbt ls --select customer_revenue
```

Comprobar selección con dbt ls antes de ejecutar cambios grandes.

### Resultado

Lista customer_revenue y, según tipo de selección, tests relacionados.

## Para recordar

Comprobar selección con dbt ls antes de ejecutar cambios grandes.
