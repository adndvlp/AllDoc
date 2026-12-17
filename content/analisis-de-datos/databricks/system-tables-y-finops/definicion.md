---
titulo: System Tables y FinOps
orden: 10
busqueda:
  - system tables
  - FinOps
  - billing
  - DBU
plantilla: curso
---

## Explicación

Las system tables exponen telemetría de uso, auditoría y recursos según cuenta y región. FinOps usa esa información para controlar y atribuir costos.

## Ejemplo [1] · Explorar los esquemas del sistema

```sql
SHOW SCHEMAS IN system;
```

### Resultado

Lista de esquemas de sistema visibles; no se garantiza acceso a todos.

## Para recordar

El acceso depende de permisos y disponibilidad de cada tabla.
