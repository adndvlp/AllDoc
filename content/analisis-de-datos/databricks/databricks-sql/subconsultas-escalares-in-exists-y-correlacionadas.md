---
titulo: "Subconsultas: escalares, IN, EXISTS y correlacionadas"
orden: 140
busqueda:
  - subquery
  - in
  - exists
  - not exists
  - correlacionada
plantilla: curso
---

## Explicación

Una subconsulta se usa dentro de otra. La escalar devuelve un valor; EXISTS comprueba filas; una correlacionada referencia columnas de la consulta exterior.

## Ejemplo [1] · Encontrar pedidos por encima del promedio

```sql
SELECT order_id FROM orders WHERE amount > (SELECT AVG(amount) FROM orders) ORDER BY order_id;
```

### Resultado

102, 104, 105, 106.

## Para recordar

Una subconsulta escalar no puede devolver más de una fila.

## Nota

Con NOT EXISTS evitas la trampa de NULL que puede afectar a NOT IN.
