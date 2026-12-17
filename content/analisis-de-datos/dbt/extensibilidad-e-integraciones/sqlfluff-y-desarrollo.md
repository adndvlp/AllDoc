---
titulo: SQLFluff y desarrollo
orden: 80
busqueda:
  - SQLFluff y desarrollo
  - Revisar SQL con templater dbt
plantilla: curso
---

## Explicación

SQLFluff analiza estilo SQL; el templater dbt puede resolver Jinja con el proyecto y adaptador configurados.

## Ejemplo [1] · Revisar SQL con templater dbt

```bash
python -m pip install sqlfluff sqlfluff-templater-dbt
sqlfluff lint models --dialect postgres --templater dbt
```

Lint no prueba reglas de negocio; ejecutar también dbt test.

### Resultado

Se muestran infracciones de estilo/sintaxis según reglas y versión; no modifica archivos con lint.

## Para recordar

Lint no prueba reglas de negocio; ejecutar también dbt test.
