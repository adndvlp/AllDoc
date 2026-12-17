---
titulo: Transacciones
orden: 10
busqueda:
  - Definición
  - Observar el inicio implícito
  - Transacciones
plantilla: curso
---

## Explicación

Una transacción reúne operaciones que se confirman juntas o se revierten. Por defecto Psycopg abre una transacción al ejecutar la primera instrucción, incluso SELECT.

## Ejemplo [1] · Observar el inicio implícito

```python
print(conn.info.transaction_status.name)
cur.execute("SELECT 1")
print(conn.info.transaction_status.name)
```

El estado de la transacción pertenece a la conexión.

### Resultado

`IDLE`, luego `INTRANS` si la conexión era nueva.

## Para recordar

El estado de la transacción pertenece a la conexión.
