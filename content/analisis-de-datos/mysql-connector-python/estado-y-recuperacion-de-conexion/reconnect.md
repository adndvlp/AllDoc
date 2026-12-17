---
titulo: reconnect()
orden: 40
busqueda:
  - reconnect
  - attempts
  - delay
plantilla: curso
---

## Explicación

Intenta restablecer la sesión con los parámetros de conexión.

## Ejemplo [1] · Reconectar una sesión sin cambios pendientes

```python
cnx = abrir()
try:
    cnx.close()
    cnx.reconnect(attempts=2, delay=1)
    print(cnx.connected)
finally:
    cnx.close()
```

### Resultado

True si el servidor está disponible.

## Para recordar

Se pierden variables de sesión, temporales y transacciones no confirmadas de la sesión anterior.
