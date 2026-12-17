---
titulo: model, graph y flags
orden: 50
busqueda:
  - model, graph y flags
  - Inspeccionar el nodo durante ejecución
plantilla: curso
---

## Explicación

model y graph exponen metadatos del nodo y del proyecto; flags contiene opciones de ejecución.

## Ejemplo [1] · Inspeccionar el nodo durante ejecución

```sql
{% if execute %}{% do log(model.name ~ ':' ~ flags.WHICH, info=true) %}{% endif %}
select 1 as ok
```

Durante parse el grafo puede estar incompleto.

### Resultado

Se registra el nombre y comando, por ejemplo lab_example:run; ok=1.

## Para recordar

Durante parse el grafo puede estar incompleto.
