---
titulo: Argumentos y dependencias implícitas
orden: 20
busqueda:
  - Argumentos y dependencias implícitas
  - TaskFlow API
  - Calcular ticket medio
plantilla: curso
---

## Explicación

Pasar el resultado de una tarea a otra establece la dependencia y resuelve el valor en ejecución.

## Ejemplo [1] · Calcular ticket medio

```python
@task
def total():
    return 3000
@task
def promedio(ventas, n):
    return ventas / n
promedio(total(), 4)
```

total() devuelve una referencia durante el parsing.

### Resultado

promedio devuelve 750 después de total.

## Para recordar

Los argumentos TaskFlow conectan datos pequeños y orden de ejecución.
