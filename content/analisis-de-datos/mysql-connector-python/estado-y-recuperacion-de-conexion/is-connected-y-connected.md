---
titulo: is_connected() y connected
orden: 20
busqueda:
  - is_connected
  - connected
plantilla: curso
---

## Explicación

connected comprueba el estado; is_connected() es la forma histórica.

## Ejemplo [1] · Consultar el estado actual

```python
with abrir() as cnx:
    print(cnx.connected)
```

### Resultado

True.

## Para recordar

Prefiere connected en versiones actuales; no garantiza que la próxima operación funcione.
