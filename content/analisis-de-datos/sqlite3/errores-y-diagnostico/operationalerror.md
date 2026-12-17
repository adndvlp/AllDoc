---
titulo: OperationalError
orden: 30
busqueda:
  - operationalerror
  - database locked
plantilla: curso
---

## Explicación

Indica problemas operativos como tabla inexistente, SQL inválido o bloqueo.

## Ejemplo [1] · Consultar una tabla inexistente

```python probar
try:
    con.execute("SELECT * FROM ventas_2020")
except sqlite3.OperationalError as exc:
    print(type(exc).__name__)
```

Comprueba el esquema.

### Resultado

`OperationalError`.

## Para recordar

Distingue fallos recuperables de errores de SQL.
