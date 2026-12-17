---
titulo: SHOW, DESCRIBE y GET_DDL
orden: 70
busqueda:
  - SHOW, DESCRIBE y GET_DDL
  - inspeccionar orders
plantilla: curso
---

## Explicación

SHOW lista objetos visibles, DESCRIBE muestra estructura y GET_DDL devuelve SQL de definición.

## Ejemplo [1] · Inspeccionar ORDERS

```sql
SHOW TABLES LIKE 'ORDERS';
DESCRIBE TABLE ORDERS;
SELECT GET_DDL('TABLE','ORDERS');
```

### Resultado

Metadatos de ORDERS, sus seis columnas y texto DDL de la tabla.

## Para recordar

Los metadatos visibles dependen del rol.
