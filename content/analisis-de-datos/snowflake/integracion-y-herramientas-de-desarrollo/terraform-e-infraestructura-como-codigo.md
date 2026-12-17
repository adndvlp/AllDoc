---
titulo: Terraform e infraestructura como código
orden: 90
busqueda:
  - Terraform e infraestructura como código
  - administrar un warehouse de desarrollo
plantilla: curso
---

## Explicación

Terraform representa recursos de infraestructura declarativamente y compara estado deseado con estado real mediante un provider.

## Ejemplo [1] · Administrar un warehouse de desarrollo

1. Configura provider Snowflake y autenticación autorizada.
2. Declara un warehouse de laboratorio pequeño, autosuspendido.
3. Ejecuta terraform plan y revisa las operaciones previstas.
4. Aplica solo si el plan fue aprobado; verifica SHOW WAREHOUSES.

### Resultado

Warehouse configurado como se declaró, sin cambios inesperados en otros recursos.

## Para recordar

Revisa terraform plan antes de apply; protege el estado, que puede contener datos sensibles.

## Nota

Requiere Terraform, provider compatible y backend seguro de estado.
