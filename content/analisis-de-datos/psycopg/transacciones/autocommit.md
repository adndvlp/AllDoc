---
titulo: autocommit
orden: 40
busqueda:
  - autocommit
  - Consultar sin dejar transacción abierta
  - Transacciones
plantilla: curso
---

## Explicación

Con `autocommit=True` las instrucciones se ejecutan sin la transacción implícita administrada por Psycopg.

## Ejemplo [1] · Consultar sin dejar transacción abierta

```python
with psycopg.connect(DSN, autocommit=True) as c:
    print(c.execute("SELECT 1").fetchone())
    print(c.info.transaction_status.name)
```

No garantiza atomicidad entre varias instrucciones; para ello usa transaction().

### Resultado

`(1,)` e `IDLE`.

## Para recordar

No garantiza atomicidad entre varias instrucciones; para ello usa transaction().
