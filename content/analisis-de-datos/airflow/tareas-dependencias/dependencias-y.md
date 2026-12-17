---
titulo: Dependencias >> y <<
orden: 20
busqueda:
  - Dependencias >> y <<
  - Tareas y dependencias
  - Encadenar pasos
plantilla: curso
---

## Explicación

Los operadores de desplazamiento declaran qué tareas deben preceder a otras.

## Ejemplo [1] · Encadenar pasos

```python
a = EmptyOperator(task_id="a")
b = EmptyOperator(task_id="b")
a >> b
```

b << a expresa la misma relación.

### Resultado

b espera el éxito de a con la regla predeterminada.

## Para recordar

a >> b significa que a es upstream de b.
