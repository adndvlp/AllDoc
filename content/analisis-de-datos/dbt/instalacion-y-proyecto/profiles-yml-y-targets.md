---
titulo: profiles.yml y targets
orden: 50
busqueda:
  - profiles.yml y targets
  - Elegir el entorno de desarrollo
plantilla: curso
---

## Explicación

El perfil describe conexiones; target selecciona una salida como dev o prod.

## Ejemplo [1] · Elegir el entorno de desarrollo

```yaml
tienda_dbt:
  target: dev
  outputs:
    dev:
      type: postgres
      host: localhost
      port: 5432
      user: analyst
      password: "{{ env_var('DBT_ENV_SECRET_PASSWORD') }}"
      dbname: analytics_lab
      schema: dbt_dev
      threads: 4
```

El perfil de Core no debe guardar contraseñas en Git.

### Resultado

dbt --target dev apunta a analytics_lab.dbt_dev.

## Para recordar

El perfil de Core no debe guardar contraseñas en Git.
