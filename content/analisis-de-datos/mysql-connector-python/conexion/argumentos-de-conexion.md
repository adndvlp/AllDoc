---
titulo: Argumentos de conexión
orden: 20
busqueda:
  - host
  - port
  - user
  - password
  - database
plantilla: curso
---

## Explicación

host y port localizan el servidor; user y password autentican; database selecciona el esquema.

## Ejemplo [1] · Configurar el destino

```python
with abrir(host="127.0.0.1", port=3306) as cnx:
    print(cnx.database)
```

### Resultado

alldoc_connector_lab si el servidor local está disponible.

## Para recordar

Una base existente debe estar accesible para la cuenta.
