---
titulo: Operators
orden: 10
busqueda:
  - Definición
  - Operators
  - Crear una tarea de comando
plantilla: curso
---

## Explicación

Un operator encapsula una acción que Airflow puede ejecutar como tarea.

## Ejemplo [1] · Crear una tarea de comando

```python
BashOperator(task_id="saludo", bash_command="echo ventas")
```

El provider standard aporta operadores de uso general.

### Resultado

El log contiene ventas.

## Para recordar

Instanciar el operator crea una tarea; execute ocurre después.
