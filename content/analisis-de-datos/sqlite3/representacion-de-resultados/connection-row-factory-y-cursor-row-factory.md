---
titulo: Connection.row_factory y Cursor.row_factory
orden: 50
busqueda:
  - row_factory por cursor
plantilla: curso
---

## Explicación

El valor de la conexión se copia al crear el cursor.

## Ejemplo [1] · Comparar dos cursores

```python probar
cur = con.cursor()
con.row_factory = sqlite3.Row
print(type(cur.execute("SELECT 1").fetchone()).__name__)
print(type(con.execute("SELECT 1").fetchone()).__name__)
```

Cada cursor conserva su configuración.

### Resultado

`tuple`, `Row`.

## Para recordar

Cambiar la conexión no altera los cursores existentes.
