---
titulo: Shallow clone y deep clone
orden: 90
busqueda:
  - clone
  - shallow
  - deep
  - snapshot
plantilla: curso
---

## Explicación

Un shallow clone referencia archivos existentes; un deep clone copia los datos además de metadatos. Su soporte y comportamiento con Unity Catalog dependen del tipo de tabla.

## Ejemplo [1] · Crear una copia profunda

```sql
CREATE TABLE lab_clone_once DEEP CLONE orders;
SELECT COUNT(*) FROM lab_clone_once;
```

### Resultado

8, sin modificar orders.

## Para recordar

Una copia shallow no equivale a backup independiente.

## Nota

Usa nombre nuevo y verifica soporte y permisos; la copia ocupa almacenamiento adicional.
