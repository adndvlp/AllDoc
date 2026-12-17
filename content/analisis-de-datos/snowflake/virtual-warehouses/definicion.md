---
titulo: Virtual Warehouses
orden: 10
busqueda:
  - Virtual Warehouses
  - Definición
  - consultar warehouses disponibles
plantilla: curso
---

## Explicación

Un virtual warehouse es un recurso de cómputo independiente que ejecuta consultas, cargas y DML.

## Ejemplo [1] · Consultar warehouses disponibles

```sql
SHOW WAREHOUSES LIKE 'ALLDOC_WH';
```

### Resultado

Una fila con tamaño, estado y parámetros del warehouse si tienes permisos.

## Para recordar

Suspenderlo no borra las tablas.
