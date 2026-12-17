---
titulo: ping()
orden: 30
busqueda:
  - ping
  - reconnect
  - attempts
  - delay
plantilla: curso
---

## Explicación

Comprueba la comunicación y, opcionalmente, permite intentar reconectar.

## Ejemplo [1] · Comprobar el servidor

```python
with abrir() as cnx:
    cnx.ping(reconnect=False)
    print("disponible")
```

### Resultado

disponible si responde; excepción si falla.

## Para recordar

No reconectes silenciosamente dentro de una transacción.
