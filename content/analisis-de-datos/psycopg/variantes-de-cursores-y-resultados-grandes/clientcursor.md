---
titulo: ClientCursor
orden: 30
busqueda:
  - ClientCursor
  - Configurar una variable de sesión con parámetro
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

Vincula los parámetros en el cliente y envía el SQL compuesto al servidor. Puede ser útil para sentencias que no admiten parámetros del lado del servidor.

## Ejemplo [1] · Configurar una variable de sesión con parámetro

```python
from psycopg import ClientCursor
with ClientCursor(conn) as c:
    c.execute("SET LOCAL application_name = %s", ("alldoc",))
    print(c.execute("SHOW application_name").fetchone())
```

Sigue pasando valores mediante execute; no concatenar manualmente.

### Resultado

`('alldoc',)`.

## Para recordar

Sigue pasando valores mediante execute; no concatenar manualmente.

## Nota

ClientCursor no ofrece resultados binarios ni prepared statements.
