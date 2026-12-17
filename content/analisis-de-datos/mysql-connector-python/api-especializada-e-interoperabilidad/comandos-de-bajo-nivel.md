---
titulo: Comandos de bajo nivel
orden: 50
busqueda:
  - cmd_query
  - cmd_reset_connection
  - get_rows
plantilla: curso
---

## Explicación

cmd_query y otros cmd_* trabajan más cerca del protocolo que la API de cursores.

## Ejemplo [1] · Consultar con la API de bajo nivel

```python
with abrir(use_pure=True) as cnx:
    cnx.cmd_query("SELECT 1")
    rows, eof = cnx.get_rows()
    print(rows)
```

### Resultado

[(1,)] en la implementación Python pura.

## Para recordar

Son especializados; debes consumir los resultados y controlar el estado de conexión.
