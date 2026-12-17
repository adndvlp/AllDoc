---
titulo: Proyectos, branches y compute
orden: 20
busqueda:
  - Lakebase project
  - branch
  - serverless
  - autoscaling
plantilla: curso
---

## Explicación

Lakebase proporciona entornos PostgreSQL administrados; sus modalidades compatibles permiten branches para aislar cambios y compute con escalado.

## Ejemplo [1] · Probar un cambio de esquema aislado

1. Crea un proyecto de prueba y un branch compatible.
2. Conéctate al branch de desarrollo.
3. Crea una tabla de prueba y verifica que no aparece en el branch de origen.

### Resultado

El cambio queda aislado según las reglas de branching de la modalidad elegida.

## Para recordar

Un branch de desarrollo no debe confundirse con una copia de seguridad permanente.
