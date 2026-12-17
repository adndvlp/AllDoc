---
titulo: Kubernetes y Helm
orden: 30
busqueda:
  - Kubernetes y Helm
  - Despliegue y administración
  - Inspeccionar una instalación existente
plantilla: curso
---

## Explicación

El chart oficial permite configurar y desplegar componentes Airflow en Kubernetes.

## Ejemplo [1] · Inspeccionar una instalación existente

```bash
helm list -n airflow
kubectl get deployments,statefulsets,pods -n airflow
```

Requiere cluster, namespace y permisos de lectura.

### Resultado

Se muestran los componentes instalados y sus estados.

## Para recordar

Versiona values, imágenes, recursos, secretos y estrategia de migración.
