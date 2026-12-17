---
titulo: Power Query Online y Dataflows
orden: 10
busqueda:
  - dataflow
  - Power Query Online
  - Fabric
  - Gen1 Gen2
plantilla: curso
---

## Explicación

Power Query Online ofrece preparación de datos en servicios web de Microsoft. Un dataflow guarda una definición de transformación reutilizable en el servicio.

## Ejemplo [1] · Crear un flujo de datos de prueba

1. En un workspace con capacidad y permisos adecuados, crea un flujo de datos del tipo disponible
2. Abre el editor Power Query Online
3. Crea una consulta en blanco con #table({"id","importe"},{{1,100},{2,200}})
4. Configura la salida o destino exigido por el producto y publica

El flujo prepara la tabla en el servicio.

### Resultado

2 filas en la salida configurada después de una ejecución correcta.

## Para recordar

El destino y la licencia dependen del producto; no es lo mismo que un archivo PBIX.

## Nota

Requiere acceso real a Power BI, Fabric o Power Platform según el tipo de flujo.
