---
titulo: IAM, service accounts y mínimo privilegio
orden: 40
busqueda:
  - IAM, service accounts y mínimo privilegio
  - Seguridad
  - Limitar una carga a su prefijo
plantilla: curso
---

## Explicación

Las identidades de servicios conceden acceso a recursos externos sin compartir credenciales personales.

## Ejemplo [1] · Limitar una carga a su prefijo

1. Asigna al worker una identidad de servicio.
2. Permite escribir únicamente en el prefijo alldoc/ de un bucket de prueba.
3. Prueba una escritura autorizada y otra fuera del prefijo.

La política concreta depende del proveedor cloud.

### Resultado

La primera funciona; la segunda se deniega.

## Para recordar

Concede solo operaciones y rutas necesarias para la tarea.
