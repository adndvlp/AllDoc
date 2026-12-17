---
titulo: Entornos y permisos
orden: 30
busqueda:
  - Entornos y permisos
  - Añadir salida CI (dentro de outputs del perfil, copiar demás campos de dev)
plantilla: curso
---

## Explicación

Los targets distinguen conexiones o esquemas; la plataforma administra credenciales y entornos por separado.

## Ejemplo [1] · Añadir salida CI (dentro de outputs del perfil, copiar demás campos de dev)

```yaml
ci:
  type: postgres
  host: localhost
  port: 5432
  user: analyst
  password: "{{ env_var('DBT_ENV_SECRET_PASSWORD') }}"
  dbname: analytics_lab
  schema: dbt_ci
  threads: 2
```

Nunca probar cambios destructivos en un target compartido de producción.

### Resultado

dbt build --target ci usa dbt_ci y deja dbt_dev intacto.

## Para recordar

Nunca probar cambios destructivos en un target compartido de producción.
