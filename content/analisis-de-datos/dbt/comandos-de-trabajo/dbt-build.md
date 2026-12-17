---
titulo: dbt build
orden: 40
busqueda:
  - dbt build
  - Construir un flujo completo
plantilla: curso
---

## Explicación

Ejecuta los recursos construibles y tests seleccionados según dependencias.

## Ejemplo [1] · Construir un flujo completo

```bash
dbt build --select +customer_revenue
```

Una prueba de error puede impedir construir recursos dependientes.

### Resultado

Mart disponible y tests seleccionados ejecutados.

## Para recordar

Una prueba de error puede impedir construir recursos dependientes.
