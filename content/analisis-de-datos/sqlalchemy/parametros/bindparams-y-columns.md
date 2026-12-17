---
titulo: bindparams() y columns()
orden: 30
busqueda:
  - bindparams() y columns()
  - Declarar una columna textual
plantilla: curso
---

## Explicación

bindparams() define parámetros de text(); columns() declara columnas y tipos del resultado textual.

## Ejemplo [1] · Declarar una columna textual

```python probar
stmt = text("SELECT monto FROM pedidos WHERE id=:id").bindparams(id=101).columns(monto=Integer)
valor(stmt)
```

Usa tipos explícitos cuando necesites procesamiento de resultados.

### Resultado · Ver resultado

100

## Para recordar

Usa tipos explícitos cuando necesites procesamiento de resultados.
