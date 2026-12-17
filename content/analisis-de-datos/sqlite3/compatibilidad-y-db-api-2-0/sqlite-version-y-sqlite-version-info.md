---
titulo: sqlite_version y sqlite_version_info
orden: 30
busqueda:
  - sqlite_version
  - sqlite_version_info
  - compatibilidad
plantilla: curso
---

## Explicación

Informan la versión del motor como texto y tupla numérica.

## Ejemplo [1] · Comprobar soporte de RETURNING

```python probar
print(sqlite3.sqlite_version_info >= (3, 35, 0))
```

No compares versiones como cadenas de texto.

### Resultado

`True` si SQLite admite RETURNING.

## Para recordar

Compara tuplas de enteros para verificar versiones.
