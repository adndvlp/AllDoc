---
titulo: KubernetesExecutor
orden: 40
busqueda:
  - KubernetesExecutor
  - Executors y workers
  - Observar pods de tarea
plantilla: curso
---

## Explicación

Crea pods de ejecución para tareas en un clúster Kubernetes.

## Ejemplo [1] · Observar pods de tarea

```bash
kubectl get pods -n airflow
```

Requiere clúster, provider cncf-kubernetes y KubernetesExecutor configurado; los pods pueden borrarse al terminar.

### Resultado

Aparecen pods de los componentes y, durante ejecuciones, pods de tarea según configuración.

## Para recordar

El pod necesita imagen, código, secretos y acceso a sus datos.
