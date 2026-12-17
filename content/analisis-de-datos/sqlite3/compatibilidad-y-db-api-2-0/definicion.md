---
titulo: Compatibilidad y DB-API 2.0
orden: 10
busqueda:
  - PEP 249
  - DB-API 2.0
  - versión SQLite
plantilla: curso
---

## Explicación

sqlite3 implementa la interfaz DB-API 2.0 de Python y se apoya en una versión concreta del motor SQLite.

## Ejemplo [1] · Inspeccionar el entorno

```python probar
import sys
print(sys.version_info[:2])
print(sqlite3.sqlite_version)
```

La segunda determina las características SQL disponibles.

### Resultado

La versión de Python y la versión SQLite realmente instaladas.

## Para recordar

La versión de Python no identifica por sí sola la de SQLite.
