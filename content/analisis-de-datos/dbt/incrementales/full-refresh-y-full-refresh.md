---
titulo: --full-refresh y full_refresh
orden: 70
busqueda:
  - --full-refresh y full_refresh
  - Reconstruir inc_orders
plantilla: curso
---

## Explicación

full-refresh solicita reconstruir desde cero; la configuración full_refresh puede permitirla o impedirla.

## Ejemplo [1] · Reconstruir inc_orders

```bash
dbt run --select inc_orders --full-refresh
```

Usar al cambiar lógica histórica, y comprobar costo.

### Resultado

Cinco filas a partir del estado actual de raw; no conserva versiones anteriores.

## Para recordar

Usar al cambiar lógica histórica, y comprobar costo.
