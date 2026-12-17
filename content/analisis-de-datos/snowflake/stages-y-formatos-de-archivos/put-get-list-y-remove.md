---
titulo: PUT, GET, LIST y REMOVE
orden: 60
busqueda:
  - PUT, GET, LIST y REMOVE
  - subir el csv y comprobarlo
plantilla: curso
---

## Explicación

PUT sube archivos a stages internos; GET descarga; LIST enumera y REMOVE elimina archivos del stage.

## Ejemplo [1] · Subir el CSV y comprobarlo

1. Crea DEMO_STAGE.
2. En Snowflake CLI o un cliente compatible, ajusta la ruta y ejecuta PUT file:///ruta/ventas.csv @DEMO_STAGE AUTO_COMPRESS=FALSE OVERWRITE=TRUE;
3. Ejecuta LIST @DEMO_STAGE;
4. Para descargar, utiliza GET @DEMO_STAGE/ventas.csv file:///ruta/salida/;
5. REMOVE @DEMO_STAGE/ventas.csv elimina el archivo cuando termines las fichas de carga.

### Resultado

El listado muestra ventas.csv después de PUT; GET crea una copia local; REMOVE lo retira.

## Para recordar

PUT/GET requieren un cliente que los soporte y acceso al sistema de archivos local.

## Nota

Conserva el archivo hasta completar los ejemplos COPY. En Snowsight también se puede cargar desde la interfaz si está habilitada.
