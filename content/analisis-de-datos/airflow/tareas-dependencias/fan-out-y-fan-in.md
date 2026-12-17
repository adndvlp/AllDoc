---
titulo: Fan-out y fan-in
orden: 40
busqueda:
  - Fan-out y fan-in
  - Tareas y dependencias
  - Validar dos fuentes antes de publicar
plantilla: curso
---

## Explicación

Fan-out abre varias ramas; fan-in reúne las ramas antes de continuar.

## Ejemplo [1] · Validar dos fuentes antes de publicar

```python
inicio = EmptyOperator(task_id="inicio")
a = EmptyOperator(task_id="validar_mx")
b = EmptyOperator(task_id="validar_es")
fin = EmptyOperator(task_id="publicar")
inicio >> [a, b] >> fin
```

Una lista de tareas permite declarar las ramas a la vez.

### Resultado

Publicar espera las dos validaciones.

## Para recordar

Las ramas independientes pueden ejecutarse en paralelo si hay capacidad.
