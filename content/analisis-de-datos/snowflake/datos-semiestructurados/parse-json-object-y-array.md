---
titulo: PARSE_JSON, OBJECT y ARRAY
orden: 20
busqueda:
  - PARSE_JSON, OBJECT y ARRAY
  - construir una estructura
plantilla: curso
---

## Explicación

PARSE_JSON interpreta texto JSON; OBJECT_CONSTRUCT y ARRAY_CONSTRUCT crean estructuras a partir de expresiones SQL.

## Ejemplo [1] · Construir una estructura

```sql
SELECT OBJECT_CONSTRUCT('id',1,'items',ARRAY_CONSTRUCT('A','B')) AS DATA;
```

### Resultado

Objeto con id=1 e items=["A","B"]; orden de claves no garantizado.

## Para recordar

JSON mal formado da error; TRY_PARSE_JSON devuelve NULL cuando falla.
