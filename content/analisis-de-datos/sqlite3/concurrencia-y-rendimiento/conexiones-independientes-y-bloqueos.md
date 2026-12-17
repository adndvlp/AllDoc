---
titulo: Conexiones independientes y bloqueos
orden: 50
busqueda:
  - database locked
  - writer
  - transacciones
plantilla: curso
---

## Explicación

Conexiones a un mismo archivo compiten por el acceso de escritura.

## Ejemplo [1] · Detectar un escritor ocupado

```python probar
from tempfile import TemporaryDirectory
from pathlib import Path
with TemporaryDirectory() as carpeta:
    ruta = Path(carpeta) / "ventas.db"
    with closing(sqlite3.connect(ruta, autocommit=True)) as a, closing(sqlite3.connect(ruta, timeout=0, autocommit=True)) as b:
        a.execute("BEGIN IMMEDIATE")
        try:
            b.execute("BEGIN IMMEDIATE")
        except sqlite3.OperationalError as exc:
            print(exc.sqlite_errorname)
        finally:
            a.execute("ROLLBACK")
```

La segunda conexión no puede obtener el permiso de escritura.

### Resultado

`SQLITE_BUSY`.

## Para recordar

Libera el bloqueo confirmando o revirtiendo.
