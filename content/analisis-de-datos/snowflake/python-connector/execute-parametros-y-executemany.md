---
titulo: execute, parámetros y executemany
orden: 20
busqueda:
  - execute, parámetros y executemany
  - buscar pedidos con parámetro
plantilla: curso
---

## Explicación

execute ejecuta una sentencia; los parámetros separan valores de la sintaxis; executemany aplica una operación a múltiples conjuntos de valores.

## Ejemplo [1] · Buscar pedidos con parámetro

```python
import snowflake.connector
with snowflake.connector.connect(connection_name="alldoc") as conn:
    with conn.cursor() as cur:
        cur.execute("SELECT ORDER_ID FROM ORDERS WHERE STATUS=%s AND AMOUNT>%s ORDER BY ORDER_ID", ("completed", 200))
        print(cur.fetchall())
```

### Resultado

[(103,), (107,)].

## Para recordar

Con paramstyle predeterminado pyformat usa %s para valores; evita f-strings con entrada de usuario.

## Nota

executemany es útil para inserciones por lote; no sustituye COPY en cargas grandes.
