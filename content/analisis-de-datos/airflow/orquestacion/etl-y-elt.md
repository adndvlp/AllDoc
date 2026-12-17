---
titulo: ETL y ELT
orden: 30
busqueda:
  - ETL y ELT
  - Orquestación y DAGs
  - Comparar dos patrones
plantilla: curso
---

## Explicación

ETL transforma antes de cargar; ELT carga datos crudos y transforma en el destino.

## Ejemplo [1] · Comparar dos patrones

```python
extract = EmptyOperator(task_id="extract")
transform = EmptyOperator(task_id="transform")
load = EmptyOperator(task_id="load")
extract >> load >> transform
```

Para ETL, coloca transform antes de load; los nodos son ilustrativos.

### Resultado

El flujo corresponde a ELT.

## Para recordar

El orden de las dependencias expresa el patrón.
