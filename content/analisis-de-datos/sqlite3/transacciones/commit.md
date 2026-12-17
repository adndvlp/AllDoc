---
titulo: commit()
orden: 20
busqueda:
  - commit
  - persistencia
plantilla: curso
---

## Explicación

Confirma cambios pendientes.

## Ejemplo [1] · Guardar datos en un archivo

```python probar
from tempfile import TemporaryDirectory
from pathlib import Path
with TemporaryDirectory() as carpeta:
    ruta = Path(carpeta) / "ventas.db"
    with closing(sqlite3.connect(ruta, autocommit=False)) as db:
        db.execute("CREATE TABLE ventas(monto INTEGER)")
        db.execute("INSERT INTO ventas VALUES (12000)")
        db.commit()
    with closing(sqlite3.connect(ruta)) as db:
        print(db.execute("SELECT monto FROM ventas").fetchone())
```

La persistencia se verifica en otra conexión.

### Resultado

`(12000,)` después de reabrir.

## Para recordar

Confirma antes de cerrar.
