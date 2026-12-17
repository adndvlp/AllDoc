---
titulo: Base de metadatos y migraciones
orden: 20
busqueda:
  - Base de metadatos y migraciones
  - Despliegue y administración
  - Comprobar versión antes de una migración
plantilla: curso
---

## Explicación

Una base soportada y persistente permite operar varios componentes; airflow db migrate actualiza el esquema de metadatos.

## Ejemplo [1] · Comprobar versión antes de una migración

```bash
airflow version
airflow db check
```

En una ventana de mantenimiento usa airflow db migrate siguiendo el procedimiento de actualización; no lo ejecutes indiscriminadamente.

### Resultado

Se confirma la versión instalada y conectividad.

## Para recordar

Haz respaldo y coordina versiones antes de migrar.
