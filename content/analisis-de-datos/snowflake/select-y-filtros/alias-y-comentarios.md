---
titulo: Alias y comentarios
orden: 20
busqueda:
  - Alias y comentarios
  - mostrar importe con nombre de negocio
plantilla: curso
---

## Explicación

AS asigna un nombre al resultado; los comentarios -- y /* */ documentan consultas.

## Ejemplo [1] · Mostrar importe con nombre de negocio

```sql
-- Importe del pedido
SELECT ORDER_ID AS ID, AMOUNT AS TOTAL FROM ORDERS WHERE ORDER_ID=101;
```

### Resultado

ID=101, TOTAL=100.

## Para recordar

Un alias no renombra la columna física.
