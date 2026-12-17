---
titulo: NULL SQL y null JSON
orden: 40
busqueda:
  - NULL SQL y null JSON
  - comparar dos rutas
plantilla: curso
---

## Explicación

NULL SQL representa ausencia; JSON null es un valor dentro de VARIANT y puede detectarse con IS_NULL_VALUE.

## Ejemplo [1] · Comparar dos rutas

```sql
SELECT IS_NULL_VALUE(PARSE_JSON('{"a":null}'):a) AS JSON_NULL, PARSE_JSON('{}'):a IS NULL AS MISSING;
```

### Resultado

TRUE, TRUE.

## Para recordar

Una propiedad inexistente y una propiedad JSON null no son idénticas.
