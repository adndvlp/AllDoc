---
titulo: MERGE INTO
orden: 40
busqueda:
  - merge
  - upsert
  - CDC
  - when matched
plantilla: curso
---

## Explicación

MERGE combina filas de origen y destino mediante una clave. WHEN MATCHED modifica coincidencias y WHEN NOT MATCHED inserta nuevas filas.

## Ejemplo [1] · Actualizar un pedido e insertar otro

```sql
CREATE OR REPLACE TABLE lab_merge AS SELECT order_id,amount FROM orders;
MERGE INTO lab_merge t USING (SELECT * FROM VALUES (101,110),(999,50) AS v(order_id,amount)) s
ON t.order_id=s.order_id
WHEN MATCHED THEN UPDATE SET t.amount=s.amount
WHEN NOT MATCHED THEN INSERT (order_id,amount) VALUES(s.order_id,s.amount);
SELECT * FROM lab_merge WHERE order_id IN (101,999) ORDER BY order_id;
```

La condición ON identifica el pedido a actualizar; la rama NOT MATCHED agrega el identificador nuevo.

### Resultado

(101,110.00), (999,50.00).

## Para recordar

Deduplica el origen cuando varias filas puedan coincidir con una misma fila destino.
