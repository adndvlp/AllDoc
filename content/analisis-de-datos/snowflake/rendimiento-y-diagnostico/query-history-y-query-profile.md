---
titulo: Query History y Query Profile
orden: 20
busqueda:
  - Query History y Query Profile
  - inspeccionar una consulta ejecutada
plantilla: curso
---

## Explicación

Query History muestra ejecuciones; Query Profile desglosa operadores y estadísticas de la ejecución real.

## Ejemplo [1] · Inspeccionar una consulta ejecutada

1. Ejecuta la consulta de la ficha Definición.
2. En Snowsight abre Query History y selecciona esa consulta.
3. Abre Query Profile y revisa tiempo, filas, bytes y operadores.

### Resultado

Perfil de la consulta de ventas; los valores físicos dependen del entorno.

## Para recordar

EXPLAIN estima el plan; el perfil mide lo que ocurrió.
