---
titulo: connect()
orden: 20
busqueda:
  - connect
  - archivo db
  - abrir sqlite
plantilla: curso
---

## Explicación

Abre un archivo existente o crea uno nuevo si no existe.

## Ejemplo [1] · Crear un archivo local

```python probar
from tempfile import TemporaryDirectory
from pathlib import Path
with TemporaryDirectory() as carpeta:
    ruta = Path(carpeta) / "ventas.db"
    with closing(sqlite3.connect(ruta)) as db:
        db.execute("CREATE TABLE prueba(id INTEGER)")
    print(ruta.exists())
```

Se acepta un objeto de ruta. Las extensiones .db, .sqlite y .sqlite3 son convenciones, no requisitos.

### Resultado

`True`.

## Para recordar

La ruta identifica la base; no hay host ni puerto.
