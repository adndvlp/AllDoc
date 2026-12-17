---
titulo: StatementError e InvalidRequestError
orden: 60
busqueda:
  - StatementError e InvalidRequestError
  - Detectar un parámetro no suministrado
plantilla: curso
---

## Explicación

StatementError informa errores durante preparación o ejecución de una sentencia; InvalidRequestError indica uso inválido de la API.

## Ejemplo [1] · Detectar un parámetro no suministrado

```python probar
try:
    ver(text("SELECT :x"))
except sa.exc.StatementError as e:
    print(type(e.orig).__name__)
```

Inspecciona el mensaje y corrige la causa.

### Resultado · Ver resultado

InvalidRequestError

## Para recordar

Inspecciona el mensaje y corrige la causa.
