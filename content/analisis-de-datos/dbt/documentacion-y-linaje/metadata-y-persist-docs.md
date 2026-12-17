---
titulo: Metadata y persist_docs
orden: 60
busqueda:
  - Metadata y persist_docs
  - Persistir documentación de modelos
plantilla: curso
---

## Explicación

meta y tags aportan clasificación; persist_docs intenta guardar descripciones como comentarios del motor.

## Ejemplo [1] · Persistir documentación de modelos

```yaml
models:
  tienda_dbt:
    +persist_docs:
      relation: true
      columns: true
```

La persistencia depende del adaptador y no equivale a políticas de acceso.

### Resultado

Tras reconstruir, el motor compatible recibe comentarios de las descripciones configuradas.

## Para recordar

La persistencia depende del adaptador y no equivale a políticas de acceso.
