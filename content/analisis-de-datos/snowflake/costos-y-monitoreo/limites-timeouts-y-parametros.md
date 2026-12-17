---
titulo: Límites, timeouts y parámetros
orden: 60
busqueda:
  - Límites, timeouts y parámetros
  - limitar consultas de una sesión
plantilla: curso
---

## Explicación

Los parámetros de cuenta, usuario, sesión u objeto controlan comportamientos y ciertos límites.

## Ejemplo [1] · Limitar consultas de una sesión

```sql
ALTER SESSION SET STATEMENT_TIMEOUT_IN_SECONDS=60;
SHOW PARAMETERS LIKE 'STATEMENT_TIMEOUT_IN_SECONDS' IN SESSION;
ALTER SESSION UNSET STATEMENT_TIMEOUT_IN_SECONDS;
```

### Resultado

Configuración de 60 segundos visible durante la prueba, luego restaurada al valor heredado.

## Para recordar

Los niveles de configuración y precedencia varían según parámetro.
