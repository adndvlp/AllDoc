---
titulo: Documentación del DAG y tareas
orden: 50
busqueda:
  - Documentación del DAG y tareas
  - Definir un DAG
  - Documentar la carga
plantilla: curso
---

## Explicación

doc_md permite añadir documentación contextual; description resume el DAG.

## Ejemplo [1] · Documentar la carga

```python
demo.doc_md = "# Ventas\nCarga de pedidos diarios"
EmptyOperator(task_id="load", doc_md="Valida y carga el lote")
```

doc_md admite Markdown.

### Resultado

La documentación queda disponible en los detalles del DAG y de la tarea.

## Para recordar

Explica entradas, salidas y responsables junto al flujo.
