---
titulo: MLOps, data drift y model drift
orden: 80
busqueda:
  - MLOps
  - monitoring
  - drift
  - retraining
plantilla: curso
---

## Explicación

MLOps organiza despliegue, monitoreo y reentrenamiento. Data drift detecta cambios de entradas y model drift cambios en comportamiento o rendimiento del modelo.

## Ejemplo [1] · Detectar deterioro de un modelo

1. Registra métricas y distribución de entradas en un periodo de referencia.
2. Compara producción con la referencia y usa etiquetas reales cuando estén disponibles.
3. Si hay deterioro confirmado, evalúa un candidato antes de promoverlo.

### Resultado

Se distingue alerta de distribución, caída de calidad y decisión de reentrenamiento.

## Para recordar

El cambio de distribución no prueba por sí solo que el modelo empeoró.
