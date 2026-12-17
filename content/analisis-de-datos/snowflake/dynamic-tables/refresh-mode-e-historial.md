---
titulo: REFRESH_MODE e historial
orden: 30
busqueda:
  - REFRESH_MODE e historial
  - comprobar estado y detener refresco
plantilla: curso
---

## Explicación

INCREMENTAL procesa cambios compatibles; FULL recalcula el conjunto; AUTO selecciona un modo soportado al crear el objeto. Otros modos dependen de la versión.

## Ejemplo [1] · Comprobar estado y detener refresco

```sql
SHOW DYNAMIC TABLES LIKE 'DEMO_DT';
ALTER DYNAMIC TABLE DEMO_DT SUSPEND;
```

### Resultado

Modo y estado visibles; refrescos automáticos suspendidos tras la segunda sentencia.

## Para recordar

Comprueba el modo efectivo, fallos de refresh y costo; no asumas que AUTO siempre es incremental.
