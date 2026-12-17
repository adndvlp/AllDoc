---
titulo: revision y autogenerate
orden: 20
busqueda:
  - revision y autogenerate
  - Generar una revisión a partir de modelos
plantilla: curso
---

## Explicación

revision crea un script de migración; --autogenerate compara metadata con el esquema configurado y propone operaciones.

## Ejemplo [1] · Generar una revisión a partir de modelos

```bash
alembic revision --autogenerate -m "crear tablas"
```

Autogenerate no detecta todos los cambios ni renombrados correctamente. Ejecuta este comando en tu terminal.

### Resultado

Un script de revisión en versions con upgrade() y downgrade() propuestos.

## Para recordar

Autogenerate no detecta todos los cambios ni renombrados correctamente.

## Nota

Después de alembic init, configura sqlalchemy.url en alembic.ini con una base de prueba y target_metadata en env.py con el MetaData importado de tus modelos. No guardes credenciales reales en el repositorio.
