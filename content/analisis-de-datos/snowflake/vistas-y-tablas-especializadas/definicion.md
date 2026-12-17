---
titulo: Vistas y tablas especializadas
orden: 10
busqueda:
  - Vistas y tablas especializadas
  - Definición
  - crear una vista de ventas
plantilla: curso
---

## Explicación

Una vista almacena una definición de consulta y una tabla almacena datos; hay variantes para necesidades de acceso, frescura y compatibilidad.

## Ejemplo [1] · Crear una vista de ventas

```sql
CREATE OR REPLACE VIEW DEMO_SALES_V AS SELECT ORDER_ID,AMOUNT FROM ORDERS WHERE STATUS='completed';
SELECT SUM(AMOUNT) FROM DEMO_SALES_V;
```

### Resultado

1300\.

## Para recordar

Una vista normal no guarda por sí misma los resultados.
