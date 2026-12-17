---
titulo: Consumo automático
orden: 70
busqueda:
  - consume_results
  - can_consume_results
plantilla: curso
---

## Explicación

consume_results=True permite que el controlador descarte resultados pendientes cuando lo necesita.

## Ejemplo [1] · Consultar la política de consumo

```python
with abrir(consume_results=True) as cnx:
    print(cnx.can_consume_results)
```

### Resultado

True.

## Para recordar

No actives descarte automático si todavía necesitas los datos.
