---
titulo: Intervalos, ds y ts
orden: 20
busqueda:
  - Intervalos, ds y ts
  - Templates Jinja y macros
  - Mostrar una fecha lógica
plantilla: curso
---

## Explicación

ds y ts formatean la fecha lógica cuando existe; para filtrar datos usa los límites del intervalo.

## Ejemplo [1] · Mostrar una fecha lógica

```python
BashOperator(task_id="fecha", bash_command="echo $FECHA", env={"FECHA": "{{ ds }}"})
```

Prueba con un run programado que tenga fecha lógica.

### Resultado

En un run con fecha lógica 2026-09-01, muestra 2026-09-01.

## Para recordar

Una fecha lógica no es necesariamente la fecha real de ejecución.
