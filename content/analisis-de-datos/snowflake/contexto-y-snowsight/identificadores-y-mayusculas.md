---
titulo: Identificadores y mayúsculas
orden: 40
busqueda:
  - Identificadores y mayúsculas
  - comparar alias
plantilla: curso
---

## Explicación

Los nombres sin comillas dobles se normalizan a mayúsculas; entre comillas conservan su escritura por defecto.

## Ejemplo [1] · Comparar alias

```sql
SELECT 1 AS total, 2 AS "Total";
```

### Resultado

Columnas TOTAL y Total con valores 1 y 2.

## Para recordar

Comillas simples para texto; dobles para identificadores.
