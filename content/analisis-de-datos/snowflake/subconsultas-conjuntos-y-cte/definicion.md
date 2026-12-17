---
titulo: Subconsultas, conjuntos y CTE
orden: 10
busqueda:
  - Subconsultas, conjuntos y CTE
  - Definición
  - filtrar compras sobre el promedio
plantilla: curso
---

## Explicación

Una consulta puede consumir el resultado de otra mediante subconsultas, CTE o tablas derivadas.

## Ejemplo [1] · Filtrar compras sobre el promedio

```sql
SELECT ORDER_ID FROM ORDERS WHERE AMOUNT>(SELECT AVG(AMOUNT) FROM ORDERS) ORDER BY 1;
```

### Resultado

102,103,105,107.

## Para recordar

Usa un CTE para nombrar resultados que necesites volver a consultar.
