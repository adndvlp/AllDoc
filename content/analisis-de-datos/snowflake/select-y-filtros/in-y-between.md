---
titulo: IN y BETWEEN
orden: 50
busqueda:
  - IN y BETWEEN
  - filtrar importe y cliente
plantilla: curso
---

## Explicación

IN compara con una lista; BETWEEN incluye ambos límites.

## Ejemplo [1] · Filtrar importe y cliente

```sql
SELECT ORDER_ID FROM ORDERS WHERE CUSTOMER_ID IN (1,2) AND AMOUNT BETWEEN 100 AND 200 ORDER BY ORDER_ID;
```

### Resultado

101, 102, 104.

## Para recordar

NOT IN con NULL puede producir UNKNOWN; para fechas con hora suele convenir un rango semiabierto.
