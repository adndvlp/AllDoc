---
titulo: INTERSECT y EXCEPT
orden: 70
busqueda:
  - INTERSECT y EXCEPT
  - clientes sin pedidos por diferencia
plantilla: curso
---

## Explicación

INTERSECT conserva filas compartidas; EXCEPT (MINUS) conserva las de la izquierda que no están a la derecha.

## Ejemplo [1] · Clientes sin pedidos por diferencia

```sql
SELECT CUSTOMER_ID FROM CUSTOMERS EXCEPT SELECT CUSTOMER_ID FROM ORDERS ORDER BY 1;
```

### Resultado

5,6.

## Para recordar

Alinea columnas y tipos compatibles.
