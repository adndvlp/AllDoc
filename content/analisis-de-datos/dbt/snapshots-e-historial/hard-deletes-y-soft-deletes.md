---
titulo: Hard deletes y soft deletes
orden: 50
busqueda:
  - Hard deletes y soft deletes
  - Cerrar versiones al borrar una fila (snapshot nuevo)
plantilla: curso
---

## Explicación

Un hard delete elimina la fila de origen; un soft delete usa una marca de estado.

## Ejemplo [1] · Cerrar versiones al borrar una fila (snapshot nuevo)

```yaml
snapshots:
  - name: customer_delete_history
    relation: source('shop','customers')
    config:
      unique_key: customer_id
      strategy: timestamp
      updated_at: updated_at
      hard_deletes: invalidate
```

hard_deletes ignore/invalidate/new_record controla el tratamiento en versiones/adaptadores compatibles.

### Resultado

Después de capturar y borrar al cliente 4 sin pedidos, la siguiente captura cierra su versión. Usar solo laboratorio y restaurar cliente 4.

## Para recordar

hard_deletes ignore/invalidate/new_record controla el tratamiento en versiones/adaptadores compatibles.

## Nota

new_record añade un registro de borrado y metadata dbt_is_deleted donde se admite; migrar snapshots existentes explícitamente.
