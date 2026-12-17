---
titulo: Auto-suspend y auto-resume
orden: 30
busqueda:
  - Auto-suspend y auto-resume
  - configurar inactividad
plantilla: curso
---

## Explicación

La suspensión automática detiene el cómputo tras inactividad; la reanudación automática lo activa cuando una operación lo requiere.

## Ejemplo [1] · Configurar inactividad

```sql
ALTER WAREHOUSE ALLDOC_WH SET AUTO_SUSPEND=60 AUTO_RESUME=TRUE;
```

### Resultado

Se solicita suspensión tras 60 segundos de inactividad y reanudación ante trabajo.

## Para recordar

Suspender frecuentemente reduce inactividad pero pierde caché local.
