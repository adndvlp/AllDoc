---
titulo: INNER JOIN, ON y USING
orden: 20
busqueda:
  - INNER JOIN, ON y USING
  - combinar por columna compartida
plantilla: curso
---

## Explicación

INNER JOIN devuelve coincidencias; USING simplifica la igualdad cuando las columnas tienen el mismo nombre.

## Ejemplo [1] · Combinar por columna compartida

```sql
SELECT ORDER_ID,NAME FROM ORDERS JOIN CUSTOMERS USING(CUSTOMER_ID) WHERE ORDER_ID=102;
```

### Resultado

102, Ana.

## Para recordar

No requiere una FK declarada para funcionar.
