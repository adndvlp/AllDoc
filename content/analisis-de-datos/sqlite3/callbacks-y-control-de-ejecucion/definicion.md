---
titulo: Callbacks y control de ejecución
orden: 10
busqueda:
  - callback
  - traza
  - autorización
  - progreso
plantilla: curso
---

## Explicación

Los callbacks son funciones Python que SQLite invoca durante determinadas operaciones.

## Ejemplo [1] · Observar una sentencia

```python probar
trazas = []
con.set_trace_callback(trazas.append)
con.execute("SELECT 1").fetchone()
con.set_trace_callback(None)
print(trazas)
```

La traza permite ver sentencias ejecutadas.

### Resultado

`['SELECT 1']`.

## Para recordar

El callback debe ser breve y cumplir el contrato de retorno.
