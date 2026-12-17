---
titulo: Access History y Login History
orden: 60
busqueda:
  - Access History y Login History
  - inspeccionar accesos recientes
plantilla: curso
---

## Explicación

Access History permite investigar acceso y cambios a objetos; Login History muestra intentos de autenticación.

## Ejemplo [1] · Inspeccionar accesos recientes

```sql
SELECT EVENT_TIMESTAMP,USER_NAME,IS_SUCCESS FROM SNOWFLAKE.ACCOUNT_USAGE.LOGIN_HISTORY WHERE EVENT_TIMESTAMP>=DATEADD(DAY,-1,CURRENT_TIMESTAMP()) ORDER BY EVENT_TIMESTAMP DESC LIMIT 10;
```

### Resultado

Hasta diez eventos reales visibles; no se pueden predecir usuarios o cantidades.

## Para recordar

Son vistas con permisos, retención y latencia propios; no garantizan registro inmediato.

## Nota

Access History requiere edición compatible y privilegios adecuados.
