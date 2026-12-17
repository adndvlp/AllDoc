---
titulo: DBAPIError y diagnóstico
orden: 20
busqueda:
  - DBAPIError y diagnóstico
  - Detectar una tabla inexistente
plantilla: curso
---

## Explicación

DBAPIError conserva la excepción original del driver en orig; StatementError expone statement y params cuando corresponden.

## Ejemplo [1] · Detectar una tabla inexistente

```python probar
try:
    ver(text("SELECT * FROM inexistente"))
except sa.exc.DBAPIError as e:
    print(type(e).__name__, type(e.orig).__name__)
    print(e.statement)
```

No publiques params si contienen información sensible.

### Resultado · Ver resultado

```text
OperationalError OperationalError
SELECT * FROM inexistente
```

## Para recordar

No publiques params si contienen información sensible.
