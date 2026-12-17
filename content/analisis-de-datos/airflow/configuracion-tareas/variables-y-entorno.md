---
titulo: Variables y entorno
orden: 20
busqueda:
  - Variables y entorno
  - Variables, Params y contexto
  - Cambiar el umbral
plantilla: curso
---

## Explicación

AIRFLOW_VAR_\<KEY> permite definir un valor sin guardarlo mediante UI.

## Ejemplo [1] · Cambiar el umbral

```bash
export AIRFLOW_VAR_MIN_PEDIDOS=3
```

Reinicia el entorno si cambias variables de procesos existentes.

### Resultado

El ejemplo anterior retorna 3 si el proceso tiene la variable y no existe una fuente de mayor prioridad.

## Para recordar

La variable debe estar disponible en el proceso que la resuelve.
