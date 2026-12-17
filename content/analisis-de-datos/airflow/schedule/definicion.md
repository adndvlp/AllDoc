---
titulo: Programación temporal
orden: 10
busqueda:
  - Definición
  - Programación temporal
  - Crear un flujo diario
plantilla: curso
---

## Explicación

schedule define cuándo se crean ejecuciones automáticas del DAG.

## Ejemplo [1] · Crear un flujo diario

```python
# En el encabezado del DAG: schedule="@daily"
EmptyOperator(task_id="reporte")
```

El ejemplo requiere cambiar el encabezado.

### Resultado

Con el DAG activo, se crean runs diarios según el calendario y la fecha inicial.

## Para recordar

schedule=None permite ejecución manual sin calendario automático.
