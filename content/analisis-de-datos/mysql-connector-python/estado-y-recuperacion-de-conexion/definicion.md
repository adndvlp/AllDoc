---
titulo: Estado y recuperación de conexión
orden: 10
busqueda:
  - connected
  - ping
  - reconnect
plantilla: curso
---

## Explicación

Una sesión puede cerrarse por red, servidor o timeout. Comprueba el estado antes de reutilizarla si es necesario.

## Ejemplo [1] · Comprobar la conexión

```python
with abrir() as cnx:
    print(cnx.connected)
```

### Resultado

True mientras el servidor responde.

## Para recordar

Una conexión nueva no restaura una transacción anterior.
