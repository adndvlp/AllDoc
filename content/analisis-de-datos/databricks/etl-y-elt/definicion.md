---
titulo: ETL y ELT
orden: 10
busqueda:
  - ETL
  - ELT
  - pipeline
  - transform
plantilla: curso
---

## Explicación

ETL transforma antes de cargar el destino final; ELT carga primero y transforma dentro de la plataforma. Databricks admite ambos patrones.

## Ejemplo [1] · Construir una tabla Silver sencilla

```sql
CREATE OR REPLACE TABLE lab_silver AS SELECT * FROM orders WHERE amount>=0 AND order_id IS NOT NULL;
SELECT COUNT(*) FROM lab_silver;
```

### Resultado

8 pedidos válidos en la copia.

## Para recordar

Separa origen, reglas de transformación y destino.
