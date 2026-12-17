---
titulo: Logs y flags de diagnóstico
orden: 70
busqueda:
  - Logs y flags de diagnóstico
  - Generar log estructurado
plantilla: curso
---

## Explicación

dbt escribe mensajes de ejecución en consola y logs/dbt.log; log-level y log-format permiten cambiar detalle y formato.

## Ejemplo [1] · Generar log estructurado

```bash
dbt --debug --log-format json run --select fct_orders
```

Guardar logs con cuidado y evitar registrar secretos.

### Resultado

Mensajes JSON de eventos de ejecución; detalles dependen del motor y versión.

## Para recordar

Guardar logs con cuidado y evitar registrar secretos.
