---
titulo: Idempotencia
orden: 60
busqueda:
  - idempotent
  - upsert
  - unique key
plantilla: curso
---

## Explicación

Una carga idempotente puede repetirse sin cambiar el resultado final ni duplicar filas.

## Ejemplo [1] · Repetir una carga sin duplicados

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("CREATE TEMPORARY TABLE lab_idem (id INT PRIMARY KEY, amount INT)")
    for _ in range(2):
        cur.execute("INSERT INTO lab_idem VALUES (%s,%s) ON DUPLICATE KEY UPDATE amount=%s", (1,50,50))
    cnx.commit()
    cur.execute("SELECT COUNT(*),SUM(amount) FROM lab_idem")
    print(cur.fetchone())
```

### Resultado

(1, Decimal('50')).

## Para recordar

Guarda la marca de avance después de confirmar la carga.
