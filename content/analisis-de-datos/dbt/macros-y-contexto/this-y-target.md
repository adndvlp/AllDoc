---
titulo: this y target
orden: 40
busqueda:
  - this y target
  - Mostrar el entorno del modelo
plantilla: curso
---

## Explicación

this identifica la relación del modelo actual; target describe la conexión activa.

## Ejemplo [1] · Mostrar el entorno del modelo

```sql
select '{{ target.name }}' as env, '{{ this.identifier }}' as relation_name
```

this se usa, por ejemplo, para leer la tabla incremental existente.

### Resultado

dev y lab_example si ese es el nombre del modelo.

## Para recordar

this se usa, por ejemplo, para leer la tabla incremental existente.
