---
titulo: getlimit() y setlimit()
orden: 20
busqueda:
  - getlimit setlimit SQLITE_LIMIT_VARIABLE_NUMBER
plantilla: curso
---

## Explicación

Leen o modifican límites de recursos del motor, identificados por constantes SQLITE_LIMIT.

## Ejemplo [1] · Limitar parámetros de una consulta

```python probar
anterior = con.setlimit(sqlite3.SQLITE_LIMIT_VARIABLE_NUMBER, 10)
print(con.getlimit(sqlite3.SQLITE_LIMIT_VARIABLE_NUMBER))
con.setlimit(sqlite3.SQLITE_LIMIT_VARIABLE_NUMBER, anterior)
```

El límite se aplica a esa conexión.

### Resultado

`10` en compilaciones que permiten al menos diez variables.

## Para recordar

setlimit devuelve el límite anterior y respeta el máximo de compilación.

## Nota

Python 3.11+.
