---
titulo: Sesión y configuración
orden: 10
busqueda:
  - session
  - sql_mode
  - timezone
  - charset
plantilla: curso
---

## Explicación

Los parámetros de sesión afectan solo a la conexión que los establece.

## Ejemplo [1] · Consultar el esquema activo

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT DATABASE()")
    print(cur.fetchone())
```

### Resultado

('alldoc_connector_lab',).

## Para recordar

Dos conexiones pueden tener configuraciones distintas.
