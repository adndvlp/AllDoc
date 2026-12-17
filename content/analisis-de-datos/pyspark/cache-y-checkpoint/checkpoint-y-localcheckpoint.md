---
titulo: checkpoint y localCheckpoint
orden: 30
busqueda:
  - checkpoint y localCheckpoint
  - cortar un plan largo
  - cache y checkpoint
plantilla: curso
---

## Explicación

Checkpoint guarda un resultado para cortar el lineage; localCheckpoint usa almacenamiento local de executors y no ofrece igual tolerancia a fallos.

## Ejemplo [1] · Cortar un plan largo

```python
spark.sparkContext.setCheckpointDir(str(base / "checkpoints"))
d = orders.checkpoint(eager=True)
print(d.count())
```

### Resultado

6; se materializa un checkpoint en la ruta indicada.

## Para recordar

Checkpoint no es caché ni copia de seguridad de negocio.

## Nota

En cluster usa almacenamiento accesible y fiable; este ejemplo local no cubre recuperación del driver.
