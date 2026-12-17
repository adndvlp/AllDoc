---
titulo: WHERE, IN, BETWEEN, LIKE y EXISTS
orden: 30
busqueda:
  - filtros
  - AND
  - OR
  - NOT
  - IN
  - BETWEEN
  - LIKE
  - EXISTS
plantilla: curso
---

## Explicación

WHERE descarta filas cuya condición no es verdadera. IN compara con opciones, BETWEEN incluye extremos, LIKE usa patrones y EXISTS comprueba si una subconsulta devuelve filas.

## Ejemplo [1] · Elegir pedidos con varios filtros

```sql
SELECT order_id FROM orders
WHERE status IN ('completed') AND amount BETWEEN 100 AND 200
ORDER BY order_id;
```

El filtro exige el estado completado y un monto dentro del intervalo, incluidos los extremos.

### Resultado

101, 102, 105, 107, 108.

## Para recordar

BETWEEN incluye ambos límites; NULL requiere IS NULL.

## Nota

Para buscar texto, `name LIKE 'A%'` encuentra Ana; EXISTS se amplía en subconsultas.
