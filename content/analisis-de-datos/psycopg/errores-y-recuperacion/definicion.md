---
titulo: Errores y recuperación
orden: 10
busqueda:
  - Definición
  - Capturar una tabla inexistente
  - Errores y recuperación
plantilla: curso
---

## Explicación

Psycopg traduce fallos del servidor y del controlador en excepciones Python. Se capturan para decidir si se revierte la transacción, se informa o se reintenta.

## Ejemplo [1] · Capturar una tabla inexistente

```python
try:
    cur.execute("SELECT * FROM tabla_que_no_existe")
except psycopg.Error as exc:
    print(type(exc).__name__)
    conn.rollback()
```

Un error SQL normalmente invalida la transacción hasta rollback.

### Resultado

`UndefinedTable`.

## Para recordar

Un error SQL normalmente invalida la transacción hasta rollback.
