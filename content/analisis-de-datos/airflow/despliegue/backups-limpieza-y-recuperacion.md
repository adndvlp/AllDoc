---
titulo: Backups, limpieza y recuperación
orden: 60
busqueda:
  - Backups, limpieza y recuperación
  - Despliegue y administración
  - Revisar limpieza de metadatos
plantilla: curso
---

## Explicación

Conserva metadatos, configuración, claves y código; aplica políticas de retención de logs y registros antiguos.

## Ejemplo [1] · Revisar limpieza de metadatos

```bash
airflow db clean --help
```

Antes de limpiar, usa dry-run cuando esté disponible, respalda y define retención; no elimines datos productivos desde un ejemplo.

### Resultado

Se muestran filtros, opciones de simulación y archivo según la versión.

## Para recordar

Un backup sin prueba de restauración no garantiza recuperación.
