---
titulo: Orquestación y DAGs
orden: 10
busqueda:
  - Definición
  - Orquestación y DAGs
  - Coordinar extracción y reporte
plantilla: curso
---

## Explicación

Airflow coordina tareas con dependencias y condiciones de ejecución; delega el trabajo a Python, SQL u otros servicios.

## Ejemplo [1] · Coordinar extracción y reporte

```python
extraer = EmptyOperator(task_id="extraer")
reportar = EmptyOperator(task_id="reportar")
extraer >> reportar
```

La flecha define una dependencia, no transfiere datos.

### Resultado

El grafo muestra extraer → reportar; son tareas vacías de demostración.

## Para recordar

Airflow decide cuándo ejecutar y en qué orden, no sustituye al motor de procesamiento.
