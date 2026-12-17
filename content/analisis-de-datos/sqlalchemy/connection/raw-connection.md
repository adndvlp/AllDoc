---
titulo: raw_connection()
orden: 50
busqueda:
  - raw_connection()
  - Consultar con cursor DBAPI
plantilla: curso
---

## Explicación

Expone una conexión DBAPI proxificada para APIs específicas del driver.

## Ejemplo [1] · Consultar con cursor DBAPI

```python probar
raw = engine.raw_connection()
try:
    cur = raw.cursor()
    cur.execute("SELECT COUNT(*) FROM pedidos")
    print(cur.fetchone())
    cur.close()
finally:
    raw.close()
```

Cierra el cursor y la conexión aunque trabajes fuera de Core.

### Resultado · Ver resultado

(7,)

## Para recordar

Cierra el cursor y la conexión aunque trabajes fuera de Core.
