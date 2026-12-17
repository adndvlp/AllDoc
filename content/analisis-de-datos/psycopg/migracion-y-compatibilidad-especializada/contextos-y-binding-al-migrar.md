---
titulo: Contextos y binding al migrar
orden: 20
busqueda:
  - Contextos y binding al migrar
  - Verificar el cierre al salir de with
  - Migración y compatibilidad especializada
plantilla: curso
---

## Explicación

En Psycopg 3, el contexto de conexión cierra la sesión al salir, y los parámetros suelen vincularse en servidor. En Psycopg 2, el contexto de conexión no cerraba la sesión de esa forma.

## Ejemplo [1] · Verificar el cierre al salir de with

```python
with psycopg.connect(DSN) as c:
    print(c.execute("SELECT 1").fetchone())
print(c.closed)
```

Revisar código que reutiliza conexiones fuera de with o usa múltiples SQL parametrizados.

### Resultado

`(1,)` y `True`.

## Para recordar

Revisar código que reutiliza conexiones fuera de with o usa múltiples SQL parametrizados.
