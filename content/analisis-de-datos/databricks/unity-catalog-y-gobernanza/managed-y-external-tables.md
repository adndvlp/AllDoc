---
titulo: Managed y external tables
orden: 30
busqueda:
  - managed table
  - external table
  - LOCATION
plantilla: curso
---

## Explicación

Unity Catalog gestiona el ciclo de vida de datos de una tabla managed; en una external el almacenamiento y ciclo de vida físico se administran fuera.

## Ejemplo [1] · Comprobar el tipo de tabla

```sql
DESCRIBE EXTENDED orders;
```

### Resultado

La salida contiene `Type` con `MANAGED` y `Provider` con `delta` si se siguió la preparación.

## Para recordar

DROP de una external no elimina sus archivos.
