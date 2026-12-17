---
titulo: Despliegue y ecosistema
orden: 10
busqueda:
  - Despliegue y ecosistema
  - comprobar dónde corre la aplicación
  - despliegue y ecosistema
plantilla: curso
---

## Explicación

Spark puede ejecutarse localmente o en clusters gestionados por Standalone, YARN o Kubernetes. Plataformas como Databricks, EMR, Glue, Dataproc, Synapse y Fabric proporcionan entornos gestionados con restricciones propias.

## Ejemplo [1] · Comprobar dónde corre la aplicación

```python
print(spark.sparkContext.master)
```

### Resultado

local[2]; en un cluster aparecería el master configurado.

## Para recordar

La API puede ser común; configuración, almacenamiento y versiones no siempre lo son.
