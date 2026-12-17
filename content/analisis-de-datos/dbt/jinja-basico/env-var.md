---
titulo: env_var()
orden: 90
busqueda:
  - env_var()
  - Leer la contraseña del perfil
plantilla: curso
---

## Explicación

Lee variables del sistema para credenciales o parámetros de entorno.

## Ejemplo [1] · Leer la contraseña del perfil

```yaml
password: "{{ env_var('DBT_ENV_SECRET_PASSWORD') }}"
```

Los secretos DBT_ENV_SECRET_ se restringen a contextos permitidos como profiles y packages.

### Resultado

El perfil usa el valor establecido fuera del repositorio; no imprimirlo.

## Para recordar

Los secretos DBT_ENV_SECRET_ se restringen a contextos permitidos como profiles y packages.
