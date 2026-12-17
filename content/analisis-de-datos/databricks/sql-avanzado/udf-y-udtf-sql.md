---
titulo: UDF y UDTF SQL
orden: 40
busqueda:
  - create function
  - UDF
  - UDTF
  - table function
plantilla: curso
---

## Explicación

Una UDF escalar devuelve un valor; una UDTF devuelve un conjunto de filas. Pueden registrar reglas reutilizables con permisos.

## Ejemplo [1] · Registrar una función de impuesto de práctica

```sql
CREATE OR REPLACE FUNCTION lab_tax(x DECIMAL(10,2)) RETURNS DECIMAL(12,2) RETURN x*0.16;
SELECT lab_tax(100.00) AS impuesto;
```

### Resultado

16.00.

## Para recordar

No crees una función cuando una expresión nativa ya resuelve el problema.

## Nota

Requiere CREATE FUNCTION en el esquema; es una tasa ilustrativa, no una regla fiscal aplicable a toda venta.
