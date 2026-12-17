---
titulo: Tipos de datos y conversiones
orden: 10
busqueda:
  - type mapping
  - tipos
  - conversión
plantilla: curso
---

## Explicación

El controlador convierte tipos MySQL a objetos Python y adapta parámetros Python a SQL.

## Ejemplo [1] · Inspeccionar tipos de una fila

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT order_id,amount,order_date,status FROM orders WHERE order_id=101")
    print([type(v).__name__ for v in cur.fetchone()])
```

### Resultado

['int', 'Decimal', 'date', 'str'].

## Para recordar

No confundas texto formateado con un valor numérico o temporal.
