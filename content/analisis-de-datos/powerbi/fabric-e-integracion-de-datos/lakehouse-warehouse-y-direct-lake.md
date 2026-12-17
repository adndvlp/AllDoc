---
titulo: Lakehouse, Warehouse y Direct Lake
orden: 30
busqueda:
  - lakehouse
  - warehouse
  - direct lake
  - delta
plantilla: curso
---

## Explicación

Lakehouse combina archivos y tablas Delta; Warehouse ofrece experiencia SQL analítica. Direct Lake consume tablas compatibles de OneLake mediante modelos semánticos.

## Ejemplo [1] · Crear modelo desde Lakehouse

1. En Fabric autorizado carga Pedidos como tabla Delta de un Lakehouse de prueba.
2. Crea modelo semántico compatible en Direct Lake; añade dimensiones y relaciones equivalentes.
3. Crea Importe.

### Resultado

Con datos completos y modelo equivalente, 1150 sin filtros; revisa modo efectivo.

## Para recordar

No es necesario copiar todos los datos a Import en escenarios Direct Lake compatibles.

## Nota

Requiere Fabric y permisos/capacidad; comportamiento de Direct Lake depende de variante y configuración.
