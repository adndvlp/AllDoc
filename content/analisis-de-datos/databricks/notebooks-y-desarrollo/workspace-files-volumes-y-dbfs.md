---
titulo: Workspace files, Volumes y DBFS
orden: 50
busqueda:
  - workspace files
  - DBFS
  - mounts
  - /Volumes
plantilla: curso
---

## Explicación

Workspace files sirven para código y archivos pequeños; Volumes para datos gobernados. DBFS root y mounts son mecanismos heredados que no deben adoptarse para nuevos proyectos.

## Ejemplo [1] · Listar archivos de práctica

```python
catalogo = spark.catalog.currentCatalog()
ruta = f'/Volumes/{catalogo}/alldoc_lab/lab_files'
print([f.name for f in dbutils.fs.ls(ruta)])
```

### Resultado

Una lista con los archivos y directorios presentes; puede estar vacía al crear el volumen.

## Para recordar

Usa Volumes para archivos de datos nuevos.

## Nota

Requiere el volumen creado y READ VOLUME.
