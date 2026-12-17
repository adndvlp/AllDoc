---
titulo: Small files, data skipping y predictive optimization
orden: 60
busqueda:
  - small files
  - compaction
  - data skipping
  - predictive optimization
plantilla: curso
---

## Explicación

Muchos archivos pequeños elevan overhead. Data skipping evita archivos mediante estadísticas; predictive optimization automatiza mantenimiento en tablas managed elegibles.

## Ejemplo [1] · Inspeccionar distribución física

```sql
DESCRIBE DETAIL orders;
```

### Resultado

Se observan numFiles y sizeInBytes; no hay un valor universal de archivos.

## Para recordar

Evalúa el tamaño real de datos antes de optimizar.

## Nota

En tablas managed elegibles, verifica si predictive optimization está habilitada antes de programar mantenimiento manual.
