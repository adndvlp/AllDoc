---
titulo: cursor_factory y propiedades
orden: 110
busqueda:
  - cursor_factory y propiedades
  - Consultar los metadatos del cursor
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

La conexión puede configurar una clase de cursor por defecto mediante `cursor_factory`. El cursor expone `connection`, `format` y `pgresult`, además de su estado.

## Ejemplo [1] · Consultar los metadatos del cursor

```python
from psycopg import ClientCursor
with psycopg.connect(DSN, cursor_factory=ClientCursor) as c:
    with c.cursor() as s:
        s.execute("SELECT 1")
        print(type(s).__name__, s.connection is c, s.format.name)
```

Inspeccionar metadatos no sustituye recuperar las filas.

### Resultado

`ClientCursor True TEXT`.

## Para recordar

Inspeccionar metadatos no sustituye recuperar las filas.

## Nota

`pgresult` contiene el resultado de bajo nivel cuando está disponible.
