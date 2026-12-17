---
titulo: Retry
orden: 80
busqueda:
  - Retry
  - Reintentar un build fallido
plantilla: curso
---

## Explicación

dbt retry vuelve a intentar recursos fallidos o pendientes de una ejecución compatible previa.

## Ejemplo [1] · Reintentar un build fallido

```bash
dbt build
# corregir el error en el recurso
dbt retry
```

Corregir primero la causa y preservar run_results del intento fallido.

### Resultado

Reintenta recursos necesarios del build anterior, no todos los que tuvieron éxito.

## Para recordar

Corregir primero la causa y preservar run_results del intento fallido.
