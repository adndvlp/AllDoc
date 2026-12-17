---
titulo: Lakeflow Connect y conectores JDBC
orden: 60
busqueda:
  - Lakeflow Connect
  - JDBC
  - database ingestion
plantilla: curso
---

## Explicación

Lakeflow Connect proporciona conectores administrados de fuentes compatibles. JDBC permite extraer datos mediante un driver y una conexión configurados.

## Ejemplo [1] · Configurar ingesta desde PostgreSQL

1. Registra la conexión autorizada a una base de prueba.
2. Selecciona tablas y destino en un pipeline de ingesta Lakeflow Connect compatible.
3. Ejecuta la carga inicial y revisa el estado de sincronización.

### Resultado

Las tablas seleccionadas aparecen en el destino y se informa el estado de ingesta.

## Para recordar

No guardes contraseñas en texto claro ni sobrecargues el origen.

## Nota

Requiere red, credenciales, permisos y fuente compatibles; algunos conectores requieren configuración de CDC en origen.
