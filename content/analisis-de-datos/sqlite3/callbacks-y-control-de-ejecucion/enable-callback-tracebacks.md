---
titulo: enable_callback_tracebacks()
orden: 60
busqueda:
  - enable_callback_tracebacks
  - depurar UDF
plantilla: curso
---

## Explicación

Habilita la impresión de trazas de excepciones de callbacks que normalmente no se muestran completas.

## Ejemplo [1] · Diagnosticar un fallo de función

```python probar
sqlite3.enable_callback_tracebacks(True)
try:
    con.create_function("fallo", 0, lambda: 1 / 0)
    con.execute("SELECT fallo()").fetchone()
except sqlite3.OperationalError:
    print("Error de función")
finally:
    sqlite3.enable_callback_tracebacks(False)
```

La excepción original del callback se notifica como excepción no capturada internamente, además del error SQL.

### Resultado

Una traza de ZeroDivisionError en stderr y `Error de función` en stdout.

## Para recordar

Activa solo durante diagnóstico y vuelve a desactivar.
