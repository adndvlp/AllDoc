---
titulo: Snowflake CLI y SnowSQL
orden: 20
busqueda:
  - Snowflake CLI y SnowSQL
  - ejecutar sql desde terminal
plantilla: curso
---

## Explicación

Snowflake CLI permite ejecutar SQL y administrar proyectos desde terminal; SnowSQL es otro cliente SQL de Snowflake.

## Ejemplo [1] · Ejecutar SQL desde terminal

```bash
snow sql -c alldoc -q "SELECT COUNT(*) FROM ALLDOC_LAB.PRACTICE.ORDERS"
```

### Resultado

Una fila con 8.

## Para recordar

Usa perfiles de conexión autorizados y evita pasar contraseñas en la línea de comandos.

## Nota

Instala Snowflake CLI y configura el perfil alldoc; usa su ayuda si la versión difiere.
