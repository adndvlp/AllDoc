---
titulo: PRIMARY KEY, FOREIGN KEY y UNIQUE
orden: 40
busqueda:
  - PRIMARY KEY, FOREIGN KEY y UNIQUE
  - detectar claves repetidas
plantilla: curso
---

## Explicación

En tablas estándar PK, FK y UNIQUE describen relaciones pero no se comprueban automáticamente; las tablas hybrid sí aplican esas restricciones.

## Ejemplo [1] · Detectar claves repetidas

```sql
SELECT CUSTOMER_ID,COUNT(*) FROM CUSTOMERS GROUP BY 1 HAVING COUNT(*)>1;
```

### Resultado

Ninguna fila con el dataset inicial.

## Para recordar

Valida unicidad y referencias en la carga; no supongas integridad por declarar una clave.
