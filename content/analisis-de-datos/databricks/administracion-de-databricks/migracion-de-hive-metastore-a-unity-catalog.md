---
titulo: Migración de Hive Metastore a Unity Catalog
orden: 60
busqueda:
  - Hive Metastore
  - UC migration
  - upgrade
  - external tables
plantilla: curso
---

## Explicación

Migrar implica registrar o copiar tablas, ajustar rutas y permisos, y actualizar dependencias. No es solo cambiar el nombre de una tabla.

## Ejemplo [1] · Migrar una tabla de prueba

1. Inventaría ubicación, formato, propietarios y consultas dependientes.
2. Migra mediante el mecanismo soportado para su tipo de tabla.
3. Compara conteos y sumas y prueba permisos en Unity Catalog.

### Resultado

Origen y destino producen métricas equivalentes antes del corte.

## Para recordar

Valida datos y permisos antes de retirar el origen.
