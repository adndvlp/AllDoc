---
titulo: config()
orden: 20
busqueda:
  - config
  - configuración
plantilla: curso
---

## Explicación

config() configura argumentos de una conexión; úsalo antes de conectarla o reconectarla.

## Ejemplo [1] · Configurar y abrir un objeto sin conexión

```python
from mysql.connector import MySQLConnection
cnx = MySQLConnection()
try:
    cnx.config(**CONFIG)
    cnx.connect()
    print(cnx.database)
finally:
    cnx.close()
```

### Resultado

alldoc_connector_lab.

## Para recordar

Para una conexión nueva suele ser más sencillo connect(**CONFIG).
