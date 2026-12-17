---
titulo: dbt seed y snapshot
orden: 60
busqueda:
  - dbt seed y snapshot
  - Cargar catálogos y capturar historial
plantilla: curso
---

## Explicación

seed carga CSV; snapshot registra versiones de datos cambiantes.

## Ejemplo [1] · Cargar catálogos y capturar historial

```bash
dbt seed --select country_names
dbt snapshot --select customer_history
```

No son sustitutos de run.

### Resultado

Dos filas del catálogo y cuatro versiones iniciales si el snapshot está definido.

## Para recordar

No son sustitutos de run.
