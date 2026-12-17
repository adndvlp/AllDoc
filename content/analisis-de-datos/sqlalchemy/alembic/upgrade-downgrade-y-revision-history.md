---
titulo: upgrade(), downgrade() y revision history
orden: 30
busqueda:
  - upgrade(), downgrade() y revision history
  - Aplicar e inspeccionar revisiones
plantilla: curso
---

## Explicación

upgrade aplica migraciones hasta la revisión indicada; downgrade revierte según el código definido.

## Ejemplo [1] · Aplicar e inspeccionar revisiones

```bash
alembic upgrade head
alembic current
alembic history
```

Un downgrade puede perder datos; no garantiza recuperación. Ejecuta este comando en tu terminal.

### Resultado

La base de prueba alcanza la revisión head y current/history muestran la revisión aplicada y el historial.

## Para recordar

Un downgrade puede perder datos; no garantiza recuperación.

## Nota

Requiere la revisión anterior revisada y la conexión configurada. Para revertir una revisión en pruebas: alembic downgrade -1.
