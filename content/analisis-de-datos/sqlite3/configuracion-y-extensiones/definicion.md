---
titulo: Configuración y extensiones
orden: 10
busqueda:
  - getlimit
  - setlimit
  - getconfig
  - setconfig
plantilla: curso
---

## Explicación

La conexión expone límites y opciones de SQLite; algunas dependen de la versión y compilación.

## Ejemplo [1] · Consultar límite de variables

```python probar
print(con.getlimit(sqlite3.SQLITE_LIMIT_VARIABLE_NUMBER) > 0)
```

El número exacto depende de la compilación y configuración.

### Resultado

`True`.

## Para recordar

Comprueba soporte antes de depender de una opción.
