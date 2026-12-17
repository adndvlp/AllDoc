---
titulo: Conexión a SQLite
orden: 10
busqueda:
  - sqlite3
  - conectar base de datos
  - biblioteca estándar
plantilla: curso
---

## Explicación

`sqlite3` es la interfaz de Python para el motor SQLite, que trabaja directamente con archivos o memoria sin un servidor independiente.

## Ejemplo [1] · Abrir y consultar una base vacía

```python probar
import sqlite3
with closing(sqlite3.connect(":memory:")) as db:
    print(db.execute("SELECT 1").fetchone())
```

`connect()` devuelve la conexión; `execute()` ejecuta SQL y `fetchone()` recupera una fila. El editor abre `con` con los datos de tienda. Datos muestra los cambios confirmados. Usa Reiniciar entorno para recuperar los datos iniciales.

### Resultado

`(1,)`.

## Para recordar

Python usa el módulo; SQLite ejecuta SQL.
