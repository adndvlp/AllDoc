---
titulo: Users, groups y service principals
orden: 70
busqueda:
  - identity
  - groups
  - service principal
  - run as
plantilla: curso
---

## Explicación

Los usuarios representan personas, los grupos reúnen identidades y los service principals permiten ejecutar automatizaciones sin depender de un usuario personal.

## Ejemplo [1] · Separar analistas y automatización

1. Crea o sincroniza el grupo `analysts`.
2. Crea una identidad de servicio para el pipeline.
3. Configura el job para ejecutar como esa identidad y verifica sus permisos.

### Resultado

Los analistas consultan tablas y el pipeline puede escribir solo en sus destinos autorizados.

## Para recordar

Concede permisos a grupos y usa identidades de servicio para producción.
