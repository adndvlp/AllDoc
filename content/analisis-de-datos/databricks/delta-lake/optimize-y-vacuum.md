---
titulo: OPTIMIZE y VACUUM
orden: 70
busqueda:
  - optimize
  - vacuum
  - compaction
  - small files
plantilla: curso
---

## Explicación

OPTIMIZE reorganiza archivos para eficiencia; VACUUM elimina archivos que ya no se necesitan según la retención.

## Ejemplo [1] · Inspeccionar archivos candidatos sin borrarlos

```sql
VACUUM lab_merge DRY RUN;
```

### Resultado

Lista los archivos elegibles, o ninguna fila si no cumplen la retención.

## Para recordar

VACUUM puede impedir Time Travel a versiones antiguas.

## Nota

Ejecuta después de MERGE de laboratorio; no reduzcas la retención para forzar un borrado.
