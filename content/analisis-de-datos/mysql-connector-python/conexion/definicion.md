---
titulo: Conexión
orden: 10
busqueda:
  - connect
  - conexión
  - host
plantilla: curso
---

## Explicación

connect() abre una sesión autenticada con el servidor y devuelve una conexión.

## Ejemplo [1] · Abrir una sesión

```python
with mysql.connector.connect(**CONFIG) as cnx:
    print(cnx.database)
```

### Resultado

alldoc_connector_lab.

## Para recordar

La conexión representa la sesión; el cursor ejecuta instrucciones.
