---
titulo: Cachés
orden: 50
busqueda:
  - Cachés
  - controlar reutilización de resultados
plantilla: curso
---

## Explicación

Snowflake puede reutilizar resultados persistidos y datos locales del warehouse; Cloud Services también mantiene metadatos.

## Ejemplo [1] · Controlar reutilización de resultados

```sql
ALTER SESSION SET USE_CACHED_RESULT=FALSE;
SELECT SUM(AMOUNT) FROM ORDERS;
ALTER SESSION UNSET USE_CACHED_RESULT;
```

### Resultado

1450; se evita reutilizar el resultado persistido en esa prueba, no necesariamente otras cachés.

## Para recordar

Una segunda ejecución rápida no demuestra por sí sola un mejor plan.
