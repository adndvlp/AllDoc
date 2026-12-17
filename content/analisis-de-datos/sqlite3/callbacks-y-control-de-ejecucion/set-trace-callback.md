---
titulo: set_trace_callback()
orden: 20
busqueda:
  - trace callback
  - depuración SQL
plantilla: curso
---

## Explicación

Recibe el texto de cada sentencia SQL ejecutada por el motor, incluidas algunas sentencias internas.

## Ejemplo [1] · Registrar una consulta parametrizada

```python probar
con.set_trace_callback(print)
con.execute("SELECT nombre FROM clientes WHERE id = ?", (1,)).fetchone()
con.set_trace_callback(None)
```

Los parámetros pueden aparecer en el texto de la traza; evita registrar datos sensibles.

### Resultado

Una traza de SELECT con el valor 1 incorporado.

## Para recordar

None desactiva el callback.
