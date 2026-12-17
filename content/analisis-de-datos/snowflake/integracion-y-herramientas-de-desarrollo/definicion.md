---
titulo: Integración y herramientas de desarrollo
orden: 10
busqueda:
  - Integración y herramientas de desarrollo
  - Definición
  - comprobar una conexión desde otro cliente
plantilla: curso
---

## Explicación

Snowflake admite clientes SQL, controladores, APIs y herramientas de ingeniería que operan sobre la misma cuenta y permisos.

## Ejemplo [1] · Comprobar una conexión desde otro cliente

```sql
SELECT CURRENT_ACCOUNT(),CURRENT_ROLE(),COUNT(*) FROM ALLDOC_LAB.PRACTICE.ORDERS;
```

### Resultado

Cuenta y rol activos; conteo 8.

## Para recordar

La herramienta cliente no cambia la semántica del SQL del servidor.
