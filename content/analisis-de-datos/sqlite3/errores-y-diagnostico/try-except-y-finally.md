---
titulo: try, except y finally
orden: 70
busqueda:
  - finally
  - cerrar conexión
plantilla: curso
---

## Explicación

finally garantiza ejecutar la liberación de recursos incluso tras un error.

## Ejemplo [1] · Cerrar una conexión al fallar

```python probar
db = abrir_demo()
try:
    db.execute("SELECT * FROM inexistente")
except sqlite3.OperationalError:
    print("Consulta inválida")
finally:
    db.close()
```

Combina cierre y transacciones si hay escrituras relacionadas.

### Resultado

`Consulta inválida`; conexión cerrada.

## Para recordar

Cierra aunque falle una consulta.
