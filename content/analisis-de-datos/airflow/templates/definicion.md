---
titulo: Templates Jinja y macros
orden: 10
busqueda:
  - Definición
  - Templates Jinja y macros
  - Imprimir el identificador del run
plantilla: curso
---

## Explicación

Airflow renderiza campos templados con valores del contexto mediante Jinja.

## Ejemplo [1] · Imprimir el identificador del run

```python
BashOperator(task_id="run", bash_command="echo $RUN_ID", env={"RUN_ID": "{{ run_id }}"})
```

env es un campo templado de BashOperator; pasa datos externos por variables, no interpolándolos en comandos.

### Resultado

El log muestra el identificador de la ejecución.

## Para recordar

No todos los parámetros de un operator son templated fields.
