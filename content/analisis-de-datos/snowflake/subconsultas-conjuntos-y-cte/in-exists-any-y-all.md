---
titulo: IN, EXISTS, ANY y ALL
orden: 30
busqueda:
  - IN, EXISTS, ANY y ALL
  - buscar ventas superiores a todos los pedidos cancelados
plantilla: curso
---

## Explicación

IN verifica pertenencia, EXISTS existencia, ANY/SOME al menos una comparación y ALL todas las comparaciones.

## Ejemplo [1] · Buscar ventas superiores a todos los pedidos cancelados

```sql
SELECT ORDER_ID FROM ORDERS WHERE AMOUNT>ALL(SELECT AMOUNT FROM ORDERS WHERE STATUS='cancelled') ORDER BY 1;
```

### Resultado

102,103,105,107.

## Para recordar

Revisa restricciones de subconsultas y NULL; ANY/ALL se usan en WHERE.
