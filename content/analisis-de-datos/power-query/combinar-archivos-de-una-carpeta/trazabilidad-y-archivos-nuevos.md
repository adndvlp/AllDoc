---
titulo: Trazabilidad y archivos nuevos
orden: 40
busqueda:
  - Source.Name
  - origen de archivo
  - nuevos meses
plantilla: curso
---

## Explicación

Guardar el nombre o periodo del archivo permite rastrear errores y distinguir lotes. La actualización vuelve a leer la carpeta.

## Ejemplo [1] · Agregar un nuevo periodo

1. En la carpeta de prueba añade mar.csv con encabezado id,importe y fila 108,200
2. Actualiza la consulta combinada
3. Conserva Source.Name o su equivalente si fue generado

La consulta no necesita agregar un archivo manualmente.

### Resultado

3 filas, ids 101,104,108, con sus archivos de procedencia si conservaste el nombre.

## Para recordar

Mantén filtros de archivos y esquema estables; revisa duplicados entre lotes.
