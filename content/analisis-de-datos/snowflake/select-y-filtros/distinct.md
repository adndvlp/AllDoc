---
titulo: DISTINCT
orden: 80
busqueda:
  - DISTINCT
  - listar estados
plantilla: curso
---

## Explicación

DISTINCT elimina combinaciones de valores repetidas del resultado.

## Ejemplo [1] · Listar estados

```sql
SELECT DISTINCT STATUS FROM ORDERS ORDER BY STATUS;
```

### Resultado

cancelled, completed, pending.

## Para recordar

Con varias columnas, la combinación completa debe ser distinta.
