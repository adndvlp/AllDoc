---
titulo: Transformaciones y utilidades SQL
orden: 10
busqueda:
  - Transformaciones y utilidades SQL
  - Definición
  - generar tres filas
plantilla: curso
---

## Explicación

Las transformaciones reorganizan resultados, generan filas o reutilizan salidas sin cambiar necesariamente tablas fuente.

## Ejemplo [1] · Generar tres filas

```sql
SELECT ROW_NUMBER() OVER(ORDER BY SEQ4()) AS N FROM TABLE(GENERATOR(ROWCOUNT=>3)) ORDER BY N;
```

### Resultado

1,2,3.

## Para recordar

Distingue la forma del resultado del almacenamiento físico.
