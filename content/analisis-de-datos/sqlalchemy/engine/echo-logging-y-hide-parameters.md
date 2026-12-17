---
titulo: echo, logging y hide_parameters
orden: 70
busqueda:
  - echo, logging y hide_parameters
  - Configurar diagnóstico sin imprimir valores
plantilla: curso
---

## Explicación

echo registra SQL emitido; hide_parameters oculta parámetros en ciertos logs y errores.

## Ejemplo [1] · Configurar diagnóstico sin imprimir valores

```python probar
e = create_engine("sqlite://", echo=False, hide_parameters=True)
print(e.echo, e.hide_parameters)
e.dispose()
```

Ocultar parámetros no protege literales escritos dentro del SQL.

### Resultado · Ver resultado

False True

## Para recordar

Ocultar parámetros no protege literales escritos dentro del SQL.
