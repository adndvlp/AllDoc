---
titulo: Seguridad y cumplimiento
orden: 10
busqueda:
  - security
  - least privilege
  - compliance
plantilla: curso
---

## Explicación

La seguridad protege identidad, datos, red y ejecución. Aplica mínimo privilegio y controles acordes al modelo de responsabilidad compartida.

## Ejemplo [1] · Verificar acceso de solo lectura

1. Asigna a una identidad de prueba USE CATALOG, USE SCHEMA y SELECT sobre una tabla.
2. Consulta la tabla.
3. Intenta modificar una copia para la que no tenga MODIFY.

### Resultado

La lectura autorizada funciona y la modificación no autorizada se rechaza.

## Para recordar

Permitir acceso al workspace no implica acceso a datos.
