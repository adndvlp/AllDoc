---
titulo: Notification Integrations y monitorización
orden: 40
busqueda:
  - Notification Integrations y monitorización
  - comprobar estado del pipe
plantilla: curso
---

## Explicación

Una integración de notificación conecta servicios de mensajería o notificaciones soportados; el historial y estado permiten detectar retrasos.

## Ejemplo [1] · Comprobar estado del pipe

```sql
SELECT SYSTEM$PIPE_STATUS('DEMO_PIPE');
```

### Resultado

JSON de estado y métricas disponibles del pipe; depende de la cuenta y actividad.

## Para recordar

El pipe puede existir y no recibir notificaciones válidas.

## Nota

Requiere DEMO_PIPE de la ficha anterior y permisos.
