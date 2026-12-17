---
titulo: Synced tables y aplicaciones
orden: 40
busqueda:
  - synced tables
  - operational serving
  - Lakebase app
plantilla: curso
---

## Explicación

Las synced tables acercan datos analíticos a PostgreSQL para servir aplicaciones en escenarios compatibles. Evalúa dirección, frecuencia y restricciones de sincronización.

## Ejemplo [1] · Servir un catálogo de productos

1. Selecciona products como fuente en el lakehouse.
2. Configura sincronización hacia Lakebase si la modalidad la admite.
3. Consulta el destino desde PostgreSQL y comprueba el estado de sincronización.

### Resultado

Se muestran los 3 productos después de una sincronización exitosa.

## Para recordar

Una réplica sincronizada no es necesariamente bidireccional ni instantánea.

## Nota

No modifiques el destino sincronizado salvo que el mecanismo lo permita expresamente.
