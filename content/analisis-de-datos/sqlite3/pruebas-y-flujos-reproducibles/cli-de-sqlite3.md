---
titulo: CLI de sqlite3
orden: 40
busqueda:
  - python -m sqlite3
  - terminal
  - consola
plantilla: curso
---

## Explicación

Python incluye una interfaz de línea de comandos para ejecutar SQL sin escribir un script Python.

## Ejemplo [1] · Consultar desde la terminal

```bash
python -m sqlite3 :memory: "SELECT 2 + 3;"
```

El comando puede recibir una ruta de base de datos y una sentencia SQL. Ejecútalo en una terminal, no dentro del intérprete Python.

### Resultado

`(5,)`.

## Para recordar

La CLI usa el SQLite integrado en Python.

## Nota

La CLI está disponible desde Python 3.12.
