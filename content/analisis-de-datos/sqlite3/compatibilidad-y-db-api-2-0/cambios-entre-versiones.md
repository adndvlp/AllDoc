---
titulo: Cambios entre versiones
orden: 50
busqueda:
  - versiones
  - deprecaciones
  - Python 3.11 3.12 3.13 3.14
plantilla: curso
---

## Explicación

La disponibilidad de funciones depende de Python y del motor; algunas API antiguas se deprecian o eliminan.

## Ejemplo [1] · Comprobar API moderna

```python probar
print(hasattr(sqlite3.Connection, "autocommit"))
print(hasattr(sqlite3.Connection, "blobopen"))
```

autocommit y getconfig/setconfig llegaron en 3.12; blobopen, serialize/deserialize, límites y funciones de ventana en 3.11.

### Resultado

`True`, `True` en Python 3.13–3.14.

## Para recordar

Consulta documentación de la versión que ejecutas.

## Nota

Los adaptadores de fechas por defecto se deprecaron en 3.12; sqlite3.version y version_info se eliminaron en 3.14. En 3.14 los placeholders nombrados exigen diccionarios y fetchmany rechaza tamaños negativos. Se recomienda usar argumentos de configuración por nombre por los cambios anunciados para 3.15.
