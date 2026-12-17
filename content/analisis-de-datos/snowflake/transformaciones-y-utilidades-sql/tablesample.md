---
titulo: TABLESAMPLE
orden: 40
busqueda:
  - TABLESAMPLE
  - explorar una muestra pequeña
plantilla: curso
---

## Explicación

SAMPLE/TABLESAMPLE obtiene una muestra por filas o bloques según el método.

## Ejemplo [1] · Explorar una muestra pequeña

```sql
SELECT ORDER_ID FROM ORDERS SAMPLE (3 ROWS);
```

### Resultado

Tres filas de ORDERS, selección variable.

## Para recordar

Una muestra aleatoria no es lo mismo que LIMIT; no garantiza representatividad.
