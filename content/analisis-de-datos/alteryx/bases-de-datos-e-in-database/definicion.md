---
titulo: Bases de datos e In-Database
orden: 10
busqueda:
  - Bases de datos e In-Database
  - qué es
  - cómo usar bases de datos e in-database
plantilla: curso
---

## Explicación

Las herramientas In-DB construyen operaciones que se ejecutan en una base compatible en vez de extraer todos los datos a Designer.

## Ejemplo [1] · Agregar en origen

1. Carga pedidos en una base de prueba. Connect In-DB → Summarize In-DB sumando amount → Data Stream Out.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Una fila con 1800.

## Para recordar

Data Stream Out marca el paso hacia procesamiento local.

## Nota

Requiere driver, permisos y motor compatible; el SQL generado depende del dialecto.
