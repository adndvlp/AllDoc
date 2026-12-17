---
titulo: Diccionario y kwargs
orden: 30
busqueda:
  - config
  - kwargs
  - diccionario
plantilla: curso
---

## Explicación

\** desempaqueta un diccionario en argumentos nombrados.

## Ejemplo [1] · Modificar una opción de conexión

```python
opciones = CONFIG | {"connection_timeout": 5}
with mysql.connector.connect(**opciones) as cnx:
    print(cnx.database)
```

### Resultado

alldoc_connector_lab.

## Para recordar

Centraliza parámetros y cambia solo lo necesario.
