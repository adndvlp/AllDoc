---
titulo: Aggregation, Projection y Join Policies
orden: 50
busqueda:
  - Aggregation, Projection y Join Policies
  - evaluar publicación de datos sensibles
plantilla: curso
---

## Explicación

Estas políticas limitan, respectivamente, la extracción de grupos demasiado pequeños, la proyección de columnas y el uso de joins según condiciones definidas.

## Ejemplo [1] · Evaluar publicación de datos sensibles

1. Sobre una copia de prueba, define un umbral de agregación y columnas que no deben proyectarse.
2. Configura reglas de unión permitidas si procede.
3. Prueba una consulta permitida y otra prohibida bajo un rol consumidor.

### Resultado

Consultas aceptadas, restringidas o rechazadas conforme a las políticas; la forma exacta depende de su definición.

## Para recordar

No equivalen a eliminar columnas de un SELECT; las reglas afectan consultas autorizadas a objetos protegidos.

## Nota

Disponibilidad y permisos específicos; no aplicar a las tablas compartidas.
