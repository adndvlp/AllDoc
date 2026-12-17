---
titulo: Arquitectura y ejecución
orden: 10
busqueda:
  - Arquitectura y ejecución
  - identificar el modo local
  - arquitectura y ejecucion
plantilla: curso
---

## Explicación

El driver coordina el trabajo y los executors ejecutan tareas sobre particiones. En un cluster, el gestor asigna recursos a la aplicación.

## Ejemplo [1] · Identificar el modo local

```python
print(spark.sparkContext.master)
```

### Resultado

`local[2]`: simulación local, no un cluster de dos máquinas.

## Para recordar

Driver coordina; executor procesa.
