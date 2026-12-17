---
titulo: SELECT, FROM, AS y DISTINCT
orden: 20
busqueda:
  - columnas
  - alias
  - DISTINCT
  - valores únicos
plantilla: curso
---

## Explicación

SELECT elige expresiones, FROM el origen, AS da un nombre y DISTINCT elimina filas repetidas en la proyección.

## Ejemplo [1] · Listar países conocidos

```sql
SELECT DISTINCT country AS pais FROM customers WHERE country IS NOT NULL ORDER BY pais;
```

### Resultado

MX, US.

## Para recordar

DISTINCT se aplica a toda la combinación seleccionada.
