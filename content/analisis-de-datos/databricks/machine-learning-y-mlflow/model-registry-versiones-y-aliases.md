---
titulo: Model Registry, versiones y aliases
orden: 40
busqueda:
  - registered model
  - model version
  - alias
  - Unity Catalog
plantilla: curso
---

## Explicación

El registro identifica modelos y sus versiones; los aliases permiten referenciar versiones por una etiqueta reutilizable, por ejemplo champion.

## Ejemplo [1] · Promover una versión validada

1. Registra un modelo de laboratorio en Unity Catalog con firma de entrada/salida.
2. Valida una versión nueva con un dataset de prueba.
3. Asigna un alias de despliegue a esa versión.

### Resultado

El alias referencia la versión validada y puede actualizarse cuando exista otra aprobada.

## Para recordar

Un alias puede cambiar: conserva la versión concreta en auditoría.
