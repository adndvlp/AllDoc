---
titulo: Query Folding
orden: 50
busqueda:
  - query folding
  - native query
plantilla: curso
---

## Explicación

Intenta traducir transformaciones al lenguaje del origen, reduciendo trabajo local. Puede ser total, parcial o inexistente.

## Ejemplo [1] · Comprobar filtro SQL

1. Conecta una tabla de prueba a SQL Server.
2. Aplica filtro Estado=completed.
3. Revisa Ver consulta nativa si está disponible en el paso.

### Resultado

Puede aparecer una consulta SQL con filtro; un menú deshabilitado no demuestra por sí solo ausencia de folding.

## Para recordar

No todo paso ni origen permite folding.

## Nota

Requiere origen compatible; CSV no ejecuta SQL remoto.
