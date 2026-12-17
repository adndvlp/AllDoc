---
titulo: Privilegios mínimos
orden: 40
busqueda:
  - grant
  - permisos
  - solo lectura
plantilla: curso
---

## Explicación

La cuenta del proceso debe tener solo los permisos requeridos por su tarea.

## Ejemplo [1] · Consultar permisos de la cuenta

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SHOW GRANTS FOR CURRENT_USER()")
    print(cur.fetchall())
```

### Resultado

Lista de concesiones de la cuenta; depende del servidor.

## Para recordar

Una cuenta de reportes no necesita DROP ni permisos administrativos.
