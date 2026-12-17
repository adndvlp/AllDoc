---
titulo: Alembic y migraciones
orden: 10
busqueda:
  - Definición
  - Inicializar un entorno de migración
plantilla: curso
---

## Explicación

Alembic es una biblioteca externa que versiona cambios del esquema. SQLAlchemy create_all() no reemplaza migraciones.

## Ejemplo [1] · Inicializar un entorno de migración

```bash
python -m pip install alembic
alembic init migraciones
```

Revisa el script antes de aplicarlo y prueba en una base aislada. Ejecuta este comando en tu terminal.

### Resultado

Se crean alembic.ini y el directorio migraciones con env.py, script.py.mako y versions.

## Para recordar

Revisa el script antes de aplicarlo y prueba en una base aislada.

## Nota

Ejecuta en un proyecto nuevo, no sobre un entorno Alembic existente.
