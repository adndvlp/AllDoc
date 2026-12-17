---
titulo: Import, DirectQuery y Direct Lake
orden: 40
busqueda:
  - modos de almacenamiento
  - Direct Lake
  - DirectQuery
  - import
plantilla: curso
---

## Explicación

Import copia datos al modelo; DirectQuery consulta un origen compatible al interactuar; Direct Lake usa tablas Delta de OneLake con los requisitos de Fabric.

## Ejemplo [1] · Elegir modo para un CSV

1. Conecta Pedidos.csv desde Obtener datos.
2. Comprueba el modo en las propiedades de la tabla.

### Resultado

La tabla usa Import; un CSV no ofrece DirectQuery ni Direct Lake.

## Para recordar

Import necesita actualización; DirectQuery depende del origen; Direct Lake requiere Fabric.

## Nota

Direct Lake tiene variantes y condiciones de fallback; no significa que nunca se requiera procesamiento ni que toda fuente sea compatible.
