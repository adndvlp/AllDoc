---
titulo: Formula.Firewall
orden: 30
busqueda:
  - Formula.Firewall
  - data privacy firewall
plantilla: curso
---

## Explicación

Un error de firewall puede aparecer cuando las particiones de evaluación combinan referencias y accesos a orígenes de manera incompatible con las reglas de privacidad.

## Ejemplo [1] · Diagnosticar una combinación bloqueada

1. Si una consulta de prueba combina un archivo privado y una consulta Web autorizada, revisa los niveles de ambos orígenes
2. Inspecciona si valores privados se usan como parámetros de la petición Web
3. Separa la extracción y combinación según las reglas del entorno y repite la prueba

El objetivo es evitar que datos privados se envíen a otro origen sin autorización.

### Resultado

La consulta se mantiene bloqueada si la combinación no es válida; solo debe funcionar cuando respete las reglas de privacidad.

## Para recordar

No ignores privacidad para corregir un fallo de diseño o credenciales.

## Nota

No se afirma que todo error de firewall tenga una única solución; algunas capacidades varían por producto.
