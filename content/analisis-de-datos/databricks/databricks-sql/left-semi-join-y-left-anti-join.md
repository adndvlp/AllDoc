---
titulo: LEFT SEMI JOIN y LEFT ANTI JOIN
orden: 130
busqueda:
  - semi join
  - anti join
  - sin pedidos
plantilla: curso
---

## Explicación

SEMI devuelve las filas izquierdas que tienen coincidencia; ANTI devuelve las que no tienen coincidencia. No añade columnas derechas ni multiplica una fila por varios matches.

## Ejemplo [1] · Encontrar clientes sin pedidos

```sql
SELECT c.customer_id, c.name FROM customers c
LEFT ANTI JOIN orders o ON c.customer_id=o.customer_id;
```

El operador ANTI compara la clave y conserva únicamente las filas izquierdas sin coincidencia.

### Resultado

(5, Eva).

## Para recordar

ANTI equivale conceptualmente a buscar ausencia de coincidencia.
