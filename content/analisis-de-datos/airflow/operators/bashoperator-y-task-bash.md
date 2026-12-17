---
titulo: BashOperator y @task.bash
orden: 40
busqueda:
  - BashOperator y @task.bash
  - Operators
  - Contar líneas del CSV
plantilla: curso
---

## Explicación

Ejecutan un comando de shell; la variante decorada devuelve el comando a ejecutar.

## Ejemplo [1] · Contar líneas del CSV

```python
BashOperator(task_id="lineas", bash_command="set -e; wc -l < /tmp/alldoc_airflow/orders.csv")
```

El comando corre en el worker que tenga el archivo.

### Resultado

El log muestra 6 líneas incluyendo el encabezado.

## Para recordar

Usa set -e si necesitas propagar fallos intermedios.
