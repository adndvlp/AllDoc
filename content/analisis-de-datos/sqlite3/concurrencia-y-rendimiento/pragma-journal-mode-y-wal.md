---
titulo: PRAGMA journal_mode y WAL
orden: 30
busqueda:
  - WAL
  - journal_mode
  - write ahead log
plantilla: curso
---

## Explicación

El modo WAL registra cambios en un archivo adicional y permite que lectores y escritor trabajen simultáneamente en más situaciones.

## Ejemplo [1] · Activar WAL en un archivo temporal

```python probar
from tempfile import TemporaryDirectory
from pathlib import Path
with TemporaryDirectory() as carpeta:
    with closing(sqlite3.connect(Path(carpeta) / "ventas.db", autocommit=True)) as db:
        print(db.execute("PRAGMA journal_mode=WAL").fetchone())
```

No se puede activar WAL real en :memory:.

### Resultado

`('wal',)` en un sistema de archivos compatible.

## Para recordar

WAL sigue permitiendo un solo escritor a la vez.

## Nota

WAL requiere un entorno compatible con archivos compartidos locales y puede generar archivos -wal y -shm.
