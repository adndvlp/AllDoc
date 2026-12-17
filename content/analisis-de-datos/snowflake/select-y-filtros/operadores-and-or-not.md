---
titulo: Operadores AND, OR, NOT
orden: 40
busqueda:
  - Operadores AND, OR, NOT
  - seleccionar pedidos relevantes
plantilla: curso
---

## Explicación

Los operadores lógicos combinan condiciones; AND tiene precedencia sobre OR.

## Ejemplo [1] · Seleccionar pedidos relevantes

```sql
SELECT ORDER_ID FROM ORDERS WHERE STATUS='completed' AND (AMOUNT>=300 OR CUSTOMER_ID=1) ORDER BY ORDER_ID;
```

### Resultado

101, 102, 103, 107.

## Para recordar

Usa paréntesis para expresar la intención.
