---
titulo: "Volumes: archivos no tabulares"
orden: 40
busqueda:
  - volume
  - /Volumes
  - archivos
  - managed volume
plantilla: curso
---

## Explicación

Los volumes permiten gestionar archivos mediante Unity Catalog sin registrarlos como tablas. Pueden ser managed o external.

## Ejemplo [1] · Crear un volumen de laboratorio

```sql
CREATE VOLUME IF NOT EXISTS lab_files;
SHOW VOLUMES;
```

### Resultado

La lista incluye `lab_files`.

## Para recordar

Tabla para datos tabulares; volumen para archivos.

## Nota

Necesitas CREATE VOLUME; las rutas usan /Volumes/\<catalogo>/alldoc_lab/lab_files.
