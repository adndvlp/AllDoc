---
titulo: Priority weight
orden: 50
busqueda:
  - Priority weight
  - Concurrencia y capacidad
  - Priorizar una publicación
plantilla: curso
---

## Explicación

priority_weight ayuda al scheduler a priorizar tareas que compiten por capacidad disponible.

## Ejemplo [1] · Priorizar una publicación

```python
EmptyOperator(task_id="urgente", priority_weight=10, weight_rule="absolute")
EmptyOperator(task_id="normal", priority_weight=1, weight_rule="absolute")
```

El scheduler puede agrupar decisiones; no uses prioridad como dependencia.

### Resultado

Si ambas compiten por recursos, urgente tiene mayor prioridad configurada.

## Para recordar

No es una garantía de orden absoluto.
