---
titulo: factory de conexión y cursor
orden: 50
busqueda:
  - factory
  - Connection
  - Cursor
  - subclase
plantilla: curso
---

## Explicación

El parámetro factory permite usar subclases de Connection o Cursor para personalizar su comportamiento.

## Ejemplo [1] · Crear una conexión con método auxiliar

```python probar
class Conexion(sqlite3.Connection):
    def escalar(self, sql):
        return self.execute(sql).fetchone()[0]
with closing(sqlite3.connect(":memory:", factory=Conexion)) as db:
    print(db.escalar("SELECT 7"))
```

También puedes pasar una subclase de Cursor a con.cursor(factory=...).

### Resultado

`7`.

## Para recordar

La clase debe ser compatible con la interfaz esperada.
